import csv
import os
from dataclasses import dataclass
from typing import Dict, Iterable, List, Optional, Tuple

BASE_DIR = os.path.join("src", "data", "main")
DRUGS_CSV = os.path.join(BASE_DIR, "drugs.csv")
INTERACTIONS_CSV = os.path.join(BASE_DIR, "drug-drug-interaction.csv")

_DRUG_CACHE: Dict[str, Dict[str, "DrugRecord"]] = {}
_INTERACTION_CACHE: Dict[str, Dict[Tuple[str, str], "InteractionRecord"]] = {}


@dataclass(frozen=True)
class DrugRecord:
    drug_id: str
    name: str
    therapeutic_class: str
    active_ingredients: str
    safety_advice: Dict[str, str]
    source_file: str
    source_line: int


@dataclass(frozen=True)
class InteractionRecord:
    drug_a: str
    drug_b: str
    level: str
    description: str
    source_file: str
    source_line: int


@dataclass(frozen=True)
class SafetyFinding:
    kind: str
    conclusion: str
    message: str
    evidence: Dict[str, str]


@dataclass(frozen=True)
class SafetyResult:
    clinical_conclusion: str
    reasoning: List[SafetyFinding]
    data_trace: Dict[str, List[str]]


def _basic_normalize(text: str) -> str:
    return " ".join(str(text).strip().lower().split())


def _classify_guidance(text: str) -> str:
    # Deterministic keyword rules for safety advice classification.
    t = _basic_normalize(text)
    if any(k in t for k in ["contraindicated", "do not use", "avoid", "not recommended"]):
        return "avoid"
    if any(k in t for k in ["caution", "consult", "monitor", "seek medical advice", "use with care"]):
        return "caution"
    if any(k in t for k in ["safe", "no known", "no effect", "ok", "okay"]):
        return "ok"
    return "unknown"


def _add_key(drugs: Dict[str, DrugRecord], key: str, record: DrugRecord) -> None:
    normalized = _basic_normalize(key)
    if normalized:
        drugs[normalized] = record


def _load_drugs(csv_path: str = DRUGS_CSV) -> Dict[str, DrugRecord]:
    drugs: Dict[str, DrugRecord] = {}
    with open(csv_path, "r", encoding="utf-8", errors="ignore", newline="") as f:
        reader = csv.DictReader(f)
        for line_no, row in enumerate(reader, start=2):
            name = row.get("brand_name") or row.get("drug_name") or ""
            safety_advice = {
                "pregnancy": row.get("SAFETY_ADVICE_TO_PREGNANCY", "") or "",
                "breastfeeding": row.get("SAFETY_ADVICE_TO_BREAST_FEEDING", "") or "",
                "renal": row.get("SAFETY_ADVICE_TO_KIDNEY", "") or "",
                "hepatic": row.get("SAFETY_ADVICE_TO_LIVER", "") or "",
                "driving": row.get("SAFETY_ADVICE_TO_DRIVING", "") or "",
                "alcohol": row.get("SAFETY_ADVICE_TO_ALCOHOL", "") or "",
            }
            record = DrugRecord(
                drug_id=str(row.get("drug_id", "")),
                name=name,
                therapeutic_class=str(row.get("therapeutic_class", "") or ""),
                active_ingredients=str(row.get("active_ingredients", "") or ""),
                safety_advice=safety_advice,
                source_file=csv_path,
                source_line=line_no,
            )
            if not name:
                continue

            _add_key(drugs, name, record)
            _add_key(drugs, row.get("brand_name_normalized", "") or "", record)
            _add_key(drugs, row.get("generic_name", "") or "", record)
            _add_key(drugs, row.get("primary_ingredient", "") or "", record)

            ingredients = str(row.get("active_ingredients", "") or "")
            for token in ingredients.split(","):
                _add_key(drugs, token, record)
    return drugs


def get_drug_index(csv_path: str = DRUGS_CSV) -> Dict[str, DrugRecord]:
    cached = _DRUG_CACHE.get(csv_path)
    if cached is not None:
        return cached
    loaded = _load_drugs(csv_path)
    _DRUG_CACHE[csv_path] = loaded
    return loaded


def _load_interactions(csv_path: str = INTERACTIONS_CSV) -> Dict[Tuple[str, str], InteractionRecord]:
    interactions: Dict[Tuple[str, str], InteractionRecord] = {}
    with open(csv_path, "r", encoding="utf-8", errors="ignore", newline="") as f:
        reader = csv.DictReader(f)
        for line_no, row in enumerate(reader, start=2):
            a = _basic_normalize(row.get("Drug_A", ""))
            b = _basic_normalize(row.get("Drug_B", ""))
            if not a or not b:
                continue
            record = InteractionRecord(
                drug_a=row.get("Drug_A", ""),
                drug_b=row.get("Drug_B", ""),
                level=str(row.get("Level", "")),
                description=str(row.get("Interaction Description", "") or ""),
                source_file=csv_path,
                source_line=line_no,
            )
            interactions[(a, b)] = record
            interactions[(b, a)] = record
    return interactions


