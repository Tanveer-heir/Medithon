import sys
import os

# --------------------------------------------------
# Ensure project root is on PYTHONPATH
# (needed only when running this file directly)
# --------------------------------------------------
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
if PROJECT_ROOT not in sys.path:
    sys.path.append(PROJECT_ROOT)

# --------------------------------------------------
# Imports
# --------------------------------------------------
import pandas as pd
from drug_access_intelligence.service.access_service import DrugAccessService

# --------------------------------------------------
# Example input dataset (any project can supply this)
# Only requirement: drug_name
# --------------------------------------------------
df = pd.DataFrame({
    "drug_name": ["Cetuximab", "Etanercept", "Bivalirudin"],
    "some_other_feature": [1, 2, 3]
})

# --------------------------------------------------
# Initialize standalone admin intelligence service
# --------------------------------------------------
service = DrugAccessService()

# --------------------------------------------------
# Build administrative intelligence using drug names
# --------------------------------------------------
enriched = service.build_admin_insights_bulk(df["drug_name"].tolist())

# --------------------------------------------------
# Output
# --------------------------------------------------
print("\n=== Enriched Dataset ===\n")
print(enriched)

# --------------------------------------------------
# Optional: fetch one drug directly
# --------------------------------------------------
print("\n=== Single Drug Lookup (Cetuximab) ===\n")
print(service.get_drug("Cetuximab"))
