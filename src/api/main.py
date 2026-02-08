from typing import Any, Dict, List, Optional
import json
import re
from pathlib import Path

import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from src.data.recommendation import recommend_drugs_exhaustive
from src.data.main.search import get_drug_info

# Load data
DRUGS_DF = pd.read_csv('src/data/main/drugs.csv')
DDI_DF = pd.read_csv('src/data/main/drug-drug-interaction.csv')

# Normalize text for matching
def normalize_text(text: str) -> str:
    return re.sub(r'[^\w\s]', '', text.lower().strip())

# Resolve drug name to canonical primary_ingredient
def resolve_drug_name(query_name: str) -> Optional[str]:
    query_norm = normalize_text(query_name)
    for _, row in DRUGS_DF.iterrows():
        if query_norm in normalize_text(str(row.get('drug_name', ''))) or \
           query_norm in normalize_text(str(row.get('brand_name', ''))) or \
           query_norm in normalize_text(str(row.get('primary_ingredient', ''))):
            return str(row.get('primary_ingredient', ''))
    return None

# LLM Query Parser Schema
class QueryParseResult(BaseModel):
    intent: str = Field(..., description="One of: GENERIC_DRUG_SAFETY, GENERIC_DRUG_MOA, GENERIC_DRUG_PK, DRUG_VS_DRUG_INTERACTION, DRUG_CLASS_INTERACTION, PRODUCT_DETAILS, UNKNOWN")
    entities: Dict[str, List[str]] = Field(..., description="drug_names[], product_names[], drug_classes[], current_meds[]")
    ask_clarifying_question: Optional[str] = Field(None, description="Clarifying question if needed")
    confidence_internal: float = Field(..., ge=0.0, le=1.0, description="Internal confidence score")

# Parse query with LLM (stub - integrate with actual LLM)
def parse_query_with_llm(query: str) -> QueryParseResult:
    # This would call your LLM with the prompt below
    # For now, return a mock result
    if 'side effects' in query.lower() and 'metformin' in query.lower():
        return QueryParseResult(
            intent="GENERIC_DRUG_SAFETY",
            entities={"drug_names": ["metformin"]},
            ask_clarifying_question=None,
            confidence_internal=0.9
        )
    elif 'interact' in query.lower() and 'aspirin' in query.lower() and 'blood thinners' in query.lower():
        return QueryParseResult(
            intent="DRUG_CLASS_INTERACTION",
            entities={"drug_names": ["aspirin"], "drug_classes": ["blood thinners"]},
            ask_clarifying_question=None,
            confidence_internal=0.8
        )
    else:
        return QueryParseResult(
            intent="UNKNOWN",
            entities={},
            ask_clarifying_question="Could you please clarify what specific information you're looking for about medications?",
            confidence_internal=0.1
        )

# Deterministic handlers
def get_generic_side_effects(drug_name: str) -> Dict[str, Any]:
    canonical = resolve_drug_name(drug_name)
    if not canonical:
        return {"answer_type": "error", "conclusion": "Drug not found", "evidence_refs": [], "disclaimers": ["Drug not in database"]}
    
    # Get side effects from drugs.csv
    drug_row = DRUGS_DF[DRUGS_DF['primary_ingredient'].str.lower() == canonical.lower()].iloc[0]
    side_effects = drug_row.get('side_effects', 'Not available')
    
    return {
        "answer_type": "generic_drug_safety",
        "conclusion": f"Common side effects of {canonical}: {side_effects}",
        "evidence_refs": [f"drugs.csv:{drug_row.name}"],
        "disclaimers": ["This is general information. Consult healthcare provider for personal advice."]
    }

