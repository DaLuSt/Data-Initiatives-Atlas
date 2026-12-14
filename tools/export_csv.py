#!/usr/bin/env python3
"""The Atlas as two CSV files, for spreadsheets and for each data release (roadmap #1102).

    site/atlas-entities.csv       one row per entity
    site/atlas-relationships.csv  one row per typed relationship, with its evidence

Written by tools/build_graph.py from the full payload. UTF-8 with a byte-order mark (so Excel reads the
accents), and a cell that starts with = + - @ is prefixed with an apostrophe, as the List view's CSV does.
"""
from __future__ import annotations

import csv
from pathlib import Path

ENTITY_COLUMNS = ["id", "name", "name_en", "type", "level", "country", "region", "status", "start_date",
                  "end_date", "confidence", "coverage", "verification", "last_verified", "celex", "eli", "iso3166",
                  "source_file", "licence"]
REL_COLUMNS = ["source", "target", "type", "provenance", "confidence", "valid_from", "valid_until", "evidence", "licence"]
LICENCE = "CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)"


def _safe(v) -> str:
    s = "" if v is None else str(v)
    return "'" + s if s[:1] in ("=", "+", "-", "@", "\t", "\r") else s


def write(graph: dict, details_full: dict, site: Path) -> list[Path]:
    dn, de = details_full["nodes"], details_full["edges"]
    ent = site / "atlas-entities.csv"
    with open(ent, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(ENTITY_COLUMNS)
        for n in sorted(graph["nodes"], key=lambda x: x["id"]):
            d = dn.get(n["id"], {})
            w.writerow([_safe(x) for x in (
                n["id"], n.get("label"), n.get("name_en"), n.get("type"), n.get("level"), n.get("country"),
                n.get("region"), n.get("status"), d.get("start_date"), d.get("end_date"), d.get("confidence"),
                d.get("coverage"), d.get("verification"), d.get("last_verified"),
                *((d.get("identifiers") or {}).get(k) for k in ("celex", "eli", "iso3166")), n.get("path"), LICENCE)])
    rel = site / "atlas-relationships.csv"
    with open(rel, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(REL_COLUMNS)
        for e in sorted((x for x in graph["edges"] if x.get("class") == "relationship"),
                        key=lambda x: (x["source"], x["target"], x.get("type", ""))):
            d = de.get(f'{e["source"]}|{e["target"]}|{e.get("type", "")}', {})
            w.writerow([_safe(x) for x in (
                e["source"], e["target"], e.get("type"), e.get("provenance"), e.get("confidence"),
                d.get("valid_from"), d.get("valid_until"), d.get("evidence"), LICENCE)])
    return [ent, rel]
