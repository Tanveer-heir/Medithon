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

    # Demo 8: Brand Family Resolution
    print("8. Brand Family Resolution:")
    print("Query: 'Dolo'")
    response = requests.post(base_url, json={"query": "Dolo", "session_id": "demo6"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 9: Intent-first, then entity (binding test)
    print("9. Intent-first binding:")
    print("Query: 'side effects'")
    response = requests.post(base_url, json={"query": "side effects", "session_id": "demo7"})
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print("Query: 'metformin'")
    response = requests.post(base_url, json={"query": "metformin", "session_id": "demo7"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 10: Entity-first, then intent (binding test)
    print("10. Entity-first binding:")
    print("Query: 'Allegra-M Tablet'")
    response = requests.post(base_url, json={"query": "Allegra-M Tablet", "session_id": "demo8"})
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print("Query: 'how it works'")
    response = requests.post(base_url, json={"query": "how it works", "session_id": "demo8"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 11: Drug-drug interaction
    print("11. Drug-Drug Interaction:")
    print("Query: 'aspirin and warfarin interaction'")
    response = requests.post(base_url, json={"query": " ", "session_id": "demo9"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 12: Product metabolism
    print("12. Product Metabolism:")
    print("Query: 'metabolism of Allegra-M Tablet'")
    response = requests.post(base_url, json={"query": "metabolism of Allegra-M Tablet", "session_id": "demo10"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 13: Generic drug MOA
    print("13. Generic Drug Mechanism of Action:")
    print("Query: 'how does metformin work'")
    response = requests.post(base_url, json={"query": "how does metformin work", "session_id": "demo11"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 14: Unknown query
    print("14. Unknown Query:")
    print("Query: 'what is the weather today'")
    response = requests.post(base_url, json={"query": "what is the weather today", "session_id": "demo12"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    # Demo 15: Follow-up with different intent on same entity
    print("15. Multiple intents on same entity:")
    print("Query: 'Allegra-M Tablet'")
    response = requests.post(base_url, json={"query": "Allegra-M Tablet", "session_id": "demo13"})
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print("Query: 'price'")
    response = requests.post(base_url, json={"query": "price", "session_id": "demo13"})
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print("Query: 'side effects'")
    response = requests.post(base_url, json={"query": "side effects", "session_id": "demo13"})
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

    print("=== DEMO COMPLETE ===")

if __name__ == "__main__":
    demo_test()