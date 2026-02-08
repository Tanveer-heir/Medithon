import os
import sys
from typing import Any, Dict, Iterable, List, Optional, Tuple

import pandas as pd

BASE_DIR = "src/data/main"

sys.path.append(os.path.abspath("."))
from src.server.safety_engine_csv import evaluate_safety, get_drug_index, get_interaction_index


def _normalize(text: str) -> str:
    return " ".join(str(text).strip().lower().split())


def load_structured_data(base_dir: str = BASE_DIR) -> Dict[str, pd.DataFrame]:
    return {
        "drugs": pd.read_csv(f"{base_dir}/drugs.csv"),
        "conditions": pd.read_csv(f"{base_dir}/conditions.csv"),
        "side_effects": pd.read_csv(f"{base_dir}/side_effects.csv"),
        "condition_drug": pd.read_csv(f"{base_dir}/condition_drug.csv"),
        "drug_side_effect": pd.read_csv(f"{base_dir}/drug_side_effect.csv"),
    }


def _parse_range(value: Optional[str]) -> Optional[Tuple[float, float]]:
    if value is None:
        return None
    text = str(value).strip()
    if not text:
        return None
    if "-" in text:
        left, right = text.split("-", 1)
        try:
            return float(left.strip()), float(right.strip())
        except ValueError:
            return None
    try:
        val = float(text)
        return val, val
    except ValueError:
        return None


def _apply_constraints(drugs_df: pd.DataFrame, constraints: Dict[str, Any]) -> pd.DataFrame:
    filtered = drugs_df.copy()
    for col, rule in constraints.items():
        if col not in filtered.columns:
            continue
        if rule is None:
            continue

        series = filtered[col]
        if isinstance(rule, dict):
            min_val = rule.get("min")
            max_val = rule.get("max")
            if min_val is not None:
                filtered = filtered[pd.to_numeric(series, errors="coerce") >= float(min_val)]
            if max_val is not None:
                filtered = filtered[pd.to_numeric(series, errors="coerce") <= float(max_val)]
            continue

        if isinstance(rule, (list, tuple, set)):
            normalized = {_normalize(x) for x in rule}
            series_norm = series.astype(str).str.lower().str.strip()
            filtered = filtered[series_norm.isin(normalized)]
            continue

        if isinstance(rule, str):
            norm_rule = _normalize(rule)
            filtered = filtered[series.astype(str).str.lower().str.contains(norm_rule, na=False)]
            continue

        filtered = filtered[series == rule]

    return filtered


def _get_condition_ids(conditions_df: pd.DataFrame, condition_query: str) -> List[int]:
    q = _normalize(condition_query)
    conditions_df = conditions_df.copy()
    conditions_df["name_norm"] = conditions_df["name"].apply(_normalize)
    exact = conditions_df[conditions_df["name_norm"] == q]
    if not exact.empty:
        return exact["condition_id"].tolist()
    partial = conditions_df[conditions_df["name_norm"].str.contains(q, na=False)]
    return partial["condition_id"].tolist()


def _condition_candidates(condition_ids: List[int], condition_drug_df: pd.DataFrame) -> List[int]:
    if not condition_ids:
        return []
    return (
        condition_drug_df[condition_drug_df["condition_id"].isin(condition_ids)]["drug_id"]
        .drop_duplicates()
        .tolist()
    )


def _side_effect_ids_for_terms(avoid_terms: List[str], side_effects_df: pd.DataFrame) -> List[int]:
    if not avoid_terms:
        return []
    normalized = {_normalize(t) for t in avoid_terms}
    se = side_effects_df.copy()
    se["name_norm"] = se["name"].apply(_normalize)
    return se[se["name_norm"].isin(normalized)]["side_effect_id"].tolist()


