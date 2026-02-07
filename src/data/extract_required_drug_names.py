"""Extract required drug name fields from drugs.csv into a new CSV."""

from __future__ import annotations

import csv
import os
import re

DEFAULT_DRUGS_CSV = os.path.join("src", "data", "main", "drugs.csv")
DEFAULT_OUTPUT_CSV = os.path.join("src", "data", "main", "required_drug_names.csv")
REQUIRED_FIELDS = ("brand_name", "primary_ingredient")

FORM_STOPWORDS = {
    "injection",
    "tablet",
    "sr",
    "dusting",
    "powder",
}
DOSE_UNITS = "mg|mcg|ug|g|kg|ml|iu"


def _normalize_name(value: str) -> str:
    if not value:
        return ""
    value = value.lower()
    value = re.sub(r"\([^)]*\)", " ", value)
    value = re.sub(
        rf"\b\d+(?:\.\d+)?\s*(?:{DOSE_UNITS})\b",
        " ",
        value,
    )
    value = re.sub(
        rf"\b\d+(?:\.\d+)?\s*(?:{DOSE_UNITS})\s*/\s*"
        rf"\d+(?:\.\d+)?\s*(?:{DOSE_UNITS})\b",
        " ",
        value,
    )
    value = re.sub(r"\b\d+(?:\.\d+)?\b", " ", value)
    value = value.replace("dusting powder", " ")
    value = re.sub(r"[^a-z0-9]+", " ", value)
    tokens = [token for token in value.split() if token not in FORM_STOPWORDS]
    return " ".join(tokens)


def extract_required_drug_names(
    drugs_csv: str = DEFAULT_DRUGS_CSV,
    output_csv: str = DEFAULT_OUTPUT_CSV,
) -> int:
    """Write a reduced CSV with only required drug name columns."""
    with open(drugs_csv, "r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None:
            raise ValueError("drugs.csv has no header row")
        missing = [field for field in REQUIRED_FIELDS if field not in reader.fieldnames]
        if missing:
            raise ValueError(f"drugs.csv missing columns: {', '.join(missing)}")

        rows = list(reader)

    with open(output_csv, "w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(REQUIRED_FIELDS))
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    "brand_name": _normalize_name(row.get("brand_name", "")),
                    "primary_ingredient": row.get("primary_ingredient", ""),
                }
            )

    return len(rows)


if __name__ == "__main__":
    total = extract_required_drug_names()
    print(f"Wrote {total} rows to {DEFAULT_OUTPUT_CSV}")
