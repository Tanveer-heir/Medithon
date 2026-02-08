from typing import Any, Dict, List, Optional
import json
import re
import sys
import os
from pathlib import Path
from dataclasses import dataclass, field

import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

# Add current directory to path for imports
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
sys.path.insert(0, parent_dir)

from data.recommendation import recommend_drugs_exhaustive
from data.main.search import get_drug_info

# Load data
DRUGS_DF = pd.read_csv('src/data/main/drugs.csv')
DDI_DF = pd.read_csv('src/data/main/drug-drug-interaction.csv')

# Conversation State
@dataclass
class ConversationState:
    # Regular slots
    last_entity_type: Optional[str] = None  # PRODUCT | BRAND_FAMILY | DRUG | DRUG_CLASS
    last_entity_name: Optional[str] = None
    last_entity_id: Optional[str] = None
    last_intent: Optional[str] = None
    awaiting_clarification: bool = False
    
    # DDI-specific slots
    ddi_primary_drug: Optional[str] = None
    ddi_secondary_drug: Optional[str] = None
    pending_ddi_intent: bool = False
    
    # Enhanced DDI slots with validation status
    interaction_primary_drug: Optional[Dict[str, Any]] = None  # {'name': str, 'status': 'VALID'|'INVALID', 'canonical_id': str}
    interaction_secondary_drug: Optional[Dict[str, Any]] = None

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
    
    # Check for DDI patterns first (more specific)
    ddi_keywords = ['interaction', 'interact', 'combine', 'with', 'compatible', 'interactions']
    if any(kw in text_lower for kw in ddi_keywords):
        return "DRUG_VS_DRUG_INTERACTION"
    
    # Check for "X and Y" pattern (two drugs mentioned)
    if ' and ' in text_lower:
        words = text_lower.split()
        drug_count = 0
        for word in words:
            # Simple heuristic: check if word could be a drug name
            if len(word) > 3 and word not in ['with', 'and', 'the', 'for', 'from', 'that', 'this']:
                # Check if it matches any known drug or brand
                for _, row in DRUGS_DF.iterrows():
                    if (word in str(row.get('primary_ingredient', '')).lower() or 
                        word in str(row.get('brand_name', '')).lower()):
                        drug_count += 1
                        break
        if drug_count >= 2:
            return "DRUG_VS_DRUG_INTERACTION"
    
    # Check other intents
    for intent, phrases in KEYWORD_INTENT_MAP.items():
        if intent != "DRUG_VS_DRUG_INTERACTION" and any(phrase in text_lower for phrase in phrases):
            return intent
    
    return None

# Normalize product name for alias resolution
def normalize_product_name(product_name: str) -> str:
    """Normalize product name by removing suffixes, hyphens, and common variations"""
    name = product_name.lower().strip()
    
    # Remove common suffixes
    suffixes = ['-m', '-d', '-cd', '-er', '-ir', '-xl', '-sr', '-cr', '-la', '-ec', '-xr']
    for suffix in suffixes:
        if name.endswith(suffix):
            name = name[:-len(suffix)]
    
    # Remove hyphens and spaces for core matching
    name = name.replace('-', '').replace(' ', '')
    
    return name

# Build product alias map for flexible matching
def build_product_alias_map() -> Dict[str, List[str]]:
    """Build a map of normalized names to full brand names"""
    alias_map = {}
    
    for _, row in DRUGS_DF.iterrows():
        brand = str(row.get('brand_name', '')).strip()
        if not brand:
            continue
            
        normalized = normalize_product_name(brand)
        
        if normalized not in alias_map:
            alias_map[normalized] = []
        
        if brand not in alias_map[normalized]:
            alias_map[normalized].append(brand)
    
    return alias_map

# Global alias map (built once)
PRODUCT_ALIAS_MAP = build_product_alias_map()

# Resolve product name with alias support
def resolve_product_with_aliases(product_name: str) -> Optional[str]:
    """Resolve product name allowing partial matches and aliases"""
    query_norm = normalize_product_name(product_name)
    
    # Direct match first
    if query_norm in PRODUCT_ALIAS_MAP:
        candidates = PRODUCT_ALIAS_MAP[query_norm]
        if len(candidates) == 1:
            return candidates[0]
        # Multiple candidates - return the first one (could be disambiguated later)
        return candidates[0]
    
    # Partial match - find brands that contain the query or vice versa
    best_match = None
    best_score = 0
    
    for norm_brand, full_brands in PRODUCT_ALIAS_MAP.items():
        # Check if query is contained in brand or brand is contained in query
        if query_norm in norm_brand or norm_brand in query_norm:
            # Prefer exact prefix/suffix matches
            if norm_brand.startswith(query_norm) or query_norm.startswith(norm_brand):
                score = len(query_norm) / len(norm_brand) if len(norm_brand) > len(query_norm) else len(norm_brand) / len(query_norm)
                if score > best_score:
                    best_score = score
                    best_match = full_brands[0]
    
    if best_match:
        return best_match
    
    return None

