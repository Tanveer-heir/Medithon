import json
from pathlib import Path
from typing import Dict, List

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
import torch

DEFAULT_INDEX_DIR = Path("src/data/main/llm_index")
DEFAULT_EMBED_MODEL = "BAAI/bge-small-en-v1.5"
DEFAULT_ST_THREADS = 8


def _load_st_model(model_name: str, threads: int) -> SentenceTransformer:
    device = "cuda" if torch.cuda.is_available() else "cpu"
    if device == "cpu" and threads > 0:
        torch.set_num_threads(threads)
        torch.set_num_interop_threads(threads)
    return SentenceTransformer(model_name, device=device)


def load_index(index_dir: Path = DEFAULT_INDEX_DIR) -> faiss.Index:
    index_path = index_dir / "index.faiss"
    if not index_path.exists():
        raise FileNotFoundError(f"Missing index file: {index_path}")
    return faiss.read_index(str(index_path))


def load_metadata(index_dir: Path = DEFAULT_INDEX_DIR) -> List[Dict[str, object]]:
    meta_path = index_dir / "metadata.jsonl"
    if not meta_path.exists():
        raise FileNotFoundError(f"Missing metadata file: {meta_path}")
    items: List[Dict[str, object]] = []
    with meta_path.open("r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            items.append(json.loads(line))
    return items


def search(
    query: str,
    k: int = 5,
    index_dir: Path = DEFAULT_INDEX_DIR,
    embed_model: str = DEFAULT_EMBED_MODEL,
    st_threads: int = DEFAULT_ST_THREADS,
    combine_best_drug: bool = True,
) -> List[Dict[str, object]]:
    index = load_index(index_dir)
    metadata = load_metadata(index_dir)
    st_model = _load_st_model(embed_model, st_threads)
    embedding = st_model.encode(query, convert_to_numpy=True)
    if embedding is None or len(embedding) == 0:
        return []

    vector = np.array([embedding], dtype="float32")
    distances, indices = index.search(vector, k)

    results: List[Dict[str, object]] = []
    for score, idx in zip(distances[0], indices[0]):
        if idx < 0 or idx >= len(metadata):
            continue
        item = metadata[idx]
        results.append({"score": float(score), **item})

    if not results or not combine_best_drug:
        return results

    best = results[0]
    best_meta = best.get("meta", {})
    best_drug_id = best_meta.get("drug_id")
    if not best_drug_id:
        return results

    chunks: List[Dict[str, object]] = []
    for item in metadata:
        meta = item.get("meta", {})
        if meta.get("drug_id") == best_drug_id:
            chunks.append(item)

    def _chunk_key(entry: Dict[str, object]) -> int:
        meta = entry.get("meta", {})
        return int(meta.get("chunk_index", 0))

    chunks = sorted(chunks, key=_chunk_key)
    combined_text = "\n\n".join(entry.get("text", "") for entry in chunks if entry.get("text"))

    combined = {
        "score": best.get("score"),
        "text": combined_text,
        "meta": {**best_meta, "chunk_count": len(chunks)},
        "chunks": chunks,
    }
    return [combined]


def run_retriever(
    query: str = "What is azithromycin used for?",
    k: int = 3,
    index_dir: Path = DEFAULT_INDEX_DIR,
    embed_model: str = DEFAULT_EMBED_MODEL,
    st_threads: int = DEFAULT_ST_THREADS,
    combine_best_drug: bool = True,
) -> List[Dict[str, object]]:
    return search(
        query,
        k=k,
        index_dir=index_dir,
        embed_model=embed_model,
        st_threads=st_threads,
        combine_best_drug=combine_best_drug,
    )
