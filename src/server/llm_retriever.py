import argparse
import json
from pathlib import Path
from typing import Dict, List

import faiss
import numpy as np
import requests

DEFAULT_INDEX_DIR = Path("src/data/main/llm_index")
DEFAULT_EMBED_MODEL = "nomic-embed-text"
DEFAULT_BASE_URL = "http://localhost:11434"


def _embed_query(text: str, model: str, base_url: str) -> List[float]:
    payload = {"model": model, "prompt": text}
    response = requests.post(f"{base_url}/api/embeddings", json=payload, timeout=120)
    response.raise_for_status()
    data = response.json()
    return data.get("embedding", [])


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
    base_url: str = DEFAULT_BASE_URL,
) -> List[Dict[str, object]]:
    index = load_index(index_dir)
    metadata = load_metadata(index_dir)
    embedding = _embed_query(query, embed_model, base_url)
    if not embedding:
        return []

    vector = np.array([embedding], dtype="float32")
    distances, indices = index.search(vector, k)

    results: List[Dict[str, object]] = []
    for score, idx in zip(distances[0], indices[0]):
        if idx < 0 or idx >= len(metadata):
            continue
        item = metadata[idx]
        results.append({"score": float(score), **item})
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Search FAISS index with embeddings")
    parser.add_argument("--query", default="What is azithromycin used for?")
    parser.add_argument("--k", type=int, default=3)
    parser.add_argument("--index-dir", default=str(DEFAULT_INDEX_DIR))
    parser.add_argument("--embed-model", default=DEFAULT_EMBED_MODEL)
    parser.add_argument("--base-url", default=DEFAULT_BASE_URL)
    args = parser.parse_args()

    hits = search(
        args.query,
        k=args.k,
        index_dir=Path(args.index_dir),
        embed_model=args.embed_model,
        base_url=args.base_url,
    )
    for hit in hits:
        meta = hit.get("meta", {})
        print(f"score={hit['score']:.4f} | {meta.get('brand_name')} | {meta.get('drug_name')}")