def get_interaction_index(csv_path: str = INTERACTIONS_CSV) -> Dict[Tuple[str, str], InteractionRecord]:
    cached = _INTERACTION_CACHE.get(csv_path)
    if cached is not None:
        return cached
    loaded = _load_interactions(csv_path)
    _INTERACTION_CACHE[csv_path] = loaded
    return loaded


def evaluate_safety(
    target_drug: str,
    current_meds: Iterable[str],
    patient_flags: Optional[Dict[str, bool]] = None,
    drugs_csv: str = DRUGS_CSV,
    interactions_csv: str = INTERACTIONS_CSV,
    drugs_index: Optional[Dict[str, DrugRecord]] = None,
    interactions_index: Optional[Dict[Tuple[str, str], InteractionRecord]] = None,
) -> SafetyResult:
    patient_flags = patient_flags or {}
    drugs = drugs_index or get_drug_index(drugs_csv)
    interactions = interactions_index or get_interaction_index(interactions_csv)

    findings: List[SafetyFinding] = []
    matched_rules: List[str] = []

    target_key = _basic_normalize(target_drug)
    target = drugs.get(target_key)
    if not target:
        return SafetyResult(
            clinical_conclusion="unknown",
            reasoning=[
                SafetyFinding(
                    kind="data_coverage",
                    conclusion="unknown",
                    message="Drug not found in drugs.csv.",
                    evidence={"file": drugs_csv},
                )
            ],
            data_trace={"matched_rules": []},
        )

    # Interaction alerts
    for med in current_meds:
        med_key = _basic_normalize(med)
        interaction = interactions.get((target_key, med_key))
        if not interaction:
            continue
        severity = _basic_normalize(interaction.level) or "unknown"
        conclusion = "caution"
        if severity in {"contraindicated", "major"}:
            conclusion = "avoid"
        findings.append(
            SafetyFinding(
                kind="interaction",
                conclusion=conclusion,
                message=interaction.description or f"Interaction with {med} ({interaction.level}).",
                evidence={
                    "file": interaction.source_file,
                    "line": str(interaction.source_line),
                },
            )
        )
        matched_rules.append(f"interaction:{interaction.source_line}")

    # Special population flags
    for flag, is_present in patient_flags.items():
        if not is_present:
            continue
        guidance = target.safety_advice.get(flag, "")
        if not guidance:
            continue
        classification = _classify_guidance(guidance)
        findings.append(
            SafetyFinding(
                kind=f"special_population:{flag}",
                conclusion="avoid" if classification == "avoid" else "caution",
                message=guidance,
                evidence={
                    "file": target.source_file,
                    "line": str(target.source_line),
                    "column": f"SAFETY_ADVICE_TO_{flag.upper()}",
                },
            )
        )
        matched_rules.append(f"special_population:{flag}")

    # Duplicate therapy (same therapeutic class)
    if target.therapeutic_class:
        for med in current_meds:
            med_key = _basic_normalize(med)
            med_record = drugs.get(med_key)
            if not med_record or not med_record.therapeutic_class:
                continue
            if _basic_normalize(med_record.therapeutic_class) == _basic_normalize(target.therapeutic_class):
                findings.append(
                    SafetyFinding(
                        kind="duplicate_therapy",
                        conclusion="caution",
                        message="Same therapeutic class as a current medication.",
                        evidence={
                            "file": target.source_file,
                            "line": str(target.source_line),
                            "column": "therapeutic_class",
                        },
                    )
                )
                matched_rules.append("duplicate_therapy")
                break

    if any(f.conclusion == "avoid" for f in findings):
        clinical_conclusion = "avoid"
    elif findings:
        clinical_conclusion = "caution"
    else:
        clinical_conclusion = "safe"

    return SafetyResult(
        clinical_conclusion=clinical_conclusion,
        reasoning=findings,
        data_trace={"matched_rules": matched_rules},
    )


def _example() -> None:
    result = evaluate_safety(
        target_drug="Dolutegravir",
        current_meds=["Calcium carbonate", "Metformin"],
        patient_flags={"pregnancy": True, "renal": True},
    )
    print("Clinical conclusion:", result.clinical_conclusion)
    for finding in result.reasoning:
        print(f"- {finding.kind}: {finding.conclusion} | {finding.message}")
        print(f"  evidence: {finding.evidence}")


if __name__ == "__main__":
    _example()
