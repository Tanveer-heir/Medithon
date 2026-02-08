"""
Comprehensive Test Suite for Medical Chatbot
Tests both unit functions and API integration
"""

import requests
import json
import sys
import os

# Add src to path for imports
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

from api.main import (
    ConversationState, update_state_and_maybe_execute, resolve_brand_family,
    resolve_entity, infer_intent_rule_based, execute_intent,
    test_brand_family_resolution, test_product_price, test_generic_drug_safety
)

def run_unit_tests():
    """Run unit tests for individual functions"""
    print("=== UNIT TESTS ===\n")

    # Test resolve_brand_family
    print("1. Testing resolve_brand_family():")
    variants = resolve_brand_family("Dolo")
    if variants:
        print(f"   ✓ Found {len(variants)} variants for 'Dolo'")
        for v in variants[:2]:  # Show first 2
            print(f"     - {v['name']}")
    else:
        print("   ✗ No variants found for 'Dolo'")

    # Test resolve_entity
    print("\n2. Testing resolve_entity():")
    entity = resolve_entity("Allegra-M Tablet")
    if entity:
        print(f"   ✓ Resolved 'Allegra-M Tablet' as {entity['type']}: {entity['name']}")
    else:
        print("   ✗ Failed to resolve 'Allegra-M Tablet'")

    # Test infer_intent_rule_based
    print("\n3. Testing infer_intent_rule_based():")
    intent = infer_intent_rule_based("side effects")
    if intent == "PRODUCT_SAFETY":
        print("   ✓ Correctly inferred 'side effects' as PRODUCT_SAFETY")
    else:
        print(f"   ✗ Expected PRODUCT_SAFETY, got {intent}")

    # Test conversation state binding
    print("\n4. Testing conversation state binding:")
    state = ConversationState()
    result = update_state_and_maybe_execute("Allegra-M Tablet", state)
    if result and "clarification_needed" in result.get("answer_type", ""):
        print("   ✓ Entity-only query asks for clarification")
        result2 = update_state_and_maybe_execute("side effects", state)
        if result2 and "product_safety" in result2.get("answer_type", ""):
            print("   ✓ Follow-up intent binds to previous entity")
        else:
            print("   ✗ Follow-up intent failed to bind")
    else:
        print("   ✗ Entity-only query didn't ask for clarification")

    # Run built-in tests
    print("\n5. Running built-in test functions:")
    try:
        test_brand_family_resolution()
        print("   ✓ test_brand_family_resolution passed")
    except Exception as e:
        print(f"   ✗ test_brand_family_resolution failed: {e}")

    try:
        test_product_price()
        print("   ✓ test_product_price passed")
    except Exception as e:
        print(f"   ✗ test_product_price failed: {e}")

    try:
        test_generic_drug_safety()
        print("   ✓ test_generic_drug_safety passed")
    except Exception as e:
        print(f"   ✗ test_generic_drug_safety failed: {e}")

    print("\n=== UNIT TESTS COMPLETE ===\n")

def run_api_integration_tests():
    """Run API integration tests"""
    print("=== API INTEGRATION TESTS ===\n")

    base_url = "http://localhost:8003/llm/search"

    test_cases = [
        {
            "name": "Brand Family Resolution",
            "query": "Dolo",
            "session_id": "api_test_1",
            "expected_type": "disambiguation_needed"
        },
        {
            "name": "Product Price Query",
            "query": "What is the price of Allegra-M Tablet?",
            "session_id": "api_test_2",
            "expected_type": "product_price"
        },
        {
            "name": "Generic Drug Safety",
            "query": "side effects of metformin",
            "session_id": "api_test_3",
            "expected_type": "generic_drug_safety"
        },
        {
            "name": "Entity-first binding",
            "queries": [
                {"query": "Allegra-M Tablet", "session_id": "api_test_4", "expected_type": "clarification_needed"},
                {"query": "how it works", "session_id": "api_test_4", "expected_type": "product_moa"}
            ]
        },
        {
            "name": "Intent-first binding",
            "queries": [
                {"query": "side effects", "session_id": "api_test_5", "expected_type": "clarification_needed"},
                {"query": "metformin", "session_id": "api_test_5", "expected_type": "generic_drug_safety"}
            ]
        },
        {
            "name": "Drug-Drug Interaction",
            "query": "aspirin and warfarin interaction",
            "session_id": "api_test_6",
            "expected_type": "drug_vs_drug_interaction"
        },
        {
            "name": "Class Interaction",
            "query": "aspirin with blood thinners",
            "session_id": "api_test_7",
            "expected_type": "drug_class_interaction"
        },
        {
            "name": "Unknown Query",
            "query": "what is the weather today",
            "session_id": "api_test_8",
            "expected_type": "clarification_needed"
        }
    ]

    for i, test_case in enumerate(test_cases, 1):
        print(f"{i}. {test_case['name']}:")

        if "queries" in test_case:
            # Multiple queries for binding tests
            for j, query_data in enumerate(test_case["queries"]):
                print(f"   Query {j+1}: '{query_data['query']}'")
                try:
                    response = requests.post(base_url, json={
                        "query": query_data["query"],
                        "session_id": query_data["session_id"]
                    }, timeout=10)

                    if response.status_code == 200:
                        data = response.json()
                        actual_type = data.get("answer_type", "unknown")
                        if actual_type == query_data["expected_type"]:
                            print(f"   ✓ Got expected response type: {actual_type}")
                        else:
                            print(f"   ⚠ Got {actual_type}, expected {query_data['expected_type']}")
                    else:
                        print(f"   ✗ HTTP {response.status_code}: {response.text}")
                except Exception as e:
                    print(f"   ✗ Error: {e}")
        else:
            # Single query
            print(f"   Query: '{test_case['query']}'")
            try:
                response = requests.post(base_url, json={
                    "query": test_case["query"],
                    "session_id": test_case["session_id"]
                }, timeout=10)

                if response.status_code == 200:
                    data = response.json()
                    actual_type = data.get("answer_type", "unknown")
                    if actual_type == test_case["expected_type"]:
                        print(f"   ✓ Got expected response type: {actual_type}")
                    else:
                        print(f"   ⚠ Got {actual_type}, expected {test_case['expected_type']}")
                else:
                    print(f"   ✗ HTTP {response.status_code}: {response.text}")
            except Exception as e:
                print(f"   ✗ Error: {e}")

        print()

    print("=== API INTEGRATION TESTS COMPLETE ===\n")

