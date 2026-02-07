"""Extract DrugBank fields for drugs.csv rows using keywords.txt paths."""

from __future__ import annotations

import csv
import os
import re
import xml.etree.ElementTree as ET
from dataclasses import dataclass

NS = "{http://www.drugbank.ca}"

DEFAULT_XML_PATH = os.path.join("src", "data", "other", "idkmanjustleavemealone.xml")
DEFAULT_KEYWORDS_PATH = os.path.join("src", "data", "other", "keywords.txt")
DEFAULT_DRUGS_CSV = os.path.join("src", "data", "main", "drugs.csv")
DEFAULT_OUTPUT_CSV = os.path.join("src", "data", "main", "drugs_more.csv")


@dataclass(frozen=True)
class KeywordSpec:
	raw_path: str
	segments: list[str]
	attr_name: str | None
	column_name: str


def _strip_ns(tag: str) -> str:
	return tag.split("}", 1)[-1] if "}" in tag else tag


def _normalize_name(value: str) -> str:
	if not value:
		return ""
	value = value.lower()
	value = re.sub(r"\([^)]*\)", " ", value)
	value = re.sub(r"[^a-z0-9]+", " ", value)
	return " ".join(value.split())


def _get_text(elem: ET.Element | None) -> str:
	if elem is None or elem.text is None:
		return ""
	return elem.text.strip()


def _collect_texts(parent: ET.Element, path: str) -> list[str]:
	values: list[str] = []
	for child in parent.iterfind(path):
		text = _get_text(child)
		if text:
			values.append(text)
	return values


def _unique_join(values: list[str]) -> str:
	seen: set[str] = set()
	unique_values: list[str] = []
	for value in values:
		key = value.lower()
		if key in seen:
			continue
		seen.add(key)
		unique_values.append(value)
	return " | ".join(unique_values)


def _parse_keyword_path(path: str) -> KeywordSpec | None:
	raw = path.strip()
	if not raw or raw.startswith("#"):
		return None
	parts = [p for p in raw.split("/") if p]
	if len(parts) >= 2 and parts[0] == "drugbank" and parts[1] == "drug":
		parts = parts[2:]
	attr_name = None
	if parts and parts[-1].startswith("@"):
		attr_name = parts[-1][1:]
		parts = parts[:-1]
	column_name = raw.lstrip("/").replace("/", "__").replace("@", "attr__")
	return KeywordSpec(raw_path=raw, segments=parts, attr_name=attr_name, column_name=column_name)


def _load_keywords(path: str) -> list[KeywordSpec]:
	specs: list[KeywordSpec] = []
	with open(path, "r", encoding="utf-8") as handle:
		for line in handle:
			spec = _parse_keyword_path(line)
			if spec is not None:
				specs.append(spec)
	return specs


def _extract_values(drug_elem: ET.Element, spec: KeywordSpec) -> list[str]:
	if not spec.segments:
		elems = [drug_elem]
	else:
		path = "/".join(f"{NS}{segment}" for segment in spec.segments)
		elems = drug_elem.findall(path)
	values: list[str] = []
	for elem in elems:
		if spec.attr_name is not None:
			value = elem.attrib.get(spec.attr_name, "").strip()
		else:
			value = _get_text(elem)
		if value:
			values.append(value)
	return values


def _collect_drug_names(drug_elem: ET.Element) -> list[str]:
	names: list[str] = []
	names.append(_get_text(drug_elem.find(f"{NS}name")))
	names.extend(_collect_texts(drug_elem, f"{NS}synonyms/{NS}synonym"))
	names.extend(_collect_texts(drug_elem, f"{NS}brands/{NS}brand/{NS}name"))
	names.extend(
		_collect_texts(
			drug_elem, f"{NS}international-brands/{NS}international-brand/{NS}name"
		)
	)
	names.extend(_collect_texts(drug_elem, f"{NS}products/{NS}product/{NS}name"))
	return [name for name in names if name]


def _load_drugs_rows(drugs_csv: str) -> tuple[list[dict[str, str]], set[str]]:
	rows: list[dict[str, str]] = []
	names: set[str] = set()
	with open(drugs_csv, "r", encoding="utf-8", newline="") as handle:
		reader = csv.DictReader(handle)
		for row in reader:
			rows.append(row)
			for key in ("brand_name", "primary_ingredient"):
				value = row.get(key, "")
				normalized = _normalize_name(value)
				if normalized:
					names.add(normalized)
	return rows, names


def _build_match_map(
	xml_path: str,
	target_names: set[str],
	keyword_specs: list[KeywordSpec],
) -> dict[str, dict[str, str]]:
	match_map: dict[str, dict[str, str]] = {}
	context = ET.iterparse(xml_path, events=("end",))
	for _, elem in context:
		if _strip_ns(elem.tag) != "drug":
			continue
		name_variants = _collect_drug_names(elem)
		normalized = {_normalize_name(name) for name in name_variants if name}
		matched = [name for name in normalized if name in target_names]
		if not matched:
			elem.clear()
			continue
		extracted: dict[str, str] = {}
		for spec in keyword_specs:
			values = _extract_values(elem, spec)
			extracted[spec.column_name] = _unique_join(values)
		for name in matched:
			match_map.setdefault(name, extracted)
		elem.clear()
	return match_map


def write_drugs_more(
	xml_path: str = DEFAULT_XML_PATH,
	keywords_path: str = DEFAULT_KEYWORDS_PATH,
	drugs_csv: str = DEFAULT_DRUGS_CSV,
	output_csv: str = DEFAULT_OUTPUT_CSV,
) -> None:
	keyword_specs = _load_keywords(keywords_path)
	rows, target_names = _load_drugs_rows(drugs_csv)
	match_map = _build_match_map(xml_path, target_names, keyword_specs)

	with open(drugs_csv, "r", encoding="utf-8", newline="") as handle:
		reader = csv.DictReader(handle)
		base_fields = reader.fieldnames or []

	out_fields = base_fields + [spec.column_name for spec in keyword_specs]
	with open(output_csv, "w", encoding="utf-8", newline="") as handle:
		writer = csv.DictWriter(handle, fieldnames=out_fields)
		writer.writeheader()
		for row in rows:
			matched_data: dict[str, str] | None = None
			for key in ("brand_name", "primary_ingredient"):
				normalized = _normalize_name(row.get(key, ""))
				if normalized in match_map:
					matched_data = match_map[normalized]
					break
			for spec in keyword_specs:
				row[spec.column_name] = matched_data.get(spec.column_name, "") if matched_data else ""
			writer.writerow(row)


if __name__ == "__main__":
	write_drugs_more()
