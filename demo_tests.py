import requests
import json

def demo_test():
    base_url = "http://localhost:8004/llm/search"

    print("=== DEMO: Medical Chatbot with Rule-Based Intent & Entity Extraction ===\n")

    # Demo 1: Product price query
    print("1. Product Price Query:")
    print("Query: 'What is the price of Allegra-M Tablet?'")
    response = requests.post(base_url, json={"query": "What is the price of Allegra-M Tablet?", "session_id": "demo1"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 2: Follow-up "how it works" (should reuse previous product entity)
    print("2. Follow-up 'how it works' (reuses Allegra-M Tablet):")
    print("Query: 'how it works'")
    response = requests.post(base_url, json={"query": "how it works", "session_id": "demo1"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 3: Follow-up "metabolism" (should reuse previous product entity)
    print("3. Follow-up 'metabolism' (reuses Allegra-M Tablet):")
    print("Query: 'metabolism'")
    response = requests.post(base_url, json={"query": "metabolism", "session_id": "demo1"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 4: Product safety (combo product mentions ingredients)
    print("4. Product Safety (combo product):")
    print("Query: 'side effects of Allegra-M Tablet'")
    response = requests.post(base_url, json={"query": "side effects of Allegra-M Tablet", "session_id": "demo2"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 5: Generic drug safety
    print("5. Generic Drug Safety:")
    print("Query: 'side effects of metformin'")
    response = requests.post(base_url, json={"query": "side effects of metformin", "session_id": "demo3"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 6: Class interaction
    print("6. Class Interaction:")
    print("Query: 'aspirin with blood thinners'")
    response = requests.post(base_url, json={"query": "aspirin with blood thinners", "session_id": "demo4"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 7: Product name alone (should ask for intent)
    print("7. Product name alone (asks for intent):")
    print("Query: 'Allegra-M Tablet'")
    response = requests.post(base_url, json={"query": "Allegra-M Tablet", "session_id": "demo5"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    print("=== DEMO COMPLETE ===")

if __name__ == "__main__":
    demo_test()