from typing import Any, Dict, List, Optional
import json
import re
from pathlib import Path
from dataclasses import dataclass, field

import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from src.data.recommendation import recommend_drugs_exhaustive
from src.data.main.search import get_drug_info

# Load data
DRUGS_DF = pd.read_csv('src/data/main/drugs.csv')
DDI_DF = pd.read_csv('src/data/main/drug-drug-interaction.csv')

# Conversation State
@dataclass
class ConversationState:
    pending_intent: Optional[str] = None
    pending_entities: Dict[str, List[str]] = field(default_factory=dict)
    awaiting_clarification: bool = False
    last_clarification_type: Optional[str] = None  # 'drug_name', 'intent', 'drug_class', etc.
    resolved_drug_ids: List[str] = field(default_factory=list)
    resolved_product_info: Optional[Dict] = None

# Global conversation states (in production, use Redis/database)
conversation_states: Dict[str, ConversationState] = {}

# Normalize text for matching
def normalize_text(text: str) -> str:
    return re.sub(r'[^\w\s]', '', text.lower().strip())

# Infer intent rule-based from keywords
def infer_intent_rule_based(text: str) -> Optional[str]:
    text_lower = text.lower()
    if any(word in text_lower for word in ['side effects', 'adverse effects', 'side effect']):
        return "GENERIC_DRUG_SAFETY"
    elif any(word in text_lower for word in ['how it works', 'moa', 'mechanism', 'mechanism of action']):
        return "GENERIC_DRUG_MOA"
    elif any(word in text_lower for word in ['metabolism', 'half life', 'pk', 'pharmacokinetics']):
        return "GENERIC_DRUG_PK"
    elif any(word in text_lower for word in ['interaction', 'combine', 'with']):
        # Check if it looks like drug vs drug or drug vs class
        words = text_lower.split()
        if len([w for w in words if w in ['and', 'with', '+']]) > 0:
            return "DRUG_VS_DRUG_INTERACTION"
        else:
            return "DRUG_CLASS_INTERACTION"
    return None

# Resolve entities rule-based
def resolve_entities_rule_based(text: str) -> Dict[str, List[str]]:
    entities = {"drug_names": [], "product_names": [], "drug_classes": []}
    
    # Simple drug class detection
    class_keywords = {
        "blood thinners": ["blood thinner", "anticoagulant", "warfarin", "heparin"],
        "diuretics": ["diuretic", "water pill"],
        "statins": ["statin", "cholesterol"],
        "beta blockers": ["beta blocker", "atenolol", "metoprolol"],
        "ace inhibitors": ["ace inhibitor", "lisinopril", "enalapril"]
    }
    
    text_lower = text.lower()
    for class_name, keywords in class_keywords.items():
        if any(kw in text_lower for kw in keywords):
            entities["drug_classes"].append(class_name)
    
    # Drug/product name extraction (look for words that could be drug names)
    words = re.findall(r'\b\w+\b', text)  # Get all words
    for word in words:
        # Check if the word matches a drug name, brand name, or ingredient
        word_norm = normalize_text(word)
        for _, row in DRUGS_DF.iterrows():
            drug_name = normalize_text(str(row.get('drug_name', '')))
            brand_name = normalize_text(str(row.get('brand_name', '')))
            ingredient = normalize_text(str(row.get('primary_ingredient', '')))
            if word_norm == drug_name or word_norm == brand_name or word_norm == ingredient:
                entities["drug_names"].append(str(row.get('primary_ingredient', '')))
                break
    
    return entities

# Resolve drug name to canonical primary_ingredient
def resolve_drug_name(query_name: str) -> Optional[str]:
    query_norm = normalize_text(query_name)
    for _, row in DRUGS_DF.iterrows():
        if query_norm in normalize_text(str(row.get('drug_name', ''))) or \
           query_norm in normalize_text(str(row.get('brand_name', ''))) or \
           query_norm in normalize_text(str(row.get('primary_ingredient', ''))):
            return str(row.get('primary_ingredient', ''))
    return None

# Resolve product name (for combo products)
def resolve_product_name(product_name: str) -> Optional[Dict]:
    product_norm = normalize_text(product_name)
    for _, row in DRUGS_DF.iterrows():
        if product_norm in normalize_text(str(row.get('brand_name', ''))):
            return {
                "brand_name": row.get('brand_name'),
                "primary_ingredient": row.get('primary_ingredient'),
                "is_combo": '-' in str(row.get('brand_name', '')).lower()  # Simple combo detection
            }
    return None

