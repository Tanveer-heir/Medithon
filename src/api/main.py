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
    last_entity_type: Optional[str] = None  # PRODUCT | BRAND_FAMILY | DRUG | DRUG_CLASS
    last_entity_name: Optional[str] = None
    last_entity_id: Optional[str] = None
    last_intent: Optional[str] = None
    awaiting_clarification: bool = False

# LLM Query Parser Schema
class QueryParseResult(BaseModel):
    intent: str = Field(..., description="One of: GENERIC_DRUG_SAFETY, GENERIC_DRUG_MOA, GENERIC_DRUG_PK, DRUG_VS_DRUG_INTERACTION, DRUG_CLASS_INTERACTION, PRODUCT_PRICE, PRODUCT_MOA, PRODUCT_PK, PRODUCT_SAFETY, PRODUCT_INTERACTIONS, UNKNOWN")
    entities: Dict[str, List[str]] = Field(..., description="drug_names[], product_names[], drug_classes[], current_meds[]")
    ask_clarifying_question: Optional[str] = Field(None, description="Clarifying question if needed")
    confidence_internal: float = Field(..., ge=0.0, le=1.0, description="Internal confidence score")

# Global conversation states (in production, use Redis/database)
conversation_states: Dict[str, ConversationState] = {}

# Normalize text for matching
def normalize_text(text: str) -> str:
    return re.sub(r'[^\w\s]', '', text.lower().strip())

# Deterministic keyword → intent map
KEYWORD_INTENT_MAP = {
    "GENERIC_DRUG_SAFETY": ['side effects', 'adverse effects', 'side effect', 'safety'],
    "GENERIC_DRUG_MOA": ['how it works', 'moa', 'mechanism', 'mechanism of action'],
    "GENERIC_DRUG_PK": ['metabolism', 'half life', 'pk', 'pharmacokinetics', 'clearance'],
    "PRODUCT_PRICE": ['price', 'cost', 'mrp', 'how much'],
    "PRODUCT_MOA": ['how it works', 'moa', 'mechanism', 'mechanism of action'],
    "PRODUCT_PK": ['metabolism', 'half life', 'pk', 'pharmacokinetics', 'clearance'],
    "PRODUCT_SAFETY": ['side effects', 'adverse effects', 'side effect', 'safety'],
    "DRUG_VS_DRUG_INTERACTION": ['interaction', 'combine', 'with', 'compatible', 'interactions'],
    "DRUG_CLASS_INTERACTION": ['class interaction'],
}

# Infer intent rule-based from keywords
def infer_intent_rule_based(text: str) -> Optional[str]:
    text_lower = text.lower()
    for intent, phrases in KEYWORD_INTENT_MAP.items():
        if any(phrase in text_lower for phrase in phrases):
            return intent
    return None

# Resolve entity from text (deterministic)
def resolve_entity(text: str) -> Optional[Dict[str, str]]:
    text_lower = text.lower()
    
    # Check for product names first (brand names) - prioritize explicit brands
    for _, row in DRUGS_DF.iterrows():
        brand = str(row.get('brand_name', '')).lower()
        if brand and brand in text_lower and brand != str(row.get('primary_ingredient', '')).lower():
            # It's a brand name, not just the ingredient
            return {"type": "PRODUCT", "name": brand, "id": str(row.name)}
    
    # Check for drug names (ingredients)
    for _, row in DRUGS_DF.iterrows():
        ingredient = str(row.get('primary_ingredient', '')).lower()
        if ingredient and ingredient in text_lower:
            return {"type": "DRUG", "name": ingredient, "id": str(row.name)}
    
    # Check for drug classes
    class_keywords = {
        "blood thinners": ["blood thinner", "anticoagulant"],
        "diuretics": ["diuretic"],
        "statins": ["statin"],
        "beta blockers": ["beta blocker"],
        "ace inhibitors": ["ace inhibitor"]
    }
    for class_name, keywords in class_keywords.items():
        if any(kw in text_lower for kw in keywords):
            return {"type": "DRUG_CLASS", "name": class_name, "id": class_name}
    
    return None

# Resolve brand family (e.g., "Dolo" → multiple variants)
def resolve_brand_family(text: str) -> Optional[List[Dict[str, str]]]:
    text_lower = text.lower().strip()
    variants = []
    for _, row in DRUGS_DF.iterrows():
        brand = str(row.get('brand_name', '')).lower()
        if brand.startswith(text_lower + ' ') or brand == text_lower:
            variants.append({
                "name": str(row.get('brand_name')),
                "id": str(row.name)
            })
    if len(variants) > 1:
        return variants
    return None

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

