import argparse
from pathlib import Path
from typing import Optional

import pandas as pd

DEFAULT_DRUGS_CSV = Path("src/data/main/drugs.csv")
DEFAULT_OUTPUT_CSV = Path("src/data/main/drugs_20k.csv")


def trim_drugs_csv(
    drugs_csv: Path,
    output_csv: Path,
    max_rows: int,
    chunk_size: int,
) -> int:
    output_csv.parent.mkdir(parents=True, exist_ok=True)
    total_rows = 0
    for chunk in pd.read_csv(drugs_csv, low_memory=False, chunksize=chunk_size):
        if total_rows >= max_rows:
            break
        remaining = max_rows - total_rows
        if len(chunk) > remaining:
            chunk = chunk.iloc[:remaining].copy()
        write_header = total_rows == 0
        chunk.to_csv(output_csv, index=False, mode="w" if write_header else "a", header=write_header)
        total_rows += len(chunk)
    return total_rows


def main() -> None:
    parser = argparse.ArgumentParser(description="Trim drugs.csv to a target row count.")
    parser.add_argument("--drugs", default=str(DEFAULT_DRUGS_CSV))
    parser.add_argument("--out", default=str(DEFAULT_OUTPUT_CSV))
    parser.add_argument("--max-rows", type=int, default=20000)
    parser.add_argument("--chunk-size", type=int, default=5000)
    args = parser.parse_args()

    total = trim_drugs_csv(
        Path(args.drugs),
        Path(args.out),
        args.max_rows,
        args.chunk_size,
    )
    print(f"[trim] Wrote {total} rows to {args.out}")


if __name__ == "__main__":
    main()
