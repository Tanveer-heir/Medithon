import re
from typing import Any, Dict, List, Optional, Tuple

import pandas as pd
from drug_access_intelligence.addons.india import load_india_features
from drug_access_intelligence.config import DATA_PATH, ENABLE_INDIA_ADDON
from drug_access_intelligence.core.loader import load_csv
from drug_access_intelligence.core.schema import (
    BRAND_NAME_KEY,
    BRAND_NAME_NORMALIZED_KEY,
    CORE_KEY,
    DRUG_NAME_KEY,
    NORMALIZED_NAME_KEY,
)


class DrugAccessService:
    """
    Standalone admin intelligence service.
    Contract: DrugBank ID
    """

    def __init__(self):
        self.india_df = None
        self.drugs_df = None
        self.name_index: Dict[str, List[str]] = {}
        self.id_to_name: Dict[str, str] = {}
        self.india_ids = set()

        self._load_drug_catalog()

        if ENABLE_INDIA_ADDON:
            self.india_df = load_india_features()
            self.india_ids = set(self.india_df[CORE_KEY].dropna().tolist())

    def _load_drug_catalog(self) -> None:
        self.drugs_df = load_csv(DATA_PATH / "drugs.csv", required_key=CORE_KEY)
        self.name_index = self._build_name_index(self.drugs_df)
        self.id_to_name = self._build_id_name_index(self.drugs_df)

    def _build_name_index(self, df: pd.DataFrame) -> Dict[str, List[str]]:
        index: Dict[str, set] = {}
        candidate_keys = [NORMALIZED_NAME_KEY, DRUG_NAME_KEY, BRAND_NAME_KEY, BRAND_NAME_NORMALIZED_KEY]

        for _, row in df.iterrows():
            drugbank_id = row.get(CORE_KEY)
            if not isinstance(drugbank_id, str) or not drugbank_id.strip():
                continue

            candidates = []
            for key in candidate_keys:
                if key not in df.columns:
                    continue
                value = row.get(key)
                if isinstance(value, str) and value.strip():
                    candidates.append(self._normalize_name(value))

            for candidate in candidates:
                if not candidate:
                    continue
                index.setdefault(candidate, set()).add(drugbank_id)

        return {key: sorted(values) for key, values in index.items()}

    def _build_id_name_index(self, df: pd.DataFrame) -> Dict[str, str]:
        mapping: Dict[str, str] = {}
        for _, row in df.iterrows():
            drugbank_id = row.get(CORE_KEY)
            drug_name = row.get(DRUG_NAME_KEY)
            if (
                isinstance(drugbank_id, str)
                and drugbank_id.strip()
                and isinstance(drug_name, str)
                and drug_name.strip()
            ):
                mapping.setdefault(drugbank_id, drug_name.strip())
        return mapping


    def _normalize_name(self, name: str) -> str:
        cleaned = re.sub(r"[^a-z0-9]+", " ", name.lower())
        return re.sub(r"\s+", " ", cleaned).strip()

    def _bool_value(self, value: Any) -> Optional[bool]:
        if isinstance(value, bool):
            return value
        if value is None or (isinstance(value, float) and pd.isna(value)):
            return None
        text = str(value).strip().lower()
        if text in {"true", "yes", "y", "1"}:
            return True
        if text in {"false", "no", "n", "0"}:
            return False
        return None

    def _text_value(self, value: Any, fallback: str = "Unclear") -> str:
        if value is None or (isinstance(value, float) and pd.isna(value)):
            return fallback
        text = str(value).strip()
        return text if text else fallback


    def _price_rank(self, price_band: str) -> Optional[int]:
        if not price_band:
            return None
        lookup = {
            "low": 1,
            "medium": 2,
            "high": 3,
            "very_high": 4,
            "very high": 4,
        }
        return lookup.get(price_band.strip().lower())

    def _market_ready(self, market_status: str) -> bool:
        if not market_status:
            return False
        normalized = market_status.strip().lower()
        return normalized == "marketed"

    def _build_admin_insights(self, drugbank_id: str, input_name: Optional[str]) -> Dict[str, Any]:
        row = self.india_df[self.india_df[CORE_KEY] == drugbank_id]
        if row.empty:
            return {}

        record = row.iloc[0]

        market_status = self._text_value(record.get("india_market_status"))
        approval_body = self._text_value(record.get("india_approval_body"))
        price_band = self._text_value(record.get("india_price_band"))
        nppa_controlled = self._bool_value(record.get("nppa_controlled"))
        jan_aushadhi_available = self._bool_value(record.get("jan_aushadhi_available"))
        pmjay_eligible = self._bool_value(record.get("pmjay_eligible"))
        cghs_covered = self._bool_value(record.get("cghs_covered"))
        state_scheme_possible = self._bool_value(record.get("state_scheme_possible"))
        drug_schedule = self._text_value(record.get("india_drug_schedule"))
        restriction_level = self._text_value(
            record.get("india_prescription_restriction_level")
        )
        admin_complexity = self._text_value(record.get("india_admin_complexity"))
        admin_reasoning = self._text_value(record.get("india_admin_reasoning"), fallback="")
        access_challenges = self._text_value(
            record.get("india_access_challenges_summary"), fallback=""
        )

        price_rank = self._price_rank(price_band)
        market_ready = self._market_ready(market_status)
        scheme_eligible = any(
            value is True for value in (pmjay_eligible, cghs_covered, state_scheme_possible)
        )

        reimbursement_blockers: List[str] = []
        if not market_ready:
            reimbursement_blockers.append("Not marketed in India")
        if not scheme_eligible:
            reimbursement_blockers.append("No major government scheme eligibility indicated")
        if price_rank and price_rank >= 3 and not (nppa_controlled or jan_aushadhi_available):
            reimbursement_blockers.append("High price band without price control")

        reimbursement_ready = (
            market_ready
            and scheme_eligible
            and not (price_rank and price_rank >= 4 and not (nppa_controlled or jan_aushadhi_available))
        )

        if reimbursement_ready:
            reimbursement_summary = (
                "Reimbursement pathways appear viable based on scheme eligibility and market presence."
            )
        else:
            blockers_text = "; ".join(reimbursement_blockers) if reimbursement_blockers else "Eligibility is unclear."
            reimbursement_summary = f"Reimbursement readiness is constrained: {blockers_text}."

        friction_score = 0
        complexity_lower = admin_complexity.lower()
        restriction_lower = restriction_level.lower()
        schedule_lower = drug_schedule.lower()

        if complexity_lower in {"high", "very_high", "very high"}:
            friction_score += 2
        elif complexity_lower == "medium":
            friction_score += 1

        if restriction_lower in {"high", "very_high", "very high"}:
            friction_score += 2
        elif restriction_lower == "medium":
            friction_score += 1

        if schedule_lower in {"x"}:
            friction_score += 2
        elif schedule_lower in {"h", "h1"}:
            friction_score += 1

        if friction_score >= 4:
            admin_friction_level = "High"
        elif friction_score >= 2:
            admin_friction_level = "Medium"
        else:
            admin_friction_level = "Low"

        admin_friction_reason = (
            f"Administrative complexity is {admin_complexity}, with prescription restrictions rated "
            f"{restriction_level} and drug schedule {drug_schedule}."
        )

        if restriction_lower in {"high", "very_high", "very high"} or schedule_lower in {"x"}:
            who_can_prescribe = "Specialists in licensed tertiary centers"
        elif restriction_lower == "medium" or schedule_lower in {"h", "h1"}:
            who_can_prescribe = "Specialists or hospital-based prescribers"
        elif restriction_lower == "low" or schedule_lower == "otc":
            who_can_prescribe = "General physicians"
        else:
            who_can_prescribe = "Licensed prescribers (details unclear)"

        special_authorization_required = restriction_lower in {"high", "very_high", "very high"} or schedule_lower in {
            "h1",
            "x",
        }
        compliance_risk_note = (
            f"Prescription control level is {restriction_level} under schedule {drug_schedule}, "
            "so documentation and audit readiness should be maintained."
        )

        applicable_schemes = []
        if jan_aushadhi_available:
            applicable_schemes.append("Jan Aushadhi")
        if pmjay_eligible:
            applicable_schemes.append("PM-JAY")
        if cghs_covered:
            applicable_schemes.append("CGHS")
        if state_scheme_possible:
            applicable_schemes.append("State schemes")

        if market_ready and len(applicable_schemes) >= 2 and (not price_rank or price_rank <= 2):
            public_access_feasibility = "High"
        elif market_ready and applicable_schemes:
            public_access_feasibility = "Medium"
        else:
            public_access_feasibility = "Low"

        if price_rank is None:
            affordability_level = "Unclear"
        elif price_rank >= 3 and not (nppa_controlled or jan_aushadhi_available):
            affordability_level = "Low"
        elif price_rank >= 3 and (nppa_controlled or jan_aushadhi_available):
            affordability_level = "Medium"
        else:
            affordability_level = "High"

        if nppa_controlled is True:
            price_control_status = "Price controlled (NPPA)"
        elif nppa_controlled is False:
            price_control_status = "Not price controlled"
        else:
            price_control_status = "Unclear"

        if jan_aushadhi_available is True:
            jan_text = "Yes"
        elif jan_aushadhi_available is False:
            jan_text = "No"
        else:
            jan_text = "Unclear"

        affordability_summary = (
            f"Price band is {price_band}. {price_control_status}. "
            f"Jan Aushadhi availability is {jan_text}."
        )

        if market_ready:
            market_presence = "Marketed in India"
        elif market_status.lower() == "unclear":
            market_presence = "Market status unclear"
        else:
            market_presence = "Not marketed in India"

        if price_rank is None:
            pricing_insight = "Price positioning is unclear."
        elif price_rank >= 3:
            pricing_insight = "Access likely constrained by high pricing."
        else:
            pricing_insight = "Pricing appears manageable for public access."

        access_overview = {
            "market_presence": market_presence,
            "approval_body": approval_body,
            "price_positioning": f"{price_band} price band",
            "key_insight": pricing_insight,
        }

        scheme_summary = (
            "Eligible for public schemes: " + ", ".join(applicable_schemes)
            if applicable_schemes
            else "No public scheme eligibility is explicitly indicated."
        )

        summary_lines = [
            f"{self.id_to_name.get(drugbank_id, input_name or 'This drug')} is {market_status.lower()} in India under {approval_body} oversight.",
            f"Reimbursement readiness is {'strong' if reimbursement_ready else 'limited'}, driven by scheme coverage and price positioning.",
        ]
        if admin_reasoning:
            summary_lines.append(admin_reasoning)
        if access_challenges:
            summary_lines.append(access_challenges)

        admin_summary_text = (
            " ".join(summary_lines[:2])
            + "\n\n"
            + " ".join(summary_lines[2:])
            if len(summary_lines) > 2
            else " ".join(summary_lines)
        )

        return {
            "input_name": input_name,
            "drug_name": self.id_to_name.get(drugbank_id, input_name),
            "drugbank_id": drugbank_id,
            "administrative_access_overview": access_overview,
            "reimbursement_readiness": {
                "reimbursement_ready": "Yes" if reimbursement_ready else "No",
                "reimbursement_blockers": reimbursement_blockers,
                "reimbursement_summary": reimbursement_summary,
            },
            "government_scheme_eligibility": {
                "applicable_schemes": applicable_schemes,
                "public_access_feasibility": public_access_feasibility,
                "scheme_summary": scheme_summary,
            },
            "regulatory_restrictions": {
                "who_can_prescribe": who_can_prescribe,
                "special_authorization_required": "Yes" if special_authorization_required else "No",
                "compliance_risk_note": compliance_risk_note,
            },
            "administrative_burden": {
                "admin_friction_level": admin_friction_level,
                "admin_friction_reason": admin_friction_reason,
            },
            "price_affordability": {
                "affordability_level": affordability_level,
                "price_control_status": price_control_status,
                "affordability_summary": affordability_summary,
            },
            "executive_summary": {
                "admin_summary_text": admin_summary_text,
            },
        }

    def build_admin_insights_bulk(self, drug_names: List[str]) -> List[Dict[str, Any]]:
        results: List[Dict[str, Any]] = []
        missing: List[str] = []
        ambiguous: Dict[str, str] = {}

        for name in drug_names:
            try:
                drugbank_id = self.resolve_drugbank_id(name)
            except ValueError as exc:
                ambiguous[name] = str(exc)
                continue

            if not drugbank_id:
                missing.append(name)
                continue

            insights = self._build_admin_insights(drugbank_id, name)
            if insights:
                results.append(insights)

        if missing or ambiguous:
            messages = []
            if missing:
                messages.append(f"No DrugBank IDs found for: {', '.join(missing)}")
            if ambiguous:
                messages.extend(ambiguous.values())
            raise ValueError("; ".join(messages))

        return results

    def resolve_drugbank_id(self, drug_name: str) -> Optional[str]:
        normalized = self._normalize_name(drug_name)
        if not normalized:
            return None

        matches = self.name_index.get(normalized)
        if not matches:
            return None

        if len(matches) > 1:
            raise ValueError(
                f"Multiple DrugBank IDs found for drug name '{drug_name}': {', '.join(matches[:5])}"
            )

        return matches[0]

    def resolve_drugbank_ids(
        self, drug_names: List[str]
    ) -> Tuple[List[str], List[str], Dict[str, str]]:
        resolved: List[str] = []
        missing: List[str] = []
        ambiguous: Dict[str, str] = {}

        for name in drug_names:
            try:
                drugbank_id = self.resolve_drugbank_id(name)
            except ValueError as exc:
                ambiguous[name] = str(exc)
                continue

            if not drugbank_id:
                missing.append(name)
                continue

            resolved.append(drugbank_id)

        return resolved, missing, ambiguous

    def _resolve_identifier(self, identifier: str) -> Optional[str]:
        if not identifier:
            return None

        if identifier in self.india_ids:
            return identifier

        return self.resolve_drugbank_id(identifier)

    def enrich(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Enrich any dataset that has drugbank_id
        """

        if CORE_KEY not in df.columns:
            if DRUG_NAME_KEY not in df.columns:
                raise ValueError("Input dataframe must contain drugbank_id or drug_name")

            resolved, missing, ambiguous = self.resolve_drugbank_ids(
                df[DRUG_NAME_KEY].astype(str).tolist()
            )

            if missing or ambiguous:
                messages = []
                if missing:
                    messages.append(f"No DrugBank IDs found for: {', '.join(missing)}")
                if ambiguous:
                    messages.extend(ambiguous.values())
                raise ValueError("; ".join(messages))

            df = df.copy()
            df[CORE_KEY] = resolved

        if self.india_df is None:
            return df

        enriched = df.merge(
            self.india_df,
            on=CORE_KEY,
            how="left"
        )

        return enriched

    def get_drug(self, identifier: str) -> dict:
        """
        Fetch India admin intelligence for one drug by DrugBank ID or name.
        """
        if self.india_df is None:
            return {}

        drugbank_id = self._resolve_identifier(identifier)
        if not drugbank_id:
            return {}

        return self._build_admin_insights(drugbank_id, identifier)

