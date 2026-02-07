from __future__ import annotations

from pathlib import Path
import json
import duckdb


def csv_to_duckdb(
    csv_path: str,
    db_path: str | None = None,
    table_name: str | None = None,
    id_column: str = "drug_id",
    create_index: bool = True,
) -> Path:
    csv_path = Path(csv_path)
    if db_path is None:
        db_path = csv_path.with_suffix(".duckdb")
    else:
        db_path = Path(db_path)

    if table_name is None:
        table_name = csv_path.stem

    con = duckdb.connect(str(db_path))
    con.execute(
        f"CREATE OR REPLACE TABLE {table_name} AS "
        f"SELECT * FROM read_csv_auto('{csv_path.as_posix()}', sample_size=-1)"
    )
    if create_index:
        con.execute(f"CREATE INDEX IF NOT EXISTS {table_name}_{id_column}_idx ON {table_name}({id_column})")
    con.close()
    return db_path


def duckdb_to_parquet(
    db_path: str,
    table_name: str,
    parquet_path: str | None = None,
) -> Path:
    db_path = Path(db_path)
    if parquet_path is None:
        parquet_path = db_path.with_suffix(".parquet")
    else:
        parquet_path = Path(parquet_path)

    con = duckdb.connect(str(db_path))
    con.execute(
        "COPY (SELECT * FROM {table}) TO '{path}' (FORMAT 'parquet', COMPRESSION 'zstd')".format(
            table=table_name, path=parquet_path.as_posix()
        )
    )
    con.close()
    return parquet_path


def get_drug_by_id(
    db_path: str,
    table_name: str,
    drug_id: int | str,
) -> dict | None:
    con = duckdb.connect(str(db_path))
    cursor = con.execute(
        f"SELECT * FROM {table_name} WHERE drug_id = ? LIMIT 1",
        [drug_id],
    )
    row = cursor.fetchone()
    if row is None:
        con.close()
        return None

    columns = [desc[0] for desc in cursor.description]
    con.close()
    return dict(zip(columns, row))


def get_drug_by_id_json(
    db_path: str,
    table_name: str,
    drug_id: int | str,
) -> str:
    record = get_drug_by_id(db_path, table_name, drug_id)
    return json.dumps(record, default=str) if record is not None else "null"


if __name__ == "__main__":
    csv_to_duckdb("src/data/main/drugs_more.csv", id_column="drug_id")