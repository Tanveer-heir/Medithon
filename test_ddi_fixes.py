#!/usr/bin/env python3
"""Test script for DDI flow and brand alias resolution"""

import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'src', 'api'))

from main import (
    normalize_product_name,
    build_product_alias_map,
    resolve_product_with_aliases,
    infer_intent_rule_based,
    extract_entities_for_ddi,
    update_state,
    ConversationState,
    handle_ddi_flow,
    lookup_ddi_exact,
    DRUGS_DF,
    DDI_DF
)

def test_brand_alias_resolution():
    print("=== Testing Brand Alias Resolution ===")

    # Test normalize_product_name
    print(f"normalize_product_name('Allegra-M'): {normalize_product_name('Allegra-M')}")
    print(f"normalize_product_name('allegra d'): {normalize_product_name('allegra d')}")

    # Test alias map building
    alias_map = build_product_alias_map()
    print(f"Sample alias map entries: {dict(list(alias_map.items())[:3])}")

    # Test resolve_product_with_aliases
    test_cases = ['allegra', 'allegra-m', 'allegra d', 'aspirin', 'tylenol']
    for case in test_cases:
        result = resolve_product_with_aliases(case)
        print(f"resolve_product_with_aliases('{case}'): {result}")

def test_ddi_intent_detection():
    print("\n=== Testing DDI Intent Detection ===")

    test_cases = [
        "do aspirin and warfarin interact",
        "interaction between metformin and insulin",
        "aspirin with blood thinners",
        "side effects of metformin"
    ]

    for case in test_cases:
        intent = infer_intent_rule_based(case)
        entities = extract_entities_for_ddi(case)
        print(f"Text: '{case}'")
        print(f"  Intent: {intent}")
        print(f"  Entities: {entities}")
        print()

def test_ddi_state_machine():
    print("=== Testing DDI State Machine ===")

    # Test 1: Start DDI conversation
    state = ConversationState()
    text1 = "do aspirin and warfarin interact"
    update_state(text1, state)
    print(f"After '{text1}':")
    print(f"  pending_ddi_intent: {state.pending_ddi_intent}")
    print(f"  ddi_primary_drug: {state.ddi_primary_drug}")
    print(f"  ddi_secondary_drug: {state.ddi_secondary_drug}")

    # Test handle_ddi_flow
    result = handle_ddi_flow(state)
    print(f"  handle_ddi_flow result: {result}")

def test_ddi_lookup():
    print("\n=== Testing DDI Lookup ===")

    # Debug: Check what drugs are in DRUGS_DF
    print("Sample drugs in DRUGS_DF:")
    for i, (_, row) in enumerate(DRUGS_DF.head(5).iterrows()):
        print(f"  {i}: drug_name='{row.get('drug_name')}', brand_name='{row.get('brand_name')}', primary_ingredient='{row.get('primary_ingredient')}'")

    # Debug: Check DDI_DF structure
    print(f"\nDDI_DF shape: {DDI_DF.shape}")
    print(f"DDI_DF columns: {list(DDI_DF.columns)}")
    if not DDI_DF.empty:
        print("Sample DDI entries:")
        for i, (_, row) in enumerate(DDI_DF.head(3).iterrows()):
            print(f"  {i}: {dict(row)}")

    # Debug: Check if aspirin/warfarin are in DDI data
    aspirin_entries = DDI_DF[DDI_DF['Drug_A'].str.lower() == 'aspirin']
    warfarin_entries = DDI_DF[DDI_DF['Drug_B'].str.lower() == 'warfarin']
    print(f"\nAspirin as Drug_A: {len(aspirin_entries)} entries")
    print(f"Warfarin as Drug_B: {len(warfarin_entries)} entries")
    
    # Check for aspirin-warfarin interaction
    interaction = DDI_DF[
        ((DDI_DF['Drug_A'].str.lower() == 'aspirin') & (DDI_DF['Drug_B'].str.lower() == 'warfarin')) |
        ((DDI_DF['Drug_A'].str.lower() == 'warfarin') & (DDI_DF['Drug_B'].str.lower() == 'aspirin'))
    ]
    print(f"Aspirin-Warfarin interactions: {len(interaction)} entries")
    if not interaction.empty:
        print(f"Sample interaction: {interaction.iloc[0]['Interaction Description']}")

    # Test resolve_drug_name
    from main import resolve_drug_name
    print(f"\nresolve_drug_name('aspirin'): {resolve_drug_name('aspirin')}")
    print(f"resolve_drug_name('warfarin'): {resolve_drug_name('warfarin')}")

    # Test lookup_ddi_exact
    result = lookup_ddi_exact("aspirin", "warfarin", DDI_DF)
    print(f"lookup_ddi_exact('aspirin', 'warfarin'): {result}")

    result = lookup_ddi_exact("metformin", "insulin", DDI_DF)
    print(f"lookup_ddi_exact('metformin', 'insulin'): {result}")

if __name__ == "__main__":
    try:
        test_brand_alias_resolution()
        test_ddi_intent_detection()
        test_ddi_state_machine()
        test_ddi_lookup()
        print("\n=== All tests completed ===")
    except Exception as e:
        print(f"Error during testing: {e}")
        import traceback
        traceback.print_exc()