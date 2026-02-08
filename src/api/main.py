from typing import Any, Dict, List, Optional

import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from src.data.recommendation import recommend_drugs_exhaustive
from src.data.main.search import get_drug_info

app = FastAPI(
    title="Drug Recommendation API",
    description="Clinical decision support API for drug recommendations",
    version="1.0.0",
)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Request Schema
# -------------------------
class DrugRecommendationRequest(BaseModel):
    condition_queries: Optional[List[str]] = Field(
        default_factory=list,
        example=["hypertension", "diabetes"]
    )
    current_meds: Optional[List[str]] = Field(default_factory=list, example=["Metformin"])
    patient_flags: Optional[Dict[str, bool]] = Field(
        default_factory=dict,
        example={"pregnancy": True}
    )
    avoid_side_effect_terms: Optional[List[str]] = Field(
        default_factory=list,
        example=["nausea"]
    )
    constraints: Optional[Dict[str, Any]] = Field(
        default_factory=dict,
        example={"habit_forming": "no"}
    )
    max_price_inr: Optional[float] = Field(500, example=500)
    top_k: int = Field(5, ge=1, le=20)
    safety_filter: str = Field(
        "exclude_avoid",
        example="exclude_avoid",
        description="exclude_avoid | exclude_non_safe | include_all"
    )

class DrugSearchRequest(BaseModel):
    drug_name: str = Field(..., example="Metformin")
    other_drugs: Optional[List[str]] = Field(
        default_factory=list,
        example=["Atorvastatin", "Ibuprofen"],
    )

# -------------------------
# Response Schema
# -------------------------
# class DrugRecommendationResponse(BaseModel):
#     drug_id: int
#     drug_name: Optional[str]
#     brand_name: Optional[str]
#     price_inr: Optional[float]
#     active_ingredients: Optional[List[str]]
#     uses: Optional[List[str]]
#     substitutes: Optional[List[str]]
#     medicine_desc: Optional[str]
#     manufacturer: Optional[str]
#     safety: str
#     score: float


# -------------------------
# Health Check
# -------------------------
@app.get("/health")
def health():
    return {"status": "ok"}


# -------------------------
# Recommendation Endpoint
# -------------------------
@app.post(
    "/recommend",
    summary="Get drug recommendations"
)
def recommend_drugs(payload: DrugRecommendationRequest):
    try:
        df: pd.DataFrame = recommend_drugs_exhaustive(
            condition_queries=payload.condition_queries,
            current_meds=payload.current_meds,
            patient_flags=payload.patient_flags,
            avoid_side_effect_terms=payload.avoid_side_effect_terms,
            constraints=payload.constraints,
            max_price_inr=payload.max_price_inr,
            top_k=payload.top_k,
            safety_filter=payload.safety_filter,
        )
        
        if df.empty:
            return []

        # Convert DataFrame → JSON-friendly output with NaN handling
        result = df.to_dict(orient="records")
        
        # Handle NaN values and complex types for JSON serialization
        def clean_for_json(obj):
            if isinstance(obj, dict):
                return {k: clean_for_json(v) for k, v in obj.items()}
            elif isinstance(obj, list):
                return [clean_for_json(item) for item in obj]
            elif pd.isna(obj):
                return None
            elif isinstance(obj, (int, float)) and (obj != obj):  # Check for NaN
                return None
            else:
                return obj
        
        return [clean_for_json(item) for item in result]

    except Exception as e:
        print(f"Error in recommend_drugs: {e}")
        import traceback
        traceback.print_exc()
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post(
    "/drug/search",
    summary="Search drug info and drug-drug interactions"
)
def drug_search(payload: DrugSearchRequest):
    result = get_drug_info(
        drug_name=payload.drug_name,
        other_drugs=payload.other_drugs,
    )

    if "error" in result:
        raise HTTPException(status_code=404, detail=result["error"])

    # Clean the result for JSON serialization
    def clean_for_json(obj):
        if isinstance(obj, dict):
            return {k: clean_for_json(v) for k, v in obj.items()}
        elif isinstance(obj, list):
            return [clean_for_json(item) for item in obj]
        elif pd.isna(obj):
            return None
        elif isinstance(obj, (int, float)) and (obj != obj):  # Check for NaN
            return None
        else:
            return obj

    return clean_for_json(result)