def _score_candidates(
    candidates: pd.DataFrame,
    condition_drug_df: pd.DataFrame,
    overlap_counts: Dict[int, int],
) -> pd.DataFrame:
    if candidates.empty:
        candidates["score"] = []
        return candidates

    drug_ids = candidates["drug_id"].tolist()
    cond_counts = (
        condition_drug_df[condition_drug_df["drug_id"].isin(drug_ids)]
        .groupby("drug_id")["condition_id"]
        .nunique()
        .to_dict()
    )
    max_cond = max(cond_counts.values()) if cond_counts else 1
    max_overlap = max(overlap_counts.values()) if overlap_counts else 1

    def _compute_score(drug_id: int) -> float:
        cond_norm = cond_counts.get(int(drug_id), 0) / max_cond
        try:
            overlap_norm = overlap_counts.get(int(drug_id), 0) / max_overlap
        except ZeroDivisionError:
            overlap_norm = 0.0
        return round(0.7 * cond_norm + 0.3 * (1.0 - overlap_norm), 3)

    candidates["score"] = candidates["drug_id"].apply(_compute_score)
    return candidates.sort_values("score", ascending=False)


def recommend_drugs_exhaustive(
    condition_queries: Optional[List[str]] = None,
    current_meds: Optional[Iterable[str]] = None,
    patient_flags: Optional[Dict[str, bool]] = None,
    avoid_side_effect_terms: Optional[List[str]] = None,
    constraints: Optional[Dict[str, Any]] = None,
    max_price_inr: Optional[float] = None,
    top_k: int = 5,
    base_dir: str = BASE_DIR,
    safety_filter: str = "exclude_avoid",
) -> pd.DataFrame:
    """
    safety_filter: one of exclude_avoid, exclude_non_safe, include_all
    """
    current_meds = list(current_meds or [])
    patient_flags = patient_flags or {}
    avoid_side_effect_terms = avoid_side_effect_terms or []
    constraints = constraints or {}

    data = load_structured_data(base_dir)
    drugs_df = data["drugs"]
    conditions_df = data["conditions"]
    side_effects_df = data["side_effects"]
    condition_drug_df = data["condition_drug"]
    drug_side_effect_df = data["drug_side_effect"]

    if max_price_inr is not None:
        constraints.setdefault("price_inr", {"max": max_price_inr})

    filtered = _apply_constraints(drugs_df, constraints)

    if condition_queries:
        all_condition_ids = set()
        for query in condition_queries:
            if query.strip():
                ids = _get_condition_ids(conditions_df, query.strip())
                all_condition_ids.update(ids)
        condition_ids = list(all_condition_ids)
        condition_drug_ids = set(_condition_candidates(condition_ids, condition_drug_df))
        if condition_drug_ids:
            filtered = filtered[filtered["drug_id"].isin(condition_drug_ids)]

    overlap_counts: Dict[int, int] = {int(d): 0 for d in filtered["drug_id"].tolist()}
    if avoid_side_effect_terms:
        avoid_ids = set(_side_effect_ids_for_terms(avoid_side_effect_terms, side_effects_df))
        if avoid_ids:
            subset = drug_side_effect_df[drug_side_effect_df["drug_id"].isin(filtered["drug_id"].tolist())]
            for drug_id, group in subset.groupby("drug_id"):
                overlap = avoid_ids.intersection(set(group["side_effect_id"].tolist()))
                overlap_counts[int(drug_id)] = len(overlap)
            filtered = filtered[[overlap_counts.get(int(d), 0) == 0 for d in filtered["drug_id"].tolist()]]

    drugs_index = get_drug_index(os.path.join(base_dir, "drugs.csv"))
    interactions_index = get_interaction_index(os.path.join(base_dir, "drug-drug-interaction.csv"))

    safety_rows = []
    for _, row in filtered.iterrows():
        target_name = row.get("brand_name") or row.get("drug_name") or row.get("primary_ingredient") or ""
        if not target_name:
            continue
        safety = evaluate_safety(
            target_drug=str(target_name),
            current_meds=current_meds,
            patient_flags=patient_flags,
            drugs_csv=os.path.join(base_dir, "drugs.csv"),
            interactions_csv=os.path.join(base_dir, "drug-drug-interaction.csv"),
            drugs_index=drugs_index,
            interactions_index=interactions_index,
        )
        notes = ""
        if safety.clinical_conclusion == "caution":
            notes = "; ".join([f"{f.kind}: {f.message}" for f in safety.reasoning])
        safety_rows.append((int(row["drug_id"]), safety.clinical_conclusion, notes))

    safety_map = {drug_id: conclusion for drug_id, conclusion, _ in safety_rows}
    notes_map = {drug_id: notes for drug_id, _, notes in safety_rows}
    filtered["safety"] = filtered["drug_id"].apply(lambda d: safety_map.get(int(d), "unknown"))
    filtered["safety_notes"] = filtered["drug_id"].apply(lambda d: notes_map.get(int(d), ""))

    if safety_filter == "exclude_avoid":
        filtered = filtered[filtered["safety"] != "avoid"]
    elif safety_filter == "exclude_non_safe":
        filtered = filtered[filtered["safety"] == "safe"]

    ranked = _score_candidates(filtered, condition_drug_df, overlap_counts)
    ranked = ranked.head(top_k)

    return ranked


