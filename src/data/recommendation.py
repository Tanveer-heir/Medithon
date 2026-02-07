import pandas as pd
from typing import List, Dict, Any, Tuple, Optional

BASE_DIR = "src/data/main"

def _normalize(text: str) -> str:
    return str(text).strip().lower()

def load_structured_data(base_dir: str = BASE_DIR) -> Dict[str, pd.DataFrame]:
    drugs = pd.read_csv(f"{base_dir}/drugs.csv")
    conditions = pd.read_csv(f"{base_dir}/conditions.csv")
    side_effects = pd.read_csv(f"{base_dir}/side_effects.csv")
    condition_drug = pd.read_csv(f"{base_dir}/condition_drug.csv")
    drug_side_effect = pd.read_csv(f"{base_dir}/drug_side_effect.csv")
    return {
        "drugs": drugs,
        "conditions": conditions,
        "side_effects": side_effects,
        "condition_drug": condition_drug,
        "drug_side_effect": drug_side_effect,
    }

def find_condition_id(conditions_df: pd.DataFrame, condition_query: str) -> List[int]:
    q = _normalize(condition_query)
    conditions_df = conditions_df.copy()
    conditions_df["name_norm"] = conditions_df["name"].apply(_normalize)

    exact = conditions_df[conditions_df["name_norm"] == q]
    if not exact.empty:
        return exact["condition_id"].tolist()

    # fallback: substring match
    partial = conditions_df[conditions_df["name_norm"].str.contains(q, na=False)]
    return partial["condition_id"].tolist()

def get_drugs_for_conditions(condition_ids: List[int], condition_drug_df: pd.DataFrame) -> List[int]:
    if not condition_ids:
        return []
    return (condition_drug_df[condition_drug_df["condition_id"].isin(condition_ids)]["drug_id"].drop_duplicates().tolist())

def _side_effect_ids_for_terms(avoid_terms: List[str], side_effects_df: pd.DataFrame) -> List[int]:
    if not avoid_terms:
        return []
    normalized = {_normalize(t) for t in avoid_terms}
    se = side_effects_df.copy()
    se["name_norm"] = se["name"].apply(_normalize)
    return se[se["name_norm"].isin(normalized)]["side_effect_id"].tolist()

def filter_drugs_by_side_effects(candidate_drug_ids: List[int], avoid_terms: List[str], side_effects_df: pd.DataFrame, drug_side_effect_df: pd.DataFrame) -> Tuple[List[int], Dict[int, int]]:
    """
    Returns:
        safe_drug_ids: list of drug_ids with no overlapping side effects
        overlap_counts: map drug_id -> number of overlapping side effects (for scoring)
    """
    if not candidate_drug_ids:
        return [], {}

    avoid_ids = set(_side_effect_ids_for_terms(avoid_terms, side_effects_df))
    if not avoid_ids:
        # nothing to filter on
        return candidate_drug_ids, {int(d): 0 for d in candidate_drug_ids}

    subset = drug_side_effect_df[
        drug_side_effect_df["drug_id"].isin(candidate_drug_ids)
    ]
    overlap_counts: Dict[int, int] = {}
    for drug_id, group in subset.groupby("drug_id"):
        overlap = avoid_ids.intersection(set(group["side_effect_id"].tolist()))
        overlap_counts[int(drug_id)] = len(overlap)

    safe_drug_ids = [d for d in candidate_drug_ids if overlap_counts.get(int(d), 0) == 0]
    for d in candidate_drug_ids:
        overlap_counts.setdefault(int(d), 0)
    return safe_drug_ids, overlap_counts

def score_drugs(drug_ids: List[int], drugs_df: pd.DataFrame, condition_drug_df: pd.DataFrame, overlap_counts: Dict[int, int]) -> pd.DataFrame:
    if not drug_ids:
        return pd.DataFrame(columns=list(drugs_df.columns) + ["score"])

    subset = drugs_df[drugs_df["drug_id"].isin(drug_ids)].copy()

    # how many conditions each drug is linked to
    cond_counts = (condition_drug_df[condition_drug_df["drug_id"].isin(drug_ids)].groupby("drug_id")["condition_id"].nunique().to_dict())

    max_cond = max(cond_counts.values()) if cond_counts else 1
    max_overlap = max(overlap_counts.values()) if overlap_counts else 1

    def _compute_score(drug_id: int) -> float:
        cond_norm = cond_counts.get(int(drug_id), 1) / max_cond
        overlap_norm = overlap_counts.get(int(drug_id), 0) / max_overlap
        score = 0.7 * cond_norm + 0.3 * (1.0 - overlap_norm)
        return round(float(score), 3)

    subset["score"] = subset["drug_id"].apply(_compute_score)
    subset = subset.sort_values("score", ascending=False)
    return subset

def recommend_drugs(condition_query: str, avoid_side_effect_terms: Optional[List[str]] = None, top_k: int = 10, base_dir: str = BASE_DIR) -> pd.DataFrame:
    data = load_structured_data(base_dir)
    drugs_df = data["drugs"]
    conditions_df = data["conditions"]
    side_effects_df = data["side_effects"]
    condition_drug_df = data["condition_drug"]
    drug_side_effect_df = data["drug_side_effect"]

    condition_ids = find_condition_id(conditions_df, condition_query)
    candidate_drug_ids = get_drugs_for_conditions(condition_ids, condition_drug_df)
    safe_drug_ids, overlap_counts = filter_drugs_by_side_effects(
        candidate_drug_ids,
        avoid_side_effect_terms or [],
        side_effects_df,
        drug_side_effect_df,
    )

    ranked = score_drugs(safe_drug_ids, drugs_df, condition_drug_df, overlap_counts)

    if top_k is not None:
        ranked = ranked.head(top_k)

    cols = [
        c
        for c in [
            "drug_id",
            "brand_name",
            "brand_name_normalized",
            "chemical_class",
            "action_class",
            "habit_forming",
            "score",
        ]
        if c in ranked.columns
    ]
    return ranked[cols]

if __name__ == "__main__":
    df = recommend_drugs(
        condition_query="hypertension",
        avoid_side_effect_terms=["nausea", "dizziness"],
        top_k=5,
    )
    print(df)