# Build variant disambiguation response
def build_variant_disambiguation_response(variants: List[Dict[str, str]]) -> Dict[str, Any]:
    variant_list = "\n".join([f"- {v['name']}" for v in variants])
    return {
        "answer_type": "disambiguation_needed",
        "conclusion": f"I found multiple variants for this brand family. Please specify which one you mean:\n\n{variant_list}",
        "evidence_refs": [],
        "disclaimers": []
    }

# Update state based on text
def update_state(text: str, state: ConversationState) -> None:
    intent = infer_intent_rule_based(text)
    entity = resolve_entity(text)
    
    # If intent is found, set it
    if intent:
        state.last_intent = intent
    
    # If entity is found, set it
    if entity:
        state.last_entity_type = entity["type"]
        state.last_entity_name = entity["name"]
        state.last_entity_id = entity["id"]
    
    # If intent exists but entity missing, keep existing entity
    # If entity exists but intent missing, keep existing intent
    
    # Adjust intent based on entity type for follow-ups
    if state.last_intent and state.last_entity_type:
        if state.last_entity_type == "PRODUCT":
            if state.last_intent in ["GENERIC_DRUG_SAFETY", "GENERIC_DRUG_MOA", "GENERIC_DRUG_PK"]:
                state.last_intent = state.last_intent.replace("GENERIC_DRUG", "PRODUCT")
    
    state.awaiting_clarification = False  # Reset clarification flag

# Route and execute based on state
def route_and_execute(state: ConversationState) -> Optional[Dict[str, Any]]:
    # If we have both intent and entity, execute
    if state.last_intent and state.last_entity_type:
        result = execute_intent(state.last_intent, state.last_entity_name, state.last_entity_type)
        if result:
            reset_state(state)  # Reset after successful execution
            return result
    
    # If intent exists but no entity, ask for entity
    if state.last_intent and not state.last_entity_type:
        state.awaiting_clarification = True
        return {"answer_type": "clarification_needed", "conclusion": "Which drug or product are you asking about?", "evidence_refs": [], "disclaimers": []}
    
    # If entity exists but no intent, ask for intent
    if state.last_entity_type and not state.last_intent:
        state.awaiting_clarification = True
        return {"answer_type": "clarification_needed", "conclusion": "What information do you want about this drug/product (price, side effects, how it works, metabolism, interactions)?", "evidence_refs": [], "disclaimers": []}
    
    # If neither, ask for both
    state.awaiting_clarification = True
    return {"answer_type": "clarification_needed", "conclusion": "Could you please specify what drug/product and what information you're looking for?", "evidence_refs": [], "disclaimers": []}

# Reset state (keep entity for follow-ups)
def reset_state(state: ConversationState):
    state.last_intent = None
    state.awaiting_clarification = False

# Execute intent (deterministic handlers)
def execute_intent(intent: str, entity_name: str, entity_type: str) -> Optional[Dict[str, Any]]:
    if intent == "GENERIC_DRUG_SAFETY" and entity_type == "DRUG":
        return get_generic_side_effects(entity_name)
    elif intent == "GENERIC_DRUG_MOA" and entity_type == "DRUG":
        return get_generic_moa(entity_name)
    elif intent == "GENERIC_DRUG_PK" and entity_type == "DRUG":
        return get_generic_pk(entity_name)
    elif intent == "PRODUCT_PRICE" and entity_type == "PRODUCT":
        return execute_product_price(entity_name)
    elif intent == "PRODUCT_MOA" and entity_type == "PRODUCT":
        return execute_product_moa(entity_name)
    elif intent == "PRODUCT_PK" and entity_type == "PRODUCT":
        return execute_product_pk(entity_name)
    elif intent == "PRODUCT_SAFETY" and entity_type == "PRODUCT":
        return execute_product_safety(entity_name)
    elif intent == "DRUG_VS_DRUG_INTERACTION" and entity_type == "DRUG":
        # For interactions, we need two drugs; this is a placeholder
        return {"answer_type": "clarification_needed", "conclusion": "Please specify the second drug for interaction check.", "evidence_refs": [], "disclaimers": []}
    elif intent == "DRUG_CLASS_INTERACTION" and entity_type == "DRUG_CLASS":
        # Placeholder
        return get_class_interaction_placeholder(entity_name)
    return None