def run_performance_tests():
    """Run performance tests"""
    print("=== PERFORMANCE TESTS ===\n")

    base_url = "http://localhost:8003/llm/search"
    import time

    queries = [
        "side effects of metformin",
        "how does aspirin work",
        "price of Allegra-M Tablet",
        "aspirin with blood thinners",
        "Dolo"
    ]

    print("Testing response times for common queries:")
    for query in queries:
        start_time = time.time()
        try:
            response = requests.post(base_url, json={
                "query": query,
                "session_id": f"perf_{hash(query)}"
            }, timeout=10)

            elapsed = time.time() - start_time
            if response.status_code == 200:
                print(f"   ✓ {query[:30]:<30} {elapsed:.2f}s")
            else:
                print(f"   ✗ {query[:30]:<30} {elapsed:.2f}s (HTTP {response.status_code})")
        except Exception as e:
            elapsed = time.time() - start_time
            print(f"   ✗ {query[:30]:<30} {elapsed:.2f}s (Error: {str(e)[:30]})")
    print("\n=== PERFORMANCE TESTS COMPLETE ===\n")

def run_edge_case_tests():
    """Run edge case tests"""
    print("=== EDGE CASE TESTS ===\n")

    base_url = "http://localhost:8003/llm/search"

    edge_cases = [
        {
            "name": "Empty query",
            "query": "",
            "expected_contains": "clarification_needed"
        },
        {
            "name": "Very long query",
            "query": "what are the side effects of metformin and how does it interact with aspirin and what is the price of Allegra-M Tablet and how does it work" * 5,
            "expected_contains": "clarification_needed"
        },
        {
            "name": "Special characters",
            "query": "side effects of metformin!!!???",
            "expected_contains": "generic_drug_safety"
        },
        {
            "name": "Mixed case",
            "query": "SiDe EfFeCtS oF mEtFoRmIn",
            "expected_contains": "generic_drug_safety"
        },
        {
            "name": "Non-medical query",
            "query": "who won the world cup in 2022",
            "expected_contains": "clarification_needed"
        }
    ]

    for test_case in edge_cases:
        print(f"Testing: {test_case['name']}")
        print(f"Query: '{test_case['query'][:50]}{'...' if len(test_case['query']) > 50 else ''}'")

        try:
            response = requests.post(base_url, json={
                "query": test_case["query"],
                "session_id": f"edge_{hash(test_case['query'])}"
            }, timeout=15)

            if response.status_code == 200:
                data = response.json()
                conclusion = data.get("conclusion", "").lower()
                answer_type = data.get("answer_type", "").lower()

                if test_case["expected_contains"].lower() in conclusion or test_case["expected_contains"].lower() in answer_type:
                    print("   ✓ Passed")
                else:
                    print(f"   ⚠ Unexpected response: {answer_type}")
            else:
                print(f"   ✗ HTTP {response.status_code}")
        except Exception as e:
            print(f"   ✗ Error: {e}")

        print()

    print("=== EDGE CASE TESTS COMPLETE ===\n")

if __name__ == "__main__":
    print("🧪 COMPREHENSIVE TEST SUITE FOR MEDICAL CHATBOT\n")

    # Check if API is running
    try:
        response = requests.get("http://localhost:8003/health", timeout=5)
        if response.status_code == 200:
            print("✅ API server is running on port 8003")
        else:
            print("⚠️  API server responded but not healthy")
    except:
        print("❌ API server not running on port 8003")
        print("Please start the server with: $env:PYTHONPATH='.'; python src/api/main.py")
        sys.exit(1)

    # Run all test suites
    run_unit_tests()
    run_api_integration_tests()
    run_performance_tests()
    run_edge_case_tests()

    print("🎉 ALL TESTS COMPLETED!")