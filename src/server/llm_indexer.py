import argparse
import json
import time
from pathlib import Path
from typing import Dict, Iterable, List, Optional

import faiss
import pandas as pd
import numpy as np
import pyarrow.dataset as ds
import requests
from tqdm.auto import tqdm

DEFAULT_DRUGS_CSV = Path("src/data/main/drugs.csv")
DEFAULT_DB_PARQUET = Path("src/data/main/db.parquet")
DEFAULT_INDEX_DIR = Path("src/data/main/llm_index")
DEFAULT_EMBED_MODEL = "nomic-embed-text"
DEFAULT_BASE_URL = "http://localhost:11434"
DEFAULT_DOC_MODE = "full"


def _basic_normalize(text: str) -> str:
    return " ".join(str(text).strip().lower().split())


def _coalesce_drugbank_id(record: dict) -> str:
    for col in ["drugbank_id", "drugbank-id_primary", "drugbank-id"]:
        value = record.get(col)
        if value is None:
            continue
        text = str(value).strip()
        if text:
            return text
    return ""


def _iter_batches(values: List[str], batch_size: int) -> Iterable[List[str]]:
    for i in range(0, len(values), batch_size):
        yield values[i : i + batch_size]


def _fetch_drugbank_rows(
    dataset: ds.Dataset,
    ids: List[str],
    columns: List[str],
    batch_size: int,
) -> Dict[str, dict]:
    if not ids:
        return {}

    available = set(dataset.schema.names)
    id_cols = [c for c in ["drugbank_id", "drugbank-id_primary", "drugbank-id"] if c in available]
    if not id_cols:
        return {}

    selected_cols = [c for c in columns if c in available]
    selected_cols = list(dict.fromkeys(id_cols + selected_cols))

    results: Dict[str, dict] = {}
    for batch in tqdm(
        _iter_batches(ids, batch_size),
        desc="DrugBank lookup",
        leave=False,
        unit="batch",
    ):
        expr = None
        for col in id_cols:
            clause = ds.field(col).isin(batch)
            expr = clause if expr is None else (expr | clause)
        table = dataset.to_table(filter=expr, columns=selected_cols)
        if table.num_rows == 0:
            continue
        df = table.to_pandas()
        df["drugbank_id"] = df.apply(_coalesce_drugbank_id, axis=1)
        df = df.drop_duplicates(subset=["drugbank_id"], keep="first")
        for row in df.to_dict(orient="records"):
            db_id = str(row.get("drugbank_id", "")).strip()
            if db_id:
                results[db_id] = row
    return results


def _build_drugbank_cache(dataset: ds.Dataset, columns: List[str]) -> Dict[str, dict]:
    available = set(dataset.schema.names)
    id_cols = [c for c in ["drugbank_id", "drugbank-id_primary", "drugbank-id"] if c in available]
    if not id_cols:
        return {}

    selected_cols = [c for c in columns if c in available]
    selected_cols = list(dict.fromkeys(id_cols + selected_cols))

    cache: Dict[str, dict] = {}
    for batch in tqdm(dataset.to_batches(columns=selected_cols), desc="DrugBank cache", unit="batch"):
        df = batch.to_pandas()
        if df.empty:
            continue
        df["drugbank_id"] = df.apply(_coalesce_drugbank_id, axis=1)
        df = df.drop_duplicates(subset=["drugbank_id"], keep="first")
        for row in df.to_dict(orient="records"):
            db_id = str(row.get("drugbank_id", "")).strip()
            if db_id and db_id not in cache:
                cache[db_id] = row
    return cache


def _embed_text(
    text: str,
    model: str,
    base_url: str,
    session: requests.Session,
) -> List[float]:
    payload = {"model": model, "prompt": text}
    response = session.post(f"{base_url}/api/embeddings", json=payload, timeout=120)
    response.raise_for_status()
    data = response.json()
    return data.get("embedding", [])