# Resolve entity from text (deterministic)
def resolve_entity(text: str) -> Optional[Dict[str, str]]:
    text_lower = text.lower()
    
    # First, try to extract product names from the text using pattern matching
    # Look for common product name patterns: "Brand Dosage Form" or "Brand-Modifier Dosage Form"
    words = text.split()
    potential_products = []
    
    # Try different combinations to find product names
    for i in range(len(words)):
        for j in range(i+1, min(i+5, len(words)+1)):  # Try up to 4-word combinations
            candidate = ' '.join(words[i:j])
            resolved_brand = resolve_product_with_aliases(candidate)
            if resolved_brand:
                potential_products.append((candidate, resolved_brand))
    
    # If we found potential products, use the longest match
    if potential_products:
        # Sort by length of candidate (prefer longer matches)
        potential_products.sort(key=lambda x: len(x[0]), reverse=True)
        best_candidate, resolved_brand = potential_products[0]
        
        # Find the row for this brand to get the ID
        for _, row in DRUGS_DF.iterrows():
            if str(row.get('brand_name', '')).lower() == resolved_brand.lower():
                return {"type": "PRODUCT", "name": resolved_brand, "id": str(row.name)}
    
    # Check for drug names (ingredients) - look for exact matches
    for _, row in DRUGS_DF.iterrows():
        ingredient = str(row.get('primary_ingredient', '')).lower()
        if ingredient and ingredient in text_lower:
            # Make sure it's a whole word match
            if re.search(r'\b' + re.escape(ingredient) + r'\b', text_lower):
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

