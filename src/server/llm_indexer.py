import json
import time
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Tuple

import faiss
import pandas as pd
import numpy as np
import pyarrow.dataset as ds
from tqdm.auto import tqdm

DEFAULT_DRUGS_CSV = Path("src/data/main/drugs.csv")
DEFAULT_DB_PARQUET = Path("src/data/main/db.parquet")
DEFAULT_INDEX_DIR = Path("src/data/main/llm_index")
DEFAULT_EMBED_MODEL = "BAAI/bge-small-en-v1.5"
DEFAULT_DOC_MODE = "full"
DEFAULT_ST_BATCH_SIZE = 64
DEFAULT_ST_THREADS = 8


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
    for batch in tqdm(_iter_batches(ids, batch_size), desc="DrugBank lookup", unit="batch", leave=False):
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
    for batch in tqdm(dataset.to_batches(columns=selected_cols), desc="DrugBank cache", unit="batch", leave=False):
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


def _load_st_model(model_name: str, threads: int):
    from sentence_transformers import SentenceTransformer

    try:
        import torch

        device = "cuda" if torch.cuda.is_available() else "cpu"
        if device == "cpu" and threads > 0:
            torch.set_num_threads(threads)
            torch.set_num_interop_threads(threads)
    except Exception:
        device = "cpu"

    return SentenceTransformer(model_name, device=device), device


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
        # add("Pharmacodynamics", db_row.get("pharmacodynamics"))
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
    chunk_size: int,
    db_batch_size: int,
    use_db_cache: bool,
    skip_db: bool,
    doc_mode: str,
    sample_rate: float,
    chunk_chars: int,
    st_batch_size: int,
    st_threads: int,
    start_chunk: int,
    resume: bool,
) -> None:
    index_dir.mkdir(parents=True, exist_ok=True)
    index_path = index_dir / "index.faiss"
    meta_path = index_dir / "metadata.jsonl"

    print("[index] start")
    print(f"[index] embed_model={embed_model}")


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
    meta_file_mode = "a" if resume else "w"
    meta_file = meta_path.open(meta_file_mode, encoding="utf-8")
    total_source_rows = len(pd.read_csv(drugs_csv, low_memory=False))
    total_chunks = (total_source_rows + chunk_size - 1) // chunk_size
    print(f"[index] total_source_rows={total_source_rows} total_chunks={total_chunks}")

    row_iter = pd.read_csv(drugs_csv, low_memory=False, chunksize=chunk_size)
    st_model, st_device = _load_st_model(embed_model, st_threads)
    print(f"[index] device={st_device}")

    if resume and index_path.exists():
        index = faiss.read_index(str(index_path))
        total_rows = int(index.ntotal)
        print(f"[index] resume index_rows={total_rows}")

    db_cache: Optional[Dict[str, dict]] = None
    if not skip_db and use_db_cache and dataset is not None:
        db_cache = _build_drugbank_cache(dataset, db_columns)

    try:
        for chunk in row_iter:
            chunk_index += 1
            if chunk.empty:
                continue
            if chunk_index < start_chunk:
                continue

            ids = (
                chunk.get("drugbank_id", pd.Series(dtype=str))
                .fillna("")
                .astype(str)
                .tolist()
            )
            ids = [x for x in ids if x]
            ids = list(dict.fromkeys(ids))
            db_map = {}
            if not skip_db and db_cache is None and dataset is not None:
                db_map = _fetch_drugbank_rows(dataset, ids, db_columns, db_batch_size)

            if sample_rate < 1.0:
                chunk = chunk.sample(frac=sample_rate, random_state=42)

            rows = chunk.to_dict(orient="records")
            print(f"[index] chunk={chunk_index}/{total_chunks} docs={len(rows)}")
            prep_start = time.time()
            docs: List[Tuple[str, dict]] = []
            for row in tqdm(rows, desc=f"Chunk {chunk_index}", unit="doc", leave=True):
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
                for doc_chunk_index, chunk_text in enumerate(chunks):
                    meta = {
                        "drug_id": str(row.get("drug_id", "")),
                        "brand_name": row.get("brand_name", ""),
                        "drug_name": row.get("drug_name", ""),
                        "primary_ingredient": row.get("primary_ingredient", ""),
                        "therapeutic_class": row.get("therapeutic_class", ""),
                        "drugbank_id": row.get("drugbank_id", ""),
                        "normalized_name": _basic_normalize(row.get("normalized_name", "")),
                        "chunk_index": doc_chunk_index,
                        "chunk_count": len(chunks),
                    }
                    docs.append((chunk_text, meta))
            prep_s = time.time() - prep_start
            print(f"[index] chunk={chunk_index} prep_s={prep_s:.2f} docs={len(docs)}")

            if docs:
                embed_start = time.time()
                texts = [doc[0] for doc in docs]
                embeddings = st_model.encode(
                    texts,
                    batch_size=st_batch_size,
                    convert_to_numpy=True,
                    show_progress_bar=True,
                )
                embed_s = time.time() - embed_start
                print(f"[index] chunk={chunk_index} embed_s={embed_s:.2f}")

                write_start = time.time()
                for embedding, (text, meta) in zip(embeddings, docs):
                    vector = np.array([embedding], dtype="float32")
                    if index is None:
                        index = faiss.IndexFlatL2(len(embedding))
                    index.add(vector)

                    meta_file.write(
                        json.dumps({"text": text, "meta": meta}, ensure_ascii=True)
                        + "\n"
                    )
                    total_rows += 1
                write_s = time.time() - write_start
                print(f"[index] chunk={chunk_index} write_s={write_s:.2f}")
            
    finally:
        meta_file.close()

    if index is None:
        raise ValueError("No embeddings created. Check input data.")

    faiss.write_index(index, str(index_path))
    print(f"[index] done total_rows={total_rows}")


def run_indexer(
    drugs_csv: Path = DEFAULT_DRUGS_CSV,
    db_parquet: Path = DEFAULT_DB_PARQUET,
    index_dir: Path = DEFAULT_INDEX_DIR,
    embed_model: str = DEFAULT_EMBED_MODEL,
    chunk_size: int = 500,
    db_batch_size: int = 200,
    use_db_cache: bool = True,
    skip_db: bool = False,
    doc_mode: str = DEFAULT_DOC_MODE,
    sample_rate: float = 1.0,
    chunk_chars: int = 5000,
    st_batch_size: int = DEFAULT_ST_BATCH_SIZE,
    st_threads: int = DEFAULT_ST_THREADS,
    start_chunk: int = 1,
    resume: bool = False,
) -> None:
    build_index(
        Path(drugs_csv),
        Path(db_parquet),
        Path(index_dir),
        embed_model,
        chunk_size,
        db_batch_size,
        use_db_cache,
        skip_db,
        doc_mode,
        sample_rate,
        chunk_chars,
        st_batch_size,
        st_threads,
        start_chunk,
        resume,
    )

run_indexer(start_chunk=3, resume=True)