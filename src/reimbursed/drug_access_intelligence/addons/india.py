from pathlib import Path

from drug_access_intelligence.core.loader import load_csv
from drug_access_intelligence.config import DATA_PATH


INDIA_COLUMNS = [
    "drugbank_id",
    "india_market_status",
    "india_approval_body",
    "india_price_band",
    "nppa_controlled",
    "jan_aushadhi_available",
    "pmjay_eligible",
    "cghs_covered",
    "state_scheme_possible",
    "india_drug_schedule",
    "india_prescription_restriction_level",
    "india_admin_complexity",
    "india_admin_reasoning",
    "india_access_challenges_summary",
    "india_data_confidence"
]


def load_india_features():
    """
    Load India-specific administrative add-on features.
    Missing optional columns are safely handled.
    """
    df = load_csv(
        DATA_PATH / "india_admin_features.csv"
    )

    # Ensure all expected columns exist
    for col in INDIA_COLUMNS:
        if col not in df.columns:
            df[col] = "Unclear"

    return df[INDIA_COLUMNS]