def get_class_interaction(drug_name: str, drug_class: str) -> Dict[str, Any]:
    # Template-based response for class interactions
    if drug_class.lower() == 'blood thinners' and drug_name.lower() == 'aspirin':
        return {
            "answer_type": "drug_class_interaction",
            "conclusion": "Aspirin may increase bleeding risk when combined with anticoagulants (blood thinners).",
            "evidence_refs": ["Clinical pharmacology knowledge"],
            "disclaimers": ["Specific interactions depend on the exact anticoagulant. Consult prescriber."]
        }
    return {"answer_type": "unknown", "conclusion": "Interaction information not available", "evidence_refs": [], "disclaimers": []}

def get_ddi_interaction(drug_a: str, drug_b: str) -> Dict[str, Any]:
    # Lookup in d-d.csv
    canonical_a = resolve_drug_name(drug_a)
    canonical_b = resolve_drug_name(drug_b)
    if not canonical_a or not canonical_b:
        return {"answer_type": "error", "conclusion": "One or both drugs not found", "evidence_refs": [], "disclaimers": []}
    
    interaction = DDI_DF[
        ((DDI_DF['Drug_A'].str.lower() == canonical_a.lower()) & (DDI_DF['Drug_B'].str.lower() == canonical_b.lower())) |
        ((DDI_DF['Drug_A'].str.lower() == canonical_b.lower()) & (DDI_DF['Drug_B'].str.lower() == canonical_a.lower()))
    ]
    if interaction.empty:
        return {"answer_type": "drug_drug_interaction", "conclusion": "No known interaction", "evidence_refs": ["d-d.csv"], "disclaimers": []}
    
    desc = interaction.iloc[0]['Interaction Description']
    return {
        "answer_type": "drug_drug_interaction",
        "conclusion": f"Interaction between {canonical_a} and {canonical_b}: {desc}",
        "evidence_refs": [f"d-d.csv:{interaction.index[0]}"],
        "disclaimers": ["Interaction severity may vary. Consult healthcare provider."]
    }

# Route query
def route_query(parsed: QueryParseResult) -> Dict[str, Any]:
    if parsed.intent == "GENERIC_DRUG_SAFETY" and parsed.entities.get("drug_names"):
        return get_generic_side_effects(parsed.entities["drug_names"][0])
    elif parsed.intent == "DRUG_CLASS_INTERACTION" and parsed.entities.get("drug_names") and parsed.entities.get("drug_classes"):
        return get_class_interaction(parsed.entities["drug_names"][0], parsed.entities["drug_classes"][0])
    elif parsed.intent == "DRUG_VS_DRUG_INTERACTION" and len(parsed.entities.get("drug_names", [])) >= 2:
        return get_ddi_interaction(parsed.entities["drug_names"][0], parsed.entities["drug_names"][1])
    elif parsed.ask_clarifying_question:
        return {"answer_type": "clarification_needed", "conclusion": parsed.ask_clarifying_question, "evidence_refs": [], "disclaimers": []}
    else:
        return {"answer_type": "unknown", "conclusion": "Unable to process query", "evidence_refs": [], "disclaimers": []}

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

class LLMSearchRequest(BaseModel):
    query: str = Field(..., example="What are the side effects of metformin?")
    top_k: int = Field(5, ge=1, le=20, description="Number of results to return")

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

@app.post(
    "/llm/search",
    summary="Search drug information using intent-based routing"
)
def llm_drug_search(payload: LLMSearchRequest):
    try:
        # Parse query with LLM
        parsed = parse_query_with_llm(payload.query)
        
        # Route to deterministic handler
        result = route_query(parsed)
        
        # Clean for JSON
        def clean_for_json(obj):
            if isinstance(obj, dict):
                return {k: clean_for_json(v) for k, v in obj.items()}
            elif isinstance(obj, list):
                return [clean_for_json(item) for item in obj]
            elif pd.isna(obj):
                return None
            elif isinstance(obj, (int, float)) and (obj != obj):
                return None
            else:
                return obj
        
        return clean_for_json(result)
        
    except Exception as e:
        print(f"Error in llm_drug_search: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

# Does aspirin interact with blood thinners?
# What are the side effects of metformin?
# Side effects of paracetamol?