# Product execution functions
def execute_product_price(product_name: str) -> Dict[str, Any]:
    # Find product in DF
    row = DRUGS_DF[DRUGS_DF['brand_name'].str.lower() == product_name.lower()]
    if row.empty:
        return {"answer_type": "error", "conclusion": "Product not found", "evidence_refs": [], "disclaimers": []}
    
    price = row.iloc[0].get('price_inr')
    if pd.isna(price):
        return {"answer_type": "product_price", "conclusion": "Price data not available in current dataset", "evidence_refs": [], "disclaimers": []}
    
    return {
        "answer_type": "product_price",
        "conclusion": f"The price of {product_name} is ₹{price}",
        "evidence_refs": [f"drugs.csv:{row.index[0]}"],
        "disclaimers": ["Price may vary by location and pharmacy"]
    }

def execute_product_moa(product_name: str) -> Dict[str, Any]:
    row = DRUGS_DF[DRUGS_DF['brand_name'].str.lower() == product_name.lower()]
    if row.empty:
        return {"answer_type": "error", "conclusion": "Product not found", "evidence_refs": [], "disclaimers": []}
    
    moa = row.iloc[0].get('HOW_WORKS', 'Not available')
    return {
        "answer_type": "product_moa",
        "conclusion": f"How {product_name} works: {moa}",
        "evidence_refs": [f"drugs.csv:{row.index[0]}"],
        "disclaimers": ["This is general information"]
    }

def execute_product_pk(product_name: str) -> Dict[str, Any]:
    row = DRUGS_DF[DRUGS_DF['brand_name'].str.lower() == product_name.lower()]
    if row.empty:
        return {"answer_type": "error", "conclusion": "Product not found", "evidence_refs": [], "disclaimers": []}
    
    pk = row.iloc[0].get('pharmacokinetics', 'Not available')
    return {
        "answer_type": "product_pk",
        "conclusion": f"Metabolism of {product_name}: {pk}",
        "evidence_refs": [f"drugs.csv:{row.index[0]}"],
        "disclaimers": ["This is general information"]
    }

def execute_product_safety(product_name: str) -> Dict[str, Any]:
    row = DRUGS_DF[DRUGS_DF['brand_name'].str.lower() == product_name.lower()]
    if row.empty:
        return {"answer_type": "error", "conclusion": "Product not found", "evidence_refs": [], "disclaimers": []}
    
    row = row.iloc[0]
    ingredient = row.get('primary_ingredient', '')
    
    # Check if it's a combo product (brand name contains multiple ingredients)
    if '-' in product_name.lower():
        conclusion = f"{product_name} contains {ingredient}. Side effects: {row.get('side_effects', 'Not available')}"
    else:
        conclusion = f"Side effects of {product_name}: {row.get('side_effects', 'Not available')}"
    
    return {
        "answer_type": "product_safety",
        "conclusion": conclusion,
        "evidence_refs": [f"drugs.csv:{row.name}"],
        "disclaimers": ["Consult healthcare provider"]
    }

# Additional generic functions
def get_generic_moa(drug_name: str) -> Dict[str, Any]:
    canonical = resolve_drug_name(drug_name)
    if not canonical:
        return {"answer_type": "error", "conclusion": "Drug not found", "evidence_refs": [], "disclaimers": []}
    
    drug_row = DRUGS_DF[DRUGS_DF['primary_ingredient'].str.lower() == canonical.lower()].iloc[0]
    moa = drug_row.get('HOW_WORKS', 'Not available')
    
    return {
        "answer_type": "generic_drug_moa",
        "conclusion": f"How {canonical} works: {moa}",
        "evidence_refs": [f"drugs.csv:{drug_row.name}"],
        "disclaimers": ["This is general information"]
    }

def get_generic_pk(drug_name: str) -> Dict[str, Any]:
    canonical = resolve_drug_name(drug_name)
    if not canonical:
        return {"answer_type": "error", "conclusion": "Drug not found", "evidence_refs": [], "disclaimers": []}
    
    drug_row = DRUGS_DF[DRUGS_DF['primary_ingredient'].str.lower() == canonical.lower()].iloc[0]
    pk = drug_row.get('pharmacokinetics', 'Not available')
    
    return {
        "answer_type": "generic_drug_pk",
        "conclusion": f"Metabolism of {canonical}: {pk}",
        "evidence_refs": [f"drugs.csv:{drug_row.name}"],
        "disclaimers": ["This is general information"]
    }

def get_class_interaction_placeholder(class_name: str) -> Dict[str, Any]:
    return {
        "answer_type": "drug_class_interaction",
        "conclusion": f"Interaction information for {class_name} class requires specific drug context",
        "evidence_refs": [],
        "disclaimers": []
    }