if __name__ == "__main__":
    # df = recommend_drugs_exhaustive(
    #     condition_queries=["hypertension"],
    #     current_meds=["Metformin"],
    #     patient_flags={"pregnancy": True},
    #     avoid_side_effect_terms=["nausea"],
    #     constraints={"habit_forming": "no"},
    #     max_price_inr=500,
    #     top_k=5,
    # )
    df = recommend_drugs_exhaustive(
        condition_queries=["hypertension"],
    )
    print(df.head(5))

"""
drug_id                                                                        57723
brand_name                                                                Dox Tablet
drug_name                                                                        dox
drugbank_id                                                                  DB01142
manufacturer                                             Skymax Laboratories Pvt Ltd
price_inr                                                                       17.5
dosage_form                                                                   tablet
pack_size                                                                       10.0
pack_unit                                                                      strip
num_active_ingredients                                                             1
primary_ingredient                                                       Doxycycline
primary_strength                                                                 NaN
active_ingredients                 [{'name': 'Doxycycline', 'strength': None, 'fu...
therapeutic_class                                                              other
packaging_raw                                                    strip of 10 tablets
manufacturer_raw                                         Skymax Laboratories Pvt Ltd
chemical_class                                                         Tetracyclines
habit_forming                                                                     No
action_class                                                           Tetracyclines
substitutes                        ['Doxygee Tablet', 'SK Dox Tablet', 'Doxy 24 T...
side_effects                                      ['Vomiting', 'Nausea', 'Diarrhea']
uses                               ['Treatment of Bacterial infections', 'Treatme...
medicine_desc                                                                    NaN
side_effects_desc_if_any                                                         NaN
brand_name_normalized                                                     dox tablet
HOW_TO_USE                         Take this medicine in the dose and duration as...
HOW_WORKS                          Dox Tablet is an antibiotic. It stops bacteria...
QUICK_TIPS                         Your doctor has prescribed Dox Tablet to cure ...
SAFETY_ADVICE_TO_ALCOHOL           It is unsafe to consume alcohol with Dox Table...
SAFETY_ADVICE_TO_PREGNANCY         Dox Tablet is unsafe to use during pregnancy a...
SAFETY_ADVICE_TO_BREAST_FEEDING    Dox Tablet is probably safe to use during brea...
SAFETY_ADVICE_TO_DRIVING           Dox Tablet may decrease alertness, affect your...
SAFETY_ADVICE_TO_KIDNEY            Dox Tablet is safe to use in patients with kid...
SAFETY_ADVICE_TO_LIVER             Dox Tablet is safe to use in patients with liv...
normalized_name                                                           dox tablet
safety                                                                          safe
safety_notes
score                                                                          0.767
"""