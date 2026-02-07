import ast
import pandas as pd
from typing import List

ENHANCED_PATH = "src/data/main/indian_pharmaceutical_products_enhanced.csv"

def _parse_list_column(series: pd.Series) -> pd.Series:
    def _parse(val):
        if isinstance(val, list):
            return val
        if isinstance(val, str):
            v = val.strip()
            if v.startswith("[") and v.endswith("]"):
                try:
                    parsed = ast.literal_eval(v)
                    if isinstance(parsed, list):
                        return parsed
                except (SyntaxError, ValueError):
                    pass
            if not v:
                return []
            return [v]
        return []
    return series.apply(_parse)

def load_enhanced(path: str = ENHANCED_PATH) -> pd.DataFrame:
    df = pd.read_csv(path)

    for col in ["uses", "side_effects", "substitutes"]:
        if col in df.columns:
            df[col] = _parse_list_column(df[col])

    # add stable drug_id
    df = df.reset_index(drop=True)
    df.insert(0, "drug_id", df.index.astype(int))

    # normalized brand_name (safe even if missing)
    if "brand_name" in df.columns:
        df["brand_name_normalized"] = (df["brand_name"].astype(str).str.strip().str.lower())

    return df

def build_dimension_and_relation_tables(df: pd.DataFrame):
    # drugs table: keep all columns + drug_id
    df_drugs = df.copy()

    # conditions + condition_drug
    condition_name_to_id: dict[str, int] = {}
    condition_rows: List[dict] = []
    relation_condition_drug_rows: List[dict] = []

    next_condition_id = 0
    for _, row in df.iterrows():
        drug_id = int(row["drug_id"])
        uses: List[str] = row.get("uses", []) or []
        for raw in uses:
            name = str(raw).strip().lower()
            if not name:
                continue
            if name not in condition_name_to_id:
                condition_name_to_id[name] = next_condition_id
                condition_rows.append({"condition_id": next_condition_id, "name": name})
                next_condition_id += 1
            condition_id = condition_name_to_id[name]
            relation_condition_drug_rows.append({"condition_id": condition_id, "drug_id": drug_id})

    df_conditions = pd.DataFrame(condition_rows).sort_values("condition_id")
    df_condition_drug = pd.DataFrame(relation_condition_drug_rows).drop_duplicates()

    # side_effects + drug_side_effect
    se_name_to_id: dict[str, int] = {}
    se_rows: List[dict] = []
    relation_drug_se_rows: List[dict] = []

    next_se_id = 0
    if "side_effects" in df.columns:
        for _, row in df.iterrows():
            drug_id = int(row["drug_id"])
            ses: List[str] = row.get("side_effects", []) or []
            for raw in ses:
                name = str(raw).strip().lower()
                if not name:
                    continue
                if name not in se_name_to_id:
                    se_name_to_id[name] = next_se_id
                    se_rows.append({"side_effect_id": next_se_id, "name": name})
                    next_se_id += 1
                side_effect_id = se_name_to_id[name]
                relation_drug_se_rows.append({"drug_id": drug_id, "side_effect_id": side_effect_id})

    df_side_effects = pd.DataFrame(se_rows).sort_values("side_effect_id")
    df_drug_side_effect = (
        pd.DataFrame(relation_drug_se_rows).drop_duplicates() if relation_drug_se_rows
        else pd.DataFrame(columns=["drug_id", "side_effect_id"])
    )

    return df_drugs, df_conditions, df_side_effects, df_condition_drug, df_drug_side_effect

def materialize_all(enhanced_path: str = ENHANCED_PATH, out_dir: str = "src/data/main") -> None:
    df = load_enhanced(enhanced_path)
    (df_drugs, df_conditions, df_side_effects, df_condition_drug, df_drug_side_effect) = build_dimension_and_relation_tables(df)

    df_drugs.to_csv(f"{out_dir}/drugs.csv", index=False)
    df_conditions.to_csv(f"{out_dir}/conditions.csv", index=False)
    df_side_effects.to_csv(f"{out_dir}/side_effects.csv", index=False)
    df_condition_drug.to_csv(f"{out_dir}/condition_drug.csv", index=False)
    df_drug_side_effect.to_csv(f"{out_dir}/drug_side_effect.csv", index=False)

if __name__ == "__main__":
    # materialize_all()
    df_drugs = pd.read_csv("src/data/main/drugs.csv")
    df_conditions = pd.read_csv("src/data/main/conditions.csv")
    df_side_effects = pd.read_csv("src/data/main/side_effects.csv")
    df_condition_drug = pd.read_csv("src/data/main/condition_drug.csv")
    df_drug_side_effect = pd.read_csv("src/data/main/drug_side_effect.csv")

    print(df_drugs.columns)
    print(df_conditions.columns)
    print(df_side_effects.columns)
    print(df_condition_drug.columns)
    print(df_drug_side_effect.columns)