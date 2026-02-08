#!/usr/bin/env python3
"""
Test script for the drug recommendation API
"""

import requests
import json

def test_recommend_api():
    """Test the /recommend endpoint with sample data"""

    # API endpoint
    url = "http://localhost:8000/recommend"

    # Sample payload matching the API schema
    payload = {
        "condition_queries": ["hypertension", "diabetes"],
        "current_meds": ["Metformin"],
        "patient_flags": {"pregnancy": True},
        "avoid_side_effect_terms": ["nausea", "dizziness"],
        "constraints": {"habit_forming": "no"},
        "max_price_inr": 500.0,
        "top_k": 5,
        "safety_filter": "exclude_avoid"
    }

    print("Testing drug recommendation API...")
    print(f"URL: {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    print("-" * 50)

    try:
        # Make the POST request
        response = requests.post(url, json=payload, timeout=30)

        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        print("-" * 50)

        if response.status_code == 200:
            data = response.json()
            print("SUCCESS! Response data:")
            
            if isinstance(data, list) and len(data) > 0:
                print(f"First drug has {len(data[0])} keys:")
                for key in sorted(data[0].keys()):
                    print(f"  - {key}")
                print()
                
                # Show a few key fields
                drug = data[0]
                print("Sample drug details:")
                print(f"  Name: {drug.get('drug_name', 'N/A')}")
                print(f"  Brand: {drug.get('brand_name', 'N/A')}")
                print(f"  Price: ₹{drug.get('price_inr', 'N/A')}")
                print(f"  Therapeutic Class: {drug.get('therapeutic_class', 'N/A')}")
                print(f"  Manufacturer: {drug.get('manufacturer', 'N/A')}")
                print(f"  Active Ingredients: {drug.get('active_ingredients', 'N/A')}")
                print(f"  Uses: {drug.get('uses', 'N/A')}")
                print(f"  Side Effects: {drug.get('side_effects', 'N/A')}")
                print(f"  Safety: {drug.get('safety', 'N/A')}")
                print()
            
            print(json.dumps(data[:1], indent=2))  # Show first item only

            # Print summary
            if isinstance(data, list) and len(data) > 0:
                print(f"\nReceived {len(data)} drug recommendations:")
                for i, drug in enumerate(data, 1):
                    print(f"{i}. {drug.get('drug_name', 'Unknown')} - {drug.get('brand_name', 'Unknown')} (₹{drug.get('price_inr', 'N/A')})")
            else:
                print("No recommendations received")

        else:
            print("ERROR! Response:")
            try:
                error_data = response.json()
                print(json.dumps(error_data, indent=2))
            except:
                print(response.text)

    except requests.exceptions.RequestException as e:
        print(f"Request failed: {e}")
    except Exception as e:
        print(f"Unexpected error: {e}")

def test_health_endpoint():
    """Test the health endpoint"""
    url = "http://localhost:8000/health"

    print("\n" + "="*50)
    print("Testing health endpoint...")
    print(f"URL: {url}")

    try:
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")

if __name__ == "__main__":
    test_health_endpoint()
    test_recommend_api()