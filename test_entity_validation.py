#!/usr/bin/env python3
"""Test script for DDI entity validation"""

import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'src', 'api'))

from main import (
    resolve_drug_with_status,
    validate_interaction_entities,
    build_invalid_drug_response,
    build_both_invalid_response,
    ConversationState,
    update_state,
    handle_ddi_flow,
    DRUGS_DF
)

def test_entity_validation():
    print("=== Testing Entity Validation ===")

    # Test resolve_drug_with_status
    print("Testing resolve_drug_with_status:")
    valid_drug = resolve_drug_with_status("aspirin")
    print(f"  aspirin: {valid_drug}")

    invalid_drug = resolve_drug_with_status("aspirinasdf")
    print(f"  aspirinasdf: {invalid_drug}")

    # Test validation combinations
    print("\nTesting validate_interaction_entities:")
    both_valid = validate_interaction_entities(valid_drug, valid_drug)
    print(f"  both valid: {both_valid}")

    one_valid_one_invalid = validate_interaction_entities(valid_drug, invalid_drug)
    print(f"  one valid, one invalid: {one_valid_one_invalid}")

    both_invalid = validate_interaction_entities(invalid_drug, invalid_drug)
    print(f"  both invalid: {both_invalid}")

    second_missing = validate_interaction_entities(valid_drug, None)
    print(f"  second missing: {second_missing}")

def test_ddi_scenarios():
    print("\n=== Testing DDI Scenarios ===")

    # Test 1: Valid drugs
    state1 = ConversationState()
    update_state("do aspirin and warfarin interact", state1)
    result1 = handle_ddi_flow(state1)
    print(f"Valid drugs (aspirin + warfarin): {result1['conclusion'][:50]}...")

    # Test 2: One valid, one invalid
    state2 = ConversationState()
    update_state("do aspirin and warfarinasdf interact", state2)
    result2 = handle_ddi_flow(state2)
    print(f"One valid, one invalid: {result2['conclusion']}")

    # Test 3: Both invalid
    state3 = ConversationState()
    update_state("do aspirinasdf and warfarinasdf interact", state3)
    result3 = handle_ddi_flow(state3)
    print(f"Both invalid: {result3['conclusion']}")

    # Test 4: One drug missing
    state4 = ConversationState()
    update_state("aspirin interaction", state4)
    result4 = handle_ddi_flow(state4)
    print(f"One drug missing: {result4['conclusion']}")

if __name__ == "__main__":
    try:
        test_entity_validation()
        test_ddi_scenarios()
        print("\n=== All tests completed successfully ===")
    except Exception as e:
        print(f"Error during testing: {e}")
        import traceback
        traceback.print_exc()