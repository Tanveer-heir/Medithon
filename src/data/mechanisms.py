from __future__ import annotations

import csv
import os
import time
import xml.etree.ElementTree as ET
from collections import defaultdict
from typing import DefaultDict, Dict, Iterable, List, Set, Tuple

import pandas as pd

DEFAULT_XML_PATH = os.path.join("src", "data", "other", "idkmanjustleavemealone.xml")
DEFAULT_KEYWORDS_PATH = os.path.join("src", "data", "other", "keywords.txt")
DEFAULT_DRUGS_CSV = os.path.join("src", "data", "main", "drugs.csv")
DEFAULT_OUTPUT_CSV = os.path.join("src", "data", "main", "drugs_drugbank.csv")

DB_NS = "http://www.drugbank.ca"
NS = {"db": DB_NS}


# -----------------------------
# helpers
# -----------------------------
def _normalize(text: str) -> str:
    if text is None:
        return ""
    return " ".join(str(text).strip().lower().split())


def _strip_ns(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def _print_progress(line: str) -> None:
    # single-line console progress
    print("\r" + line[:180].ljust(180), end="", flush=True)


def _load_keywords(keywords_path: str) -> List[str]:
    keywords: List[str] = []
    with open(keywords_path, "r", encoding="utf-8", errors="ignore") as f:
        for raw in f:
            raw = raw.strip()
            if not raw or raw.startswith("#"):
                continue
            raw = raw.replace("/drdrugbank/", "/drugbank/")  # fix typo if present
            keywords.append(raw)
    return keywords


def _collect_xml_paths(xml_path: str) -> Set[str]:
    """
    Collect all element paths + attribute paths.
    Add BOTH styles for attributes:
      - /a/b@attr
      - /a/b/@attr
    """
    paths: Set[str] = set()
    stack: List[str] = []

    for event, elem in ET.iterparse(xml_path, events=("start", "end")):
        if event == "start":
            stack.append(_strip_ns(elem.tag))
            path = "/" + "/".join(stack)
            paths.add(path)

            for attr_key in elem.attrib.keys():
                paths.add(f"{path}@{attr_key}")
                paths.add(f"{path}/@{attr_key}")

        elif event == "end":
            stack.pop()
            elem.clear()

    return paths


def validate_keyword_paths(xml_path: str, keywords_path: str) -> Tuple[List[str], List[str]]:
    available = _collect_xml_paths(xml_path)
    keywords = _load_keywords(keywords_path)
    valid = [k for k in keywords if k in available]
    invalid = [k for k in keywords if k not in available]
    return valid, invalid


def _flatten_element(el: ET.Element, base_path: str) -> Iterable[Tuple[str, str]]:
    """
    Yield (path, value) for all text + attributes.
    For attributes, yield BOTH forms:
      /a/b@attr and /a/b/@attr
    """
    tag = _strip_ns(el.tag)
    path = f"{base_path}/{tag}" if base_path else tag

    text = (el.text or "").strip()
    if text:
        yield "/" + path, text

    for attr_key, attr_val in el.attrib.items():
        if attr_val:
            yield f"/{path}@{attr_key}", str(attr_val)
            yield f"/{path}/@{attr_key}", str(attr_val)

    for child in list(el):
        yield from _flatten_element(child, path)


def _xml_text_list(parent: ET.Element, xpath: str) -> List[str]:
    out: List[str] = []
    for node in parent.findall(xpath, NS):
        if node is not None and node.text:
            t = node.text.strip()
            if t:
                out.append(t)
    return out


def _get_primary_drugbank_id(drug_el: ET.Element) -> str:
    id_el = drug_el.find("./db:drugbank-id[@primary='true']", NS)
    if id_el is not None and id_el.text:
        return id_el.text.strip()
    id2 = drug_el.find("./db:drugbank-id", NS)
    if id2 is not None and id2.text:
        return id2.text.strip()
    return ""


def _get_drugbank_match_keys(drug_el: ET.Element) -> Set[str]:
    """
    Build normalized keys from XML drug element for matching using:
      - drugbank-id text
      - name
      - synonyms/synonym
      - products/product/name
      - international-brands/international-brand/name
    """
    keys: Set[str] = set()

    for t in _xml_text_list(drug_el, "./db:drugbank-id"):
        keys.add(_normalize(t))

    name_el = drug_el.find("./db:name", NS)
    if name_el is not None and name_el.text:
        keys.add(_normalize(name_el.text))

    for t in _xml_text_list(drug_el, "./db:synonyms/db:synonym"):
        keys.add(_normalize(t))

    for t in _xml_text_list(drug_el, "./db:products/db:product/db:name"):
        keys.add(_normalize(t))

    for t in _xml_text_list(drug_el, "./db:international-brands/db:international-brand/db:name"):
        keys.add(_normalize(t))

    keys.discard("")
    return keys


def _build_row_match_index(df: pd.DataFrame) -> Dict[str, List[Tuple[int, str]]]:
    """
    Map normalized key -> list of (row_index, source_field) that produced that key.
    Keys are built from:
      - brand_name
      - primary_ingredient
    """
    idx: DefaultDict[str, List[Tuple[int, str]]] = defaultdict(list)

    for i, row in df.iterrows():
        brand = _normalize(row.get("brand_name", ""))
        prim_ing = _normalize(row.get("primary_ingredient", ""))

        if brand:
            idx[brand].append((i, "brand_name"))
        if prim_ing:
            idx[prim_ing].append((i, "primary_ingredient"))

    return dict(idx)


def _append_pipe(existing: str, new: str) -> str:
    if not existing:
        return new
    if not new:
        return existing
    return f"{existing} | {new}"


# -----------------------------
# main extraction (memory-safe)
# -----------------------------
def extract_keywords_for_drugs(
    drugs_csv: str = DEFAULT_DRUGS_CSV,
    xml_path: str = DEFAULT_XML_PATH,
    keywords_path: str = DEFAULT_KEYWORDS_PATH,
    output_csv: str = DEFAULT_OUTPUT_CSV,
) -> None:
    df = pd.read_csv(drugs_csv, dtype=str, keep_default_na=False)
    if df.empty:
        raise ValueError("drugs.csv is empty")

    valid_paths, invalid_paths = validate_keyword_paths(xml_path, keywords_path)
    if invalid_paths:
        print("\nInvalid keyword paths (not found in XML):")
        for p in invalid_paths[:200]:
            print(f"- {p}")
        if len(invalid_paths) > 200:
            print(f"... +{len(invalid_paths)-200} more\n")

    selected_paths = set(valid_paths)
    if not selected_paths:
        raise ValueError("No valid paths found from keywords.txt after validation.")

    # Build index from CSV (brand_name + primary_ingredient)
    key_to_rows = _build_row_match_index(df)

    total_rows = len(df)
    matched_rows: Set[int] = set()

    # Sparse updates only (no giant preallocated matrix)
    # row_idx -> { keyword_path: value, meta: value }
    row_updates: DefaultDict[int, Dict[str, str]] = defaultdict(dict)

    processed_drugs = 0
    matched_drugs = 0

    # Timed progress ticker
    start = time.time()
    last_print = 0.0

    def tick(force: bool = False) -> None:
        nonlocal last_print
        now = time.time()
        if force or (now - last_print) >= 0.5:
            last_print = now
            elapsed = now - start
            _print_progress(
                f"Parsing XML… processed_drugs={processed_drugs:,} | matched_xml_drugs={matched_drugs:,} "
                f"| matched_rows={len(matched_rows):,}/{total_rows:,} | elapsed={elapsed:,.1f}s"
            )

    tick(force=True)

    # Stream parse
    for _, elem in ET.iterparse(xml_path, events=("end",)):
        if _strip_ns(elem.tag) != "drug":
            continue

        processed_drugs += 1
        if processed_drugs % 25 == 0:
            tick()

        keys = _get_drugbank_match_keys(elem)
        if not keys:
            elem.clear()
            continue

        hit_rows: Set[int] = set()
        hit_sources: DefaultDict[int, Set[str]] = defaultdict(set)

        for k in keys:
            if k in key_to_rows:
                for ridx, src in key_to_rows[k]:
                    hit_rows.add(ridx)
                    hit_sources[ridx].add(src)

        if not hit_rows:
            elem.clear()
            continue

        matched_drugs += 1

        primary_name = ""
        name_el = elem.find("./db:name", NS)
        if name_el is not None and name_el.text:
            primary_name = name_el.text.strip()

        drugbank_id = _get_primary_drugbank_id(elem)

        # Extract only selected keyword paths for this XML drug
        extracted: Dict[str, str] = {}
        for path, value in _flatten_element(elem, "drugbank"):
            if path in selected_paths:
                extracted[path] = _append_pipe(extracted.get(path, ""), value)

        if "/drugbank/drug" in selected_paths and "/drugbank/drug" not in extracted:
            extracted["/drugbank/drug"] = "present"

        # Write extracted values into each hit row (sparse)
        for ridx in hit_rows:
            matched_rows.add(ridx)

            upd = row_updates[ridx]
            upd["db_match_drugbank_id"] = drugbank_id
            upd["db_match_primary_name"] = primary_name
            upd["db_match_matched_on"] = ",".join(sorted(hit_sources[ridx]))

            for p, v in extracted.items():
                upd[p] = _append_pipe(upd.get(p, ""), v)

        elem.clear()

    tick(force=True)
    print("\nXML parsing complete. Writing output CSV…", flush=True)

    # Output CSV streaming (constant memory)
    meta_cols = ["db_match_drugbank_id", "db_match_primary_name", "db_match_matched_on"]
    header = list(df.columns) + meta_cols + valid_paths

    with open(output_csv, "w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(header)

        t0 = time.time()
        last2 = 0.0

        for i in range(total_rows):
            base = df.iloc[i]
            upd = row_updates.get(i, {})

            row_out = []
            for col in df.columns:
                row_out.append(base.get(col, ""))

            for col in meta_cols:
                row_out.append(upd.get(col, ""))

            for p in valid_paths:
                row_out.append(upd.get(p, ""))

            writer.writerow(row_out)

            # progress while writing
            now = time.time()
            if (now - last2) >= 0.5:
                last2 = now
                _print_progress(
                    f"Writing CSV… {i+1:,}/{total_rows:,} rows ({((i+1)/total_rows)*100:,.2f}%) | "
                    f"elapsed={now-t0:,.1f}s"
                )

    print("\nDone.")
    print(
        f"Processed XML drugs: {processed_drugs:,} | Matched XML drugs: {matched_drugs:,} | "
        f"Matched CSV rows: {len(matched_rows):,}/{total_rows:,}"
    )
    print(f"Output written to: {output_csv}")


if __name__ == "__main__":
    extract_keywords_for_drugs()