# Update state and maybe execute (revised)
def update_state_and_maybe_execute(text: str, state: ConversationState) -> Optional[Dict[str, Any]]:
    # Update state with new text
    update_state(text, state)
    
    # Try to route and execute
    return route_and_execute(state)

# LLM Query Parser Schema
    intent: str = Field(..., description="One of: GENERIC_DRUG_SAFETY, GENERIC_DRUG_MOA, GENERIC_DRUG_PK, DRUG_VS_DRUG_INTERACTION, DRUG_CLASS_INTERACTION, PRODUCT_PRICE, PRODUCT_MOA, PRODUCT_PK, PRODUCT_SAFETY, PRODUCT_INTERACTIONS, UNKNOWN")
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

# Update state and maybe execute (deterministic)
def update_state_and_maybe_execute(text: str, state: ConversationState) -> Optional[Dict[str, Any]]:
    # Update state with new text
    update_state(text, state)
    
    # Check for brand family first
    variants = resolve_brand_family(text)
    if variants:
        state.last_entity_type = "BRAND_FAMILY"
        state.last_entity_name = text.strip()
        return build_variant_disambiguation_response(variants)
    
    # Check for binding: last_entity + new_intent or last_intent + new_entity
    if state.last_entity_type and state.last_intent:
        # We have both, execute
        result = execute_intent(state.last_intent, state.last_entity_name, state.last_entity_type)
        if result:
            reset_state(state)
            return result
    
    # If only intent, ask for entity
    if state.last_intent and not state.last_entity_type:
        return {"answer_type": "clarification_needed", "conclusion": "Which drug or product are you asking about?", "evidence_refs": [], "disclaimers": []}
    
    # If only entity, ask for intent
    if state.last_entity_type and not state.last_intent:
        return {"answer_type": "clarification_needed", "conclusion": "What information do you want about this drug/product (price, side effects, how it works, metabolism, interactions)?", "evidence_refs": [], "disclaimers": []}
    
    # If neither, ask for both
    return {"answer_type": "clarification_needed", "conclusion": "Could you please specify what drug/product and what information you're looking for?", "evidence_refs": [], "disclaimers": []}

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

# Unit tests
def test_product_price():
    state = ConversationState()
    result = update_state_and_maybe_execute("What is the price of Allegra-M Tablet?", state)
    assert result is not None
    assert "price" in result["conclusion"].lower() or "not available" in result["conclusion"].lower()

def test_follow_up_how_it_works():
    state = ConversationState(last_entity_type="PRODUCT", last_entity_name="Allegra-M Tablet")
    result = update_state_and_maybe_execute("how it works", state)
    assert result is not None
    assert "works" in result["conclusion"].lower() or "mechanism" in result["conclusion"].lower()

def test_follow_up_metabolism():
    state = ConversationState(last_entity_type="PRODUCT", last_entity_name="Allegra-M Tablet")
    result = update_state_and_maybe_execute("metabolism", state)
    assert result is not None
    assert "metabolism" in result["conclusion"].lower() or "not available" in result["conclusion"].lower()

def test_product_not_unknown():
    state = ConversationState()
    result = update_state_and_maybe_execute("Allegra-M Tablet", state)
    # Should ask for intent since only entity is provided
    assert result is not None
    assert "clarification_needed" in result["answer_type"]

def test_combo_product_safety():
    state = ConversationState()
    result = update_state_and_maybe_execute("side effects of Allegra-M Tablet", state)
    assert result is not None
    assert "side effects" in result["conclusion"].lower() or "not available" in result["conclusion"].lower()

def test_combo_product_interaction():
    # This might need two entities; for now, test single
    state = ConversationState()
    result = update_state_and_maybe_execute("allegra-m interaction", state)
    assert result is not None

def test_generic_drug_safety():
    state = ConversationState()
    result = update_state_and_maybe_execute("side effects of metformin", state)
    assert result is not None
    assert "side effects" in result["conclusion"].lower()

def test_class_interaction():
    state = ConversationState()
    result = update_state_and_maybe_execute("aspirin with blood thinners", state)
    assert result is not None

def test_brand_family_resolution():
    state = ConversationState()
    result = update_state_and_maybe_execute("Dolo", state)
    assert result is not None
    assert "disambiguation_needed" in result["answer_type"]
    assert "variants" in result["conclusion"].lower() or "specify which one" in result["conclusion"].lower()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)