# Build clarifying question
def build_clarifying_question(state: ConversationState) -> str:
    if state.last_clarification_type == 'drug_name':
        return "Which drug are you asking about?"
    elif state.last_clarification_type == 'intent':
        return "What information do you want about this drug (side effects, how it works, metabolism, or interactions)?"
    elif state.last_clarification_type == 'drug_class':
        return "Which drug class are you referring to (e.g., blood thinners, diuretics, statins)?"
    else:
        return "Could you please clarify what specific information you're looking for about medications?"

# Update state and maybe execute
def update_state_and_maybe_execute(text: str, state: ConversationState) -> Optional[Dict[str, Any]]:
    # Step 1: Infer intent rule-based
    intent = infer_intent_rule_based(text)
    
    # Step 2: Resolve entities rule-based
    entities = resolve_entities_rule_based(text)
    
    # Step 3: Update state
    if intent:
        state.pending_intent = intent
    if entities["drug_names"]:
        state.pending_entities["drug_names"] = entities["drug_names"]
    if entities["drug_classes"]:
        state.pending_entities["drug_classes"] = entities["drug_classes"]
    if entities["product_names"]:
        state.pending_entities["product_names"] = entities["product_names"]
    
    # Step 4: Check if we have enough to execute
    if state.pending_intent and state.pending_entities.get("drug_names"):
        # Execute
        result = execute_intent(state.pending_intent, state.pending_entities, {})
        reset_state(state)
        return result
    elif state.pending_intent and state.pending_entities.get("drug_classes") and state.pending_entities.get("drug_names"):
        result = execute_intent(state.pending_intent, state.pending_entities, {})
        reset_state(state)
        return result
    
    # Step 5: Determine what to ask for clarification
    if not state.pending_intent and not intent:
        # No intent, ask for intent
        state.awaiting_clarification = True
        state.last_clarification_type = 'intent'
        return {"answer_type": "clarification_needed", "conclusion": build_clarifying_question(state), "evidence_refs": [], "disclaimers": []}
    elif not state.pending_entities.get("drug_names") and not entities["drug_names"]:
        # No drug, ask for drug
        state.awaiting_clarification = True
        state.last_clarification_type = 'drug_name'
        return {"answer_type": "clarification_needed", "conclusion": build_clarifying_question(state), "evidence_refs": [], "disclaimers": []}
    
    # If we have partial info, ask for the missing piece
    state.awaiting_clarification = True
    if not state.pending_intent:
        state.last_clarification_type = 'intent'
    else:
        state.last_clarification_type = 'drug_name'
    return {"answer_type": "clarification_needed", "conclusion": build_clarifying_question(state), "evidence_refs": [], "disclaimers": []}

# Execute intent (deterministic handlers)
def execute_intent(intent: str, entities: Dict[str, List[str]], kb: Dict) -> Dict[str, Any]:
    if intent == "GENERIC_DRUG_SAFETY" and entities.get("drug_names"):
        return get_generic_side_effects(entities["drug_names"][0])
    elif intent == "DRUG_CLASS_INTERACTION" and entities.get("drug_names") and entities.get("drug_classes"):
        return get_class_interaction(entities["drug_names"][0], entities["drug_classes"][0])
    elif intent == "DRUG_VS_DRUG_INTERACTION" and len(entities.get("drug_names", [])) >= 2:
        return get_ddi_interaction(entities["drug_names"][0], entities["drug_names"][1])
    return {"answer_type": "unknown", "conclusion": "Unable to process", "evidence_refs": [], "disclaimers": []}

# Reset state
def reset_state(state: ConversationState):
    state.pending_intent = None
    state.pending_entities = {}
    state.awaiting_clarification = False
    state.last_clarification_type = None
    state.resolved_drug_ids = []
    state.resolved_product_info = None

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
    session_id: str = Field(..., description="Unique session identifier for conversation state")
    top_k: int = Field(5, ge=1, le=20, description="Number of results to return")

# Global conversation states (in production, use Redis/database)
conversation_states: Dict[str, ConversationState] = {}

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
    summary="Search drug information using intent-based routing with conversation state"
)
def llm_drug_search(payload: LLMSearchRequest):
    try:
        # Get or create conversation state
        if payload.session_id not in conversation_states:
            conversation_states[payload.session_id] = ConversationState()
        state = conversation_states[payload.session_id]
        
        # Try deterministic resolution first
        result = update_state_and_maybe_execute(payload.query, state)
        if result:
            return result
        
        # Fallback to LLM parsing (for complex cases)
        parsed = parse_query_with_llm(payload.query)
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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)