# Extract multiple entities for DDI (rule-based) with validation
def extract_entities_for_ddi(text: str) -> List[Dict[str, Any]]:
    """Extract and validate drug names from text for DDI purposes"""
    text_lower = text.lower()
    found_drugs = []
    
    # Look for potential drug names in the text (words that could be drugs)
    import re
    # Split text into words, remove common stop words
    words = re.findall(r'\b\w+\b', text_lower)
    stop_words = {'do', 'does', 'the', 'and', 'or', 'with', 'interact', 'interaction', 'between', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had'}
    potential_drugs = [word for word in words if len(word) > 2 and word not in stop_words]
    
    # Validate each potential drug (including trying alias resolution for each)
    for drug_name in potential_drugs:
        # First try alias resolution for this specific word
        resolved_brand = resolve_product_with_aliases(drug_name)
        if resolved_brand:
            validated = resolve_drug_with_status(resolved_brand)
        else:
            validated = resolve_drug_with_status(drug_name)
        found_drugs.append(validated)
        if len(found_drugs) >= 2:  # Only take first two potential drugs
            break
    
    return found_drugs[:2]  # Return at most 2 drugs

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

# Resolve drug with validation status
def resolve_drug_with_status(text: str) -> Dict[str, Any]:
    """Resolve drug name and return validation status"""
    text = text.strip()
    if not text:
        return {'name': text, 'status': 'MISSING', 'canonical_id': None}
    
    # Try to resolve via canonical resolver
    canonical = resolve_drug_name(text)
    if canonical:
        # Find the ID
        for _, row in DRUGS_DF.iterrows():
            if str(row.get('primary_ingredient', '')).lower() == canonical.lower():
                return {'name': text, 'status': 'VALID', 'canonical_id': str(row.name)}
    
    # Try product/brand resolution
    resolved_brand = resolve_product_with_aliases(text)
    if resolved_brand:
        for _, row in DRUGS_DF.iterrows():
            if str(row.get('brand_name', '')).lower() == resolved_brand.lower():
                return {'name': text, 'status': 'VALID', 'canonical_id': str(row.name)}
    
    return {'name': text, 'status': 'INVALID', 'canonical_id': None}

# Validate interaction entities
def validate_interaction_entities(entityA: Optional[Dict], entityB: Optional[Dict]) -> str:
    """Return validation state: BOTH_VALID, ONE_VALID_ONE_MISSING, ONE_VALID_ONE_INVALID, BOTH_INVALID"""
    if not entityA and not entityB:
        return 'BOTH_MISSING'
    if entityA and entityB:
        if entityA['status'] == 'VALID' and entityB['status'] == 'VALID':
            return 'BOTH_VALID'
        elif entityA['status'] == 'VALID' and entityB['status'] == 'INVALID':
            return 'ONE_VALID_ONE_INVALID'
        elif entityA['status'] == 'INVALID' and entityB['status'] == 'VALID':
            return 'ONE_INVALID_ONE_VALID'
        else:
            return 'BOTH_INVALID'
    elif entityA and not entityB:
        return 'SECOND_MISSING' if entityA['status'] == 'VALID' else 'INVALID_AND_MISSING'
    elif not entityA and entityB:
        return 'FIRST_MISSING' if entityB['status'] == 'VALID' else 'MISSING_AND_INVALID'
    return 'UNKNOWN'

# Build invalid drug response
def build_invalid_drug_response(invalid_name: str) -> Dict[str, Any]:
    return {
        "answer_type": "clarification_needed",
        "conclusion": f"I couldn't recognize '{invalid_name}' as a valid drug. Please check the spelling or specify a valid drug name.",
        "evidence_refs": [],
        "disclaimers": []
    }

# Build both invalid drugs response
def build_both_invalid_response() -> Dict[str, Any]:
    return {
        "answer_type": "clarification_needed",
        "conclusion": "I couldn't recognize the specified drug names. Please enter valid drug names.",
        "evidence_refs": [],
        "disclaimers": []
    }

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
    
    # Special handling for DDI intent
    if intent == "DRUG_VS_DRUG_INTERACTION":
        state.pending_ddi_intent = True
        state.last_intent = intent
        
        # Extract and validate drugs for DDI
        ddi_entities = extract_entities_for_ddi(text)
        if len(ddi_entities) >= 2:
            state.interaction_primary_drug = ddi_entities[0]
            state.interaction_secondary_drug = ddi_entities[1]
            # Keep old fields for backward compatibility
            state.ddi_primary_drug = ddi_entities[0]['name']
            state.ddi_secondary_drug = ddi_entities[1]['name']
        elif len(ddi_entities) == 1:
            if not state.interaction_primary_drug:
                state.interaction_primary_drug = ddi_entities[0]
                state.ddi_primary_drug = ddi_entities[0]['name']
            elif not state.interaction_secondary_drug:
                state.interaction_secondary_drug = ddi_entities[0]
                state.ddi_secondary_drug = ddi_entities[0]['name']
        
        return  # Don't process regular entity/intent logic for DDI
    
    # Handle single drug mentions when DDI is pending
    if state.pending_ddi_intent and not intent:
        ddi_entities = extract_entities_for_ddi(text)
        if len(ddi_entities) == 1:
            if not state.interaction_primary_drug:
                state.interaction_primary_drug = ddi_entities[0]
                state.ddi_primary_drug = ddi_entities[0]['name']
            elif not state.interaction_secondary_drug:
                state.interaction_secondary_drug = ddi_entities[0]
                state.ddi_secondary_drug = ddi_entities[0]['name']
            return  # Don't set regular intent/entity
    
    # Regular intent/entity processing
    if intent and intent != "DRUG_VS_DRUG_INTERACTION":
        state.last_intent = intent
    
    if entity:
        state.last_entity_type = entity["type"]
        state.last_entity_name = entity["name"]
        state.last_entity_id = entity["id"]
    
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
        "disclaimers": ["Exact guidelines may vary"]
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
        "disclaimers": ["This is general information."]
    }

def get_class_interaction(drug_name: str, drug_class: str) -> Dict[str, Any]:
    # Template-based response for class interactions
    if drug_class.lower() == 'blood thinners' and drug_name.lower() == 'aspirin':
        return {
            "answer_type": "drug_class_interaction",
            "conclusion": "Aspirin may increase bleeding risk when combined with anticoagulants (blood thinners).",
            "evidence_refs": ["Clinical pharmacology knowledge"],
            "disclaimers": ["Specific interactions depend on the exact anticoagulant."]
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
        "disclaimers": ["Interaction severity may vary."]
    }

