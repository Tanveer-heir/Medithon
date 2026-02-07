import argparse
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, List, Optional, Tuple

import faiss
import numpy as np
import pandas as pd
from sentence_transformers import SentenceTransformer
from tqdm.auto import tqdm

try:
    import orjson

    def _json_loads(line: bytes) -> dict:
        return orjson.loads(line)

except ImportError:

    def _json_loads(line: bytes) -> dict:
        return json.loads(line.decode("utf-8"))

DEFAULT_PARQUET = Path("src/data/main/drug_knowledge.parquet")
INDEX_DIR = Path("src/data/main/llm_index")
INDEX_FILE = INDEX_DIR / "index.faiss"
META_FILE = INDEX_DIR / "meta.jsonl"


@dataclass
class RetrievedItem:
    score: float
    record: dict


def _load_parquet(path: Path) -> Tuple[List[str], List[dict]]:
    df = pd.read_parquet(path)
    if "text" not in df.columns:
        raise ValueError("Parquet is missing required column: text")
    texts = df["text"].astype(str).tolist()
    meta = df.to_dict(orient="records")
    return texts, meta


def build_index(
    parquet_path: Path = DEFAULT_PARQUET,
    index_file: Path = INDEX_FILE,
    meta_file: Path = META_FILE,
    model_name: str = "all-MiniLM-L6-v2",
    batch_size: int = 256,
) -> None:
    model = SentenceTransformer(model_name)
    print(f"[index] Using device: {model.device}")
    if str(model.device).startswith("cuda"):
        model = model.half()
        print("[index] Using fp16 for embeddings")

    print(f"[index] Loading parquet from: {parquet_path}")
    texts, meta = _load_parquet(parquet_path)
    if not texts:
        raise ValueError("No records found in JSONL file.")
    print(f"[index] Loaded {len(texts)} records")

    embeddings = []
    total_batches = (len(texts) + batch_size - 1) // batch_size
    for i in tqdm(
        range(0, len(texts), batch_size),
        total=total_batches,
        desc="Encoding batches",
    ):
        batch = texts[i : i + batch_size]
        emb = model.encode(batch, normalize_embeddings=True)
        embeddings.append(emb)
    vectors = np.vstack(embeddings).astype("float32")
    print(f"[index] Built embeddings: {vectors.shape}")

    index = faiss.IndexFlatIP(vectors.shape[1])
    index.add(vectors)
    print(f"[index] Index size: {index.ntotal}")

    index_file.parent.mkdir(parents=True, exist_ok=True)
    print(f"[index] Writing FAISS index: {index_file}")
    faiss.write_index(index, str(index_file))

    print(f"[index] Writing meta: {meta_file}")
    with meta_file.open("w", encoding="utf-8") as f:
        for record in tqdm(meta, desc="Writing meta", total=len(meta)):
            f.write(json.dumps(record, ensure_ascii=True) + "\n")


def _load_index(index_file: Path, meta_file: Path) -> Tuple[faiss.Index, List[dict]]:
    index = faiss.read_index(str(index_file))
    meta: List[dict] = []
    with meta_file.open("r", encoding="utf-8") as f:
        for line in tqdm(f, desc="Reading meta"):
            if not line.strip():
                continue
            meta.append(json.loads(line))
    return index, meta


def retrieve(
    query: str,
    index: faiss.Index,
    meta: List[dict],
    model: SentenceTransformer,
    top_k: int = 5,
) -> List[RetrievedItem]:
    if not query.strip():
        return []
    vec = model.encode([query], normalize_embeddings=True).astype("float32")
    scores, idxs = index.search(vec, top_k)
    results: List[RetrievedItem] = []
    for score, idx in zip(scores[0], idxs[0]):
        if idx < 0 or idx >= len(meta):
            continue
        results.append(RetrievedItem(score=float(score), record=meta[idx]))
    return results


def load_retriever(
    index_file: Path = INDEX_FILE,
    meta_file: Path = META_FILE,
    model_name: str = "all-MiniLM-L6-v2",
) -> Tuple[faiss.Index, List[dict], SentenceTransformer]:
    index, meta = _load_index(index_file, meta_file)
    model = SentenceTransformer(model_name)
    return index, meta, model


def main() -> None:
    parser = argparse.ArgumentParser(description="Build or test the FAISS index.")
    parser.add_argument("--build", action="store_true")
    parser.add_argument("--model", default="all-MiniLM-L6-v2")
    parser.add_argument("--query", default="")
    parser.add_argument("--top-k", type=int, default=5)
    args = parser.parse_args()

    if args.build:
        build_index(model_name=args.model)
        return

    index, meta, model = load_retriever(model_name=args.model)
    results = retrieve(args.query, index, meta, model, top_k=args.top_k)
    for item in results:
        print(item.score, item.record.get("drug_name"), item.record.get("drugbank_id"))


if __name__ == "__main__":
    main()
