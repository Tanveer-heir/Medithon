import pandas as pd
from typing import Dict, List, Optional
import os

# Use absolute path based on this script's location
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BASE_DIR = os.path.join(SCRIPT_DIR)


def _normalize(text: str) -> str:
    return str(text).strip().lower()

def _to_python(obj):
    """Convert pandas / numpy types to native Python types"""
    if hasattr(obj, "item"):
        return obj.item()
    return obj

def load_drug_data(base_dir: str = BASE_DIR):
    drugs_df = pd.read_csv(f"{base_dir}/drugs.csv")
    interactions_df = pd.read_csv(f"{base_dir}/drug-drug-interaction.csv")

    # normalize relevant columns once
    for col in ["brand_name", "drug_name", "normalized_name"]:
        drugs_df[col] = drugs_df[col].astype(str).apply(_normalize)

    interactions_df["Drug_A"] = interactions_df["Drug_A"].astype(str).apply(_normalize)
    interactions_df["Drug_B"] = interactions_df["Drug_B"].astype(str).apply(_normalize)

    return drugs_df, interactions_df


def _find_drug(drugs_df: pd.DataFrame, user_query: str) -> Optional[pd.Series]:
    """
    Priority:
    1. brand_name
    2. drug_name
    3. normalized_name
    """
    q = _normalize(user_query)

    for col in ["brand_name", "drug_name", "normalized_name"]:
        match = drugs_df[drugs_df[col] == q]
        if not match.empty:
            return match.iloc[0]

    # fallback: partial match (last resort)
    for col in ["brand_name", "drug_name"]:
        match = drugs_df[drugs_df[col].str.contains(q, na=False)]
        if not match.empty:
            return match.iloc[0]

    return None


def get_drug_info(
    drug_name: str,
    other_drugs: Optional[List[str]] = None,
    base_dir: str = BASE_DIR,
) -> Dict:
    drugs_df, interactions_df = load_drug_data(base_dir)

    # ---------------------------
    # Find main drug
    # ---------------------------
    drug_row = _find_drug(drugs_df, drug_name)

    if drug_row is None:
        return {"error": f"Drug '{drug_name}' not found"}

    drug_norm = drug_row["normalized_name"]

    # ---------------------------
    # Interaction check
    # ---------------------------
    interactions = []

    for other in other_drugs or []:
        other_row = _find_drug(drugs_df, other)
        if other_row is None:
            continue

        other_norm = other_row["normalized_name"]

        matches = interactions_df[
            (
                (interactions_df["Drug_A"] == drug_norm)
                & (interactions_df["Drug_B"] == other_norm)
            )
            | (
                (interactions_df["Drug_B"] == drug_norm)
                & (interactions_df["Drug_A"] == other_norm)
            )
        ]

        for _, row in matches.iterrows():
            interactions.append(
                {
                    "with_drug": other_row["drug_name"],
                    "with_drug_normalized": other_norm,
                    "level": row.get("Level"),
                    "description": row.get("Interaction Description"),
                }
            )

    # ---------------------------
    # Final response
    # ---------------------------
    return {
    "drug": {
        "drug_id": _to_python(drug_row.get("drug_id")),
        "brand_name": _to_python(drug_row.get("brand_name")),
        "drug_name": _to_python(drug_row.get("drug_name")),
        "normalized_name": _to_python(drug_norm),
        "drugbank_id": _to_python(drug_row.get("drugbank_id")),
        "manufacturer": _to_python(drug_row.get("manufacturer")),
        "price_inr": _to_python(drug_row.get("price_inr")),
        "dosage_form": _to_python(drug_row.get("dosage_form")),
        "pack_size": _to_python(drug_row.get("pack_size")),
        "pack_unit": _to_python(drug_row.get("pack_unit")),
        "primary_ingredient": _to_python(drug_row.get("primary_ingredient")),
        "primary_strength": _to_python(drug_row.get("primary_strength")),
        "therapeutic_class": _to_python(drug_row.get("therapeutic_class")),
        "chemical_class": _to_python(drug_row.get("chemical_class")),
        "habit_forming": _to_python(drug_row.get("habit_forming")),
        "uses": _to_python(drug_row.get("uses")),
        "side_effects": _to_python(drug_row.get("side_effects")),
        "medicine_desc": _to_python(drug_row.get("medicine_desc")),
        "how_to_use": _to_python(drug_row.get("HOW_TO_USE")),
        "how_it_works": _to_python(drug_row.get("HOW_WORKS")),
        "quick_tips": _to_python(drug_row.get("QUICK_TIPS")),
        "safety_advice": {
            "alcohol": _to_python(drug_row.get("SAFETY_ADVICE_TO_ALCOHOL")),
            "pregnancy": _to_python(drug_row.get("SAFETY_ADVICE_TO_PREGNANCY")),
            "breast_feeding": _to_python(drug_row.get("SAFETY_ADVICE_TO_BREAST_FEEDING")),
            "driving": _to_python(drug_row.get("SAFETY_ADVICE_TO_DRIVING")),
            "kidney": _to_python(drug_row.get("SAFETY_ADVICE_TO_KIDNEY")),
            "liver": _to_python(drug_row.get("SAFETY_ADVICE_TO_LIVER")),
        },
    },
    "interactions": [
        {
            "with_drug": _to_python(i["with_drug"]),
            "with_drug_normalized": _to_python(i["with_drug_normalized"]),
            "level": _to_python(i["level"]),
            "description": _to_python(i["description"]),
        }
        for i in interactions
    ],
}

if __name__ == "__main__":
    import json

    res = get_drug_info(
        drug_name="Metformin",
        other_drugs=["Atorvastatin", "Ibuprofen"],
    )
    print(json.dumps(res, indent=2))
