"""Extract DrugBank name views into a TSV file."""

from __future__ import annotations

import os
import xml.etree.ElementTree as ET

DEFAULT_XML_PATH = os.path.join("src", "data", "other", "idkmanjustleavemealone.xml")
DEFAULT_OUTPUT_TSV = os.path.join("src", "data", "other", "drugbank_name_view.tsv")
NS = "{http://www.drugbank.ca}"


def _strip_ns(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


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
    return "|".join(unique_values)


def extract_drug_names(xml_path: str = DEFAULT_XML_PATH, output_tsv: str = DEFAULT_OUTPUT_TSV) -> int:
    count = 0
    with open(output_tsv, "w", encoding="utf-8", newline="") as out:
        out.write(
            "drugbank_id\tprimary_name\tsynonyms\tbrands\tinternational_brands\tproducts\n"
        )
        context = ET.iterparse(xml_path, events=("end",))
        for _, elem in context:
            if _strip_ns(elem.tag) != "drug":
                continue
            drug_id = _get_text(elem.find(f"{NS}drugbank-id[@primary='true']"))
            primary_name = _get_text(elem.find(f"{NS}name"))
            synonyms = _collect_texts(elem, f"{NS}synonyms/{NS}synonym")
            brands = _collect_texts(elem, f"{NS}brands/{NS}brand/{NS}name")
            intl_brands = _collect_texts(
                elem, f"{NS}international-brands/{NS}international-brand/{NS}name"
            )
            products = _collect_texts(elem, f"{NS}products/{NS}product/{NS}name")

            out.write(
                "\t".join(
                    [
                        drug_id,
                        primary_name,
                        _unique_join(synonyms),
                        _unique_join(brands),
                        _unique_join(intl_brands),
                        _unique_join(products),
                    ]
                )
                + "\n"
            )
            count += 1
            elem.clear()
    return count


if __name__ == "__main__":
    total = extract_drug_names()
    print(f"Wrote {total} rows to {DEFAULT_OUTPUT_TSV}")
