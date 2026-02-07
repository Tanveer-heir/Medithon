from pathlib import Path

import pandas as pd
import pyarrow as pa
import pyarrow.dataset as ds
import pyarrow.parquet as pq

SOURCE = Path("src/data/main/db.parquet")
BACKUP = Path("src/data/main/db.parquet.bak")
OUTPUT = Path("src/data/main/db.parquet")
TEMP = Path("src/data/main/db.parquet.tmp")

COLUMNS = [
    "drugbank_id",
    "indication",
    "mechanism-of-action",
    "pharmacodynamics",
    "food-interaction",
    "drug-interaction_name",
    "drug-interaction_description",
    "gene-name",
    "general-function",
    "specific-function",
    "cellular-location",
    "enzyme_name",
    "enzyme_action",
    "inhibition-strength",
    "transporter_name",
    "transporter_action",
    "fda-label",
]


def _coalesce_id(row: dict) -> str:
    for col in ("drugbank_id", "drugbank-id_primary", "drugbank-id"):
        value = row.get(col)
        if value is None:
            continue
        text = str(value).strip()
        if text:
            return text
    return ""


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(SOURCE)

    dataset = ds.dataset(SOURCE, format="parquet")
    selected = [c for c in COLUMNS if c in dataset.schema.names]

    if SOURCE.exists() and not BACKUP.exists():
        BACKUP.write_bytes(SOURCE.read_bytes())

    if TEMP.exists():
        TEMP.unlink()

    writer = None
    seen_ids = set()
    total_rows = 0
    written_rows = 0

    try:
        for batch in dataset.to_batches(columns=selected):
            df = batch.to_pandas()
            if df.empty:
                continue

            df["drugbank_id"] = df.apply(_coalesce_id, axis=1)
            df = df[df["drugbank_id"] != ""].copy()
            if df.empty:
                continue

            df = df.drop_duplicates(subset=["drugbank_id"], keep="first")
            if df.empty:
                continue

            # Deduplicate across batches using a set, avoiding full-table memory use.
            df = df[~df["drugbank_id"].isin(seen_ids)].copy()
            if df.empty:
                continue
            seen_ids.update(df["drugbank_id"].tolist())

            table = pa.Table.from_pandas(df, preserve_index=False)
            if writer is None:
                writer = pq.ParquetWriter(TEMP, table.schema)
            writer.write_table(table)

            total_rows += len(batch)
            written_rows += len(df)

    finally:
        if writer is not None:
            writer.close()

    if TEMP.exists():
        TEMP.replace(OUTPUT)

    print(f"Wrote optimized db.parquet rows={written_rows} (scanned={total_rows})")


if __name__ == "__main__":
    main()