# Exact DDI lookup for state machine
def lookup_ddi_exact(drug_a: str, drug_b: str, ddi_df) -> Optional[Dict[str, Any]]:
    # Normalize drug names to canonical form
    canonical_a = resolve_drug_name(drug_a)
    canonical_b = resolve_drug_name(drug_b)
    
    if not canonical_a or not canonical_b:
        return None
    
    # Exact match lookup (case-insensitive)
    interaction = ddi_df[
        ((ddi_df['Drug_A'].str.lower() == canonical_a.lower()) & (ddi_df['Drug_B'].str.lower() == canonical_b.lower())) |
        ((ddi_df['Drug_A'].str.lower() == canonical_b.lower()) & (ddi_df['Drug_B'].str.lower() == canonical_a.lower()))
    ]
    
    if interaction.empty:
        return None
    
    desc = interaction.iloc[0]['Interaction Description']
    return {
        "answer_type": "drug_vs_drug_interaction",
        "conclusion": f"Interaction between {canonical_a} and {canonical_b}: {desc}",
        "evidence_refs": [f"drug-drug-interaction.csv:{interaction.index[0]}"],
        "disclaimers": ["Interaction severity may vary."]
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
    
    # Handle DDI flow
    if state.pending_ddi_intent:
        return handle_ddi_flow(state)
    
    # Check for binding: last_entity + new_intent or last_intent + new_entity
    if state.last_entity_type and state.last_intent:
        # We have both, execute
        result = execute_intent(state.last_intent, state.last_entity_name, state.last_entity_type)
        if result:
            reset_state(state)
            return result
    
    # If intent exists but no entity, ask for entity
    if state.last_intent and not state.last_entity_type:
        return {"answer_type": "clarification_needed", "conclusion": "Which drug or product are you asking about?", "evidence_refs": [], "disclaimers": []}
    
    # If entity exists but no intent, ask for intent
    if state.last_entity_type and not state.last_intent:
        return {"answer_type": "clarification_needed", "conclusion": "What information do you want about this drug/product (price, side effects, how it works, metabolism, interactions)?", "evidence_refs": [], "disclaimers": []}
    
    # If neither, ask for both
    return {"answer_type": "clarification_needed", "conclusion": "Could you please specify what drug/product and what information you're looking for?", "evidence_refs": [], "disclaimers": []}

# Handle DDI flow with validation
def handle_ddi_flow(state: ConversationState) -> Optional[Dict[str, Any]]:
    validation = validate_interaction_entities(state.interaction_primary_drug, state.interaction_secondary_drug)
    
    if validation == 'BOTH_VALID':
        # Both drugs valid, execute DDI lookup
        result = lookup_ddi_exact(state.interaction_primary_drug['name'], state.interaction_secondary_drug['name'], DDI_DF)
        if result:
            reset_ddi_state(state)
            return result
        else:
            drug_a = state.interaction_primary_drug['name']
            drug_b = state.interaction_secondary_drug['name']
            reset_ddi_state(state)
            return {
                "answer_type": "drug_vs_drug_interaction",
                "conclusion": f"No known interaction found between {drug_a} and {drug_b} in the available data.",
                "evidence_refs": [],
                "disclaimers": ["This is based on available drug interaction data. Consult healthcare provider for comprehensive assessment."]
            }
    
    elif validation == 'SECOND_MISSING':
        # One valid drug, missing second
        return {
            "answer_type": "clarification_needed",
            "conclusion": f"Which is the other drug to check interaction with {state.interaction_primary_drug['name']}?",
            "evidence_refs": [],
            "disclaimers": []
        }
    
    elif validation == 'FIRST_MISSING':
        # One valid drug, missing first (unlikely)
        return {
            "answer_type": "clarification_needed", 
            "conclusion": f"Which is the first drug to check interaction with {state.interaction_secondary_drug['name']}?",
            "evidence_refs": [],
            "disclaimers": []
        }
    
    elif validation == 'ONE_VALID_ONE_INVALID':
        # One valid, one invalid
        invalid_drug = state.interaction_secondary_drug['name'] if state.interaction_secondary_drug['status'] == 'INVALID' else state.interaction_primary_drug['name']
        return build_invalid_drug_response(invalid_drug)
    
    elif validation == 'ONE_INVALID_ONE_VALID':
        # One invalid, one valid
        invalid_drug = state.interaction_primary_drug['name'] if state.interaction_primary_drug['status'] == 'INVALID' else state.interaction_secondary_drug['name']
        return build_invalid_drug_response(invalid_drug)
    
    elif validation == 'BOTH_INVALID':
        # Both invalid
        return build_both_invalid_response()
    
    elif validation == 'BOTH_MISSING':
        # No drugs at all
        return {
            "answer_type": "clarification_needed",
            "conclusion": "Which two drugs would you like to check for interactions?",
            "evidence_refs": [],
            "disclaimers": []
        }
    
    else:
        # Handle INVALID_AND_MISSING or MISSING_AND_INVALID
        if state.interaction_primary_drug and state.interaction_primary_drug['status'] == 'INVALID':
            return build_invalid_drug_response(state.interaction_primary_drug['name'])
        elif state.interaction_secondary_drug and state.interaction_secondary_drug['status'] == 'INVALID':
            return build_invalid_drug_response(state.interaction_secondary_drug['name'])
        else:
            return {
                "answer_type": "clarification_needed",
                "conclusion": "Which two drugs would you like to check for interactions?",
                "evidence_refs": [],
                "disclaimers": []
            }

# Reset DDI state
def reset_ddi_state(state: ConversationState):
    state.ddi_primary_drug = None
    state.ddi_secondary_drug = None
    state.pending_ddi_intent = False
    state.last_intent = None
    state.awaiting_clarification = False
    # Reset new validation fields
    state.interaction_primary_drug = None
    state.interaction_secondary_drug = None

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