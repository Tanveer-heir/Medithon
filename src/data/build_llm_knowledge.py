import argparse
from pathlib import Path
from typing import Iterable, List, Optional

import pandas as pd
import pyarrow as pa
import pyarrow.parquet as pq
from tqdm.auto import tqdm

DEFAULT_DRUGS_CSV = Path("src/data/main/drugs.csv")
DEFAULT_DRUGBANK_PARQUET = Path("src/data/main/db.parquet")
DEFAULT_OUTPUT_PARQUET = Path("src/data/main/drug_knowledge.parquet")


def _coalesce(series_list: List[pd.Series]) -> pd.Series:
    result = series_list[0].copy()
    for series in series_list[1:]:
        result = result.fillna(series)
    return result


def _load_drugbank_subset(
    parquet_path: Path,
    drugbank_ids: Optional[Iterable[str]] = None,
    batch_size: int = 2000,
) -> pd.DataFrame:
    pf = pq.ParquetFile(parquet_path)
    ids = set(str(x) for x in drugbank_ids) if drugbank_ids is not None else None

    total_rows = pf.metadata.num_rows
    total_batches = (total_rows + batch_size - 1) // batch_size

    frames: List[pd.DataFrame] = []
    for batch in tqdm(
        pf.iter_batches(batch_size=batch_size),
        total=total_batches,
        desc="Reading DrugBank batches",
    ):
        df = batch.to_pandas()

        if ids is not None:
            id_cols = [c for c in ["drugbank_id", "drugbank-id_primary", "drugbank-id"] if c in df.columns]
            if id_cols:
                mask = pd.Series(False, index=df.index)
                for c in id_cols:
                    mask = mask | df[c].astype(str).isin(ids)
                df = df[mask]

        if not df.empty:
            frames.append(df)

    if not frames:
        return pd.DataFrame()

    result = pd.concat(frames, ignore_index=True)
    if "drugbank_id" not in result.columns:
        result["drugbank_id"] = None

    id_sources = [
        col for col in ["drugbank_id", "drugbank-id_primary", "drugbank-id"] if col in result.columns
    ]
    if id_sources:
        result["drugbank_id"] = _coalesce([result[c] for c in id_sources])

    result["drugbank_id"] = result["drugbank_id"].astype(str)
    result = result.drop_duplicates(subset=["drugbank_id"], keep="first")
    return result


def _format_text_row(row: pd.Series, db_cols: List[str]) -> str:
    parts: List[str] = []

    def _add(label: str, value) -> None:
        if value is None:
            return
        text = str(value).strip()
        if not text or text.lower() == "nan":
            return
        parts.append(f"{label}: {text}")

    _add("Brand name", row.get("brand_name"))
    _add("Drug name", row.get("drug_name"))
    _add("Primary ingredient", row.get("primary_ingredient"))
    _add("Therapeutic class", row.get("therapeutic_class"))
    _add("Uses", row.get("uses"))
    _add("Side effects", row.get("side_effects"))
    _add("How it works", row.get("HOW_WORKS"))
    _add("How to use", row.get("HOW_TO_USE"))
    _add("Safety advice pregnancy", row.get("SAFETY_ADVICE_TO_PREGNANCY"))
    _add("Safety advice breastfeeding", row.get("SAFETY_ADVICE_TO_BREAST_FEEDING"))
    _add("Safety advice kidney", row.get("SAFETY_ADVICE_TO_KIDNEY"))
    _add("Safety advice liver", row.get("SAFETY_ADVICE_TO_LIVER"))
    _add("Safety advice driving", row.get("SAFETY_ADVICE_TO_DRIVING"))
    _add("Safety advice alcohol", row.get("SAFETY_ADVICE_TO_ALCOHOL"))

    for col in db_cols:
        if col == "drugbank_id":
            continue
        _add(col, row.get(col))

    return "\n".join(parts)


def build_knowledge(
    drugs_csv: Path,
    drugbank_parquet: Path,
    output_parquet: Path,
    db_batch_size: int,
) -> None:
    print("[build] Loading drugs.csv...")
    drugs = pd.read_csv(drugs_csv, low_memory=False)
    if "drugbank_id" not in drugs.columns:
        raise ValueError("drugs.csv is missing required column: drugbank_id")

    merged = drugs[drugs["drugbank_id"].notna()].copy()
    drugbank_ids = merged["drugbank_id"].astype(str).tolist()

    print(f"[build] Loading DrugBank rows for {len(drugbank_ids)} IDs...")
    drugbank_df = _load_drugbank_subset(drugbank_parquet, drugbank_ids, batch_size=db_batch_size)
    db_cols = [c for c in drugbank_df.columns if c != "drugbank_id"]

    print("[build] Joining DrugBank details in chunks...")
    output_parquet.parent.mkdir(parents=True, exist_ok=True)
    total_rows = len(merged)
    chunk_size = 5000
    total_chunks = (total_rows + chunk_size - 1) // chunk_size

    writer: Optional[pq.ParquetWriter] = None
    for start in tqdm(
        range(0, total_rows, chunk_size),
        total=total_chunks,
        desc="Joining + writing parquet (per chunk)",
    ):
        chunk = merged.iloc[start : start + chunk_size]
        chunk_joined = chunk.merge(
            drugbank_df,
            on="drugbank_id",
            how="left",
            suffixes=("", "_drugbank"),
        )

        table = pa.Table.from_pandas(chunk_joined, preserve_index=False)
        if writer is None:
            writer = pq.ParquetWriter(str(output_parquet), table.schema)
        writer.write_table(table)

    if writer is not None:
        writer.close()

    print("[build] Done.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build merged knowledge files for the chatbot.")
    parser.add_argument("--drugs", default=str(DEFAULT_DRUGS_CSV))
    parser.add_argument("--drugbank", default=str(DEFAULT_DRUGBANK_PARQUET))
    parser.add_argument("--db-batch-size", type=int, default=2000)
    parser.add_argument("--out-parquet", default=str(DEFAULT_OUTPUT_PARQUET))
    args = parser.parse_args()

    build_knowledge(
        Path(args.drugs),
        Path(args.drugbank),
        Path(args.out_parquet),
        args.db_batch_size,
    )


if __name__ == "__main__":
    main()
