import re
import unicodedata
from pathlib import Path

import pandas as pd


def normalize_name(name: str) -> str:
    if name is None:
        return ""
    name = unicodedata.normalize("NFKC", str(name))
    name = name.lower()
    name = re.sub(r"[\(\[\{].*?[\)\]\}]", " ", name)
    name = re.sub(r"[^a-z0-9]+", " ", name)
    name = re.sub(r"\s+", " ", name).strip()
    return name


def normalize_drugs_csv(
    input_path: str | Path,
    output_path: str | Path,
    name_column: str,
) -> Path:
    input_path = Path(input_path)
    output_path = Path(output_path)

    df = pd.read_csv(input_path)
    if name_column not in df.columns:
        raise ValueError(f"Column '{name_column}' not found in {input_path}")

    df["normalized_name"] = df[name_column].map(normalize_name)
    columns_to_drop = [col for col in ["product_id", "is_discontinued"] if col in df.columns]
    if columns_to_drop:
        df = df.drop(columns=columns_to_drop)
    df.to_csv(output_path, index=False)
    return output_path


def normalize_ehhh_csv(
    input_path: str | Path,
    output_path: str | Path,
) -> Path:
    input_path = Path(input_path)
    output_path = Path(output_path)

    df = pd.read_csv(input_path)
    required_columns = ["brand_name_normalized", "ingredient", "drugbank_id"]
    missing = [col for col in required_columns if col not in df.columns]
    if missing:
        raise ValueError(f"Missing columns in {input_path}: {', '.join(missing)}")

    df["drug_name"] = df["brand_name_normalized"].map(normalize_name)
    result = df[["drug_name", "ingredient", "drugbank_id"]]
    result.to_csv(output_path, index=False)
    return output_path


if __name__ == "__main__":
    normalize_ehhh_csv(
        "src/data/other/ehhh.csv",
        "src/data/other/ehhh_normalized.csv",
    )
