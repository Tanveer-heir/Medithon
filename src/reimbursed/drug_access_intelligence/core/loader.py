import pandas as pd
from drug_access_intelligence.core.schema import CORE_KEY


def load_csv(path: str, required_key: str = CORE_KEY) -> pd.DataFrame:
    df = pd.read_csv(path, dtype=str)

    df.columns = (
        df.columns
        .str.strip()
        .str.lower()
        .str.replace(" ", "_")
    )

    if required_key and required_key not in df.columns:
        raise ValueError(f"Missing required key: {required_key}")

    return df