def _format_doc_full(row: dict, db_row: Optional[dict]) -> str:
    parts: List[str] = []

    def add(label: str, value: Optional[str]) -> None:
        if value is None:
            return
        text = str(value).strip()
        if not text or text.lower() == "nan":
            return
        parts.append(f"{label}: {text}")

    add("Brand name", row.get("brand_name"))
    add("Drug name", row.get("drug_name"))
    add("Primary ingredient", row.get("primary_ingredient"))
    add("Therapeutic class", row.get("therapeutic_class"))
    add("Uses", row.get("uses"))
    add("Side effects", row.get("side_effects"))
    add("How it works", row.get("HOW_WORKS"))
    add("How to use", row.get("HOW_TO_USE"))
    add("Safety advice pregnancy", row.get("SAFETY_ADVICE_TO_PREGNANCY"))
    add("Safety advice breastfeeding", row.get("SAFETY_ADVICE_TO_BREAST_FEEDING"))
    add("Safety advice kidney", row.get("SAFETY_ADVICE_TO_KIDNEY"))
    add("Safety advice liver", row.get("SAFETY_ADVICE_TO_LIVER"))
    add("Safety advice driving", row.get("SAFETY_ADVICE_TO_DRIVING"))
    add("Safety advice alcohol", row.get("SAFETY_ADVICE_TO_ALCOHOL"))
    add("DrugBank ID", row.get("drugbank_id"))

    if db_row:
        add("DrugBank name", db_row.get("drugbank_name") or db_row.get("name"))
        add("Indication", db_row.get("indication"))
        add("Mechanism of action", db_row.get("mechanism-of-action"))
        add("Pharmacodynamics", db_row.get("pharmacodynamics"))
        add("Toxicity", db_row.get("toxicity"))
        add("Food interaction", db_row.get("food-interaction"))
        add("Drug interaction", db_row.get("drug-interaction_description"))

    return "\n".join(parts)


def _format_doc_minimal(row: dict) -> str:
    parts: List[str] = []

    def add(label: str, value: Optional[str]) -> None:
        if value is None:
            return
        text = str(value).strip()
        if not text or text.lower() == "nan":
            return
        parts.append(f"{label}: {text}")

    add("Brand name", row.get("brand_name"))
    add("Drug name", row.get("drug_name"))
    add("Primary ingredient", row.get("primary_ingredient"))
    add("Therapeutic class", row.get("therapeutic_class"))
    add("Uses", row.get("uses"))
    return "\n".join(parts)


def _split_text(text: str, max_chars: int) -> List[str]:
    if max_chars <= 0 or len(text) <= max_chars:
        return [text]

    chunks: List[str] = []
    current: List[str] = []
    current_len = 0

    for line in text.split("\n"):
        line_len = len(line)
        if line_len > max_chars:
            if current:
                chunks.append("\n".join(current))
                current = []
                current_len = 0
            for i in range(0, line_len, max_chars):
                chunks.append(line[i : i + max_chars])
            continue

        if current_len + line_len + (1 if current else 0) > max_chars:
            chunks.append("\n".join(current))
            current = [line]
            current_len = line_len
        else:
            current.append(line)
            current_len += line_len + (1 if current_len > 0 else 0)

    if current:
        chunks.append("\n".join(current))
    return chunks


def build_index(
    drugs_csv: Path,
    db_parquet: Path,
    index_dir: Path,
    embed_model: str,
    base_url: str,
    max_rows: Optional[int],
    chunk_size: int,
    db_batch_size: int,
    use_db_cache: bool,
    skip_db: bool,
    doc_mode: str,
    sample_rate: float,
    chunk_chars: int,
) -> None:
    index_dir.mkdir(parents=True, exist_ok=True)
    index_path = index_dir / "index.faiss"
    meta_path = index_dir / "metadata.jsonl"

    print("[index] Starting index build")
    print(f"[index] drugs_csv={drugs_csv}")
    print(f"[index] db_parquet={db_parquet}")
    print(f"[index] index_dir={index_dir}")
    print(f"[index] embed_model={embed_model}")
    print(f"[index] base_url={base_url}")
    print(f"[index] max_rows={max_rows} chunk_size={chunk_size} db_batch_size={db_batch_size}")
    print(f"[index] doc_mode={doc_mode} skip_db={skip_db} db_cache={use_db_cache} chunk_chars={chunk_chars}")

    dataset = None if skip_db else ds.dataset(db_parquet, format="parquet")
    db_columns = [
        "drugbank_id",
        "drugbank-id_primary",
        "drugbank-id",
        "drugbank_name",
        "name",
        "indication",
        "mechanism-of-action",
        "pharmacodynamics",
        "toxicity",
        "food-interaction",
        "drug-interaction_description",
    ]

    total_rows = 0
    chunk_index = 0
    index = None
    meta_file = meta_path.open("w", encoding="utf-8")
    row_iter = pd.read_csv(drugs_csv, low_memory=False, chunksize=chunk_size)
    session = requests.Session()
    last_log = time.time()

    db_cache: Optional[Dict[str, dict]] = None
    if not skip_db and use_db_cache and dataset is not None:
        print("[index] Building DrugBank cache...")
        db_cache = _build_drugbank_cache(dataset, db_columns)
        print(f"[index] DrugBank cache size={len(db_cache)}")

    try:
        for chunk in tqdm(row_iter, desc="Reading chunks", unit="chunk"):
            chunk_index += 1
            if chunk.empty:
                continue
            if max_rows is not None and total_rows >= max_rows:
                break
            if max_rows is not None:
                remaining = max_rows - total_rows
                if remaining <= 0:
                    break
                if len(chunk) > remaining:
                    chunk = chunk.iloc[:remaining].copy()

            ids = (
                chunk.get("drugbank_id", pd.Series(dtype=str))
                .fillna("")
                .astype(str)
                .tolist()
            )
            ids = [x for x in ids if x]
            ids = list(dict.fromkeys(ids))
            print(
                f"[index] chunk={chunk_index} rows={len(chunk)} ids={len(ids)} total_indexed={total_rows}"
            )
            db_map = {}
            if not skip_db and db_cache is None and dataset is not None:
                db_start = time.time()
                db_map = _fetch_drugbank_rows(dataset, ids, db_columns, db_batch_size)
                print(
                    f"[index] chunk={chunk_index} drugbank_hits={len(db_map)} db_time_s={time.time() - db_start:.2f}"
                )

            if sample_rate < 1.0:
                chunk = chunk.sample(frac=sample_rate, random_state=42)

            rows = chunk.to_dict(orient="records")
            row_bar = tqdm(rows, desc="Embedding docs", leave=False, unit="doc")
            row_bar.set_postfix(
                chunk_rows=len(rows),
                db_ids=len(ids),
                db_hits=len(db_map),
                total_indexed=total_rows,
            )
            for row in row_bar:
                drugbank_id = str(row.get("drugbank_id", "")).strip()
                db_row = None
                if db_cache is not None:
                    db_row = db_cache.get(drugbank_id)
                else:
                    db_row = db_map.get(drugbank_id)
                if doc_mode == "minimal":
                    text = _format_doc_minimal(row)
                else:
                    text = _format_doc_full(row, db_row)
                if not text:
                    continue

                chunks = _split_text(text, chunk_chars)
                for chunk_index, chunk_text in enumerate(chunks):
                    embedding = _embed_text(chunk_text, embed_model, base_url, session)
                    if not embedding:
                        continue

                    vector = np.array([embedding], dtype="float32")
                    if index is None:
                        index = faiss.IndexFlatL2(len(embedding))
                    index.add(vector)

                    meta = {
                        "drug_id": str(row.get("drug_id", "")),
                        "brand_name": row.get("brand_name", ""),
                        "drug_name": row.get("drug_name", ""),
                        "primary_ingredient": row.get("primary_ingredient", ""),
                        "therapeutic_class": row.get("therapeutic_class", ""),
                        "drugbank_id": row.get("drugbank_id", ""),
                        "normalized_name": _basic_normalize(row.get("normalized_name", "")),
                        "chunk_index": chunk_index,
                        "chunk_count": len(chunks),
                    }
                    meta_file.write(
                        json.dumps({"text": chunk_text, "meta": meta}, ensure_ascii=True)
                        + "\n"
                    )
                    total_rows += 1
            row_bar.close()
    finally:
        meta_file.close()

    if index is None:
        raise ValueError("No embeddings created. Check input data.")

    faiss.write_index(index, str(index_path))
    print(f"[index] Wrote {total_rows} rows to {index_dir}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build FAISS index from drugs.csv + db.parquet")
    parser.add_argument("--drugs", default=str(DEFAULT_DRUGS_CSV))
    parser.add_argument("--db-parquet", default=str(DEFAULT_DB_PARQUET))
    parser.add_argument("--index-dir", default=str(DEFAULT_INDEX_DIR))
    parser.add_argument("--embed-model", default=DEFAULT_EMBED_MODEL)
    parser.add_argument("--base-url", default=DEFAULT_BASE_URL)
    parser.add_argument("--max-rows", type=int, default=5) # 20000
    parser.add_argument("--chunk-size", type=int, default=500)
    parser.add_argument("--db-batch-size", type=int, default=200)
    parser.add_argument("--db-cache", action="store_true", help="Load DrugBank into memory once", default=True)
    parser.add_argument("--skip-drugbank", action="store_true", help="Skip DrugBank lookup entirely")
    parser.add_argument("--doc-mode", choices=["minimal", "full"], default=DEFAULT_DOC_MODE)
    parser.add_argument("--sample-rate", type=float, default=1.0)
    parser.add_argument("--chunk-chars", type=int, default=1200)
    args = parser.parse_args()

    build_index(
        Path(args.drugs),
        Path(args.db_parquet),
        Path(args.index_dir),
        args.embed_model,
        args.base_url,
        args.max_rows,
        args.chunk_size,
        args.db_batch_size,
        args.db_cache,
        args.skip_drugbank,
        args.doc_mode,
        args.sample_rate,
        args.chunk_chars,
    )

if __name__ == "__main__":
    main()
