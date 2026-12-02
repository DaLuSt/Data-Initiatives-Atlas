#!/usr/bin/env python3
"""Write metadata/m49-regions.json from the UN Statistics Division's M49 table.

The M49 "Standard country or area codes for statistical use" overview page carries the whole
table (region, sub-region, intermediate region, ISO codes) as an HTML table. This tool reads the
English table and writes, for every country or area with an ISO-alpha2 code, its M49 region and
sub-region. The site uses the regions to group the Country filter and the Compare view's columns
(roadmap #508, decided 2026-12-02); nothing in the entity files changes.

    python tools/m49_regions.py                    # fetch the page and rewrite the file
    python tools/m49_regions.py --html saved.html  # read a saved copy instead
    python tools/m49_regions.py --check            # exit 1 if the file would change (no network
                                                   # with --html; used by nothing in CI)

The output is generated: regenerate it, do not edit it by hand.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT = REPO_ROOT / "metadata" / "m49-regions.json"
URL = "https://unstats.un.org/unsd/methodology/m49/overview/"
# The five M49 regions in the order the site shows them.
REGION_ORDER = ["Africa", "Americas", "Asia", "Europe", "Oceania"]

COLUMNS = {
    "Region Name": "region",
    "Sub-region Name": "subregion",
    "Intermediate Region Name": "intermediate_region",
    "Country or Area": "name",
    "M49 Code": "m49",
    "ISO-alpha2 Code": "iso2",
}


def _cells(row: str) -> list[str]:
    return [html.unescape(re.sub(r"<[^>]+>", "", c)).strip()
            for c in re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", row, re.S)]


def parse(page: str) -> list[dict]:
    """The English table's rows that carry an ISO-alpha2 code, sorted by that code."""
    m = re.search(r'<table[^>]*id\s*=\s*"downloadTableEN".*?</table>', page, re.S)
    if not m:
        raise ValueError("no English M49 table (id downloadTableEN) on the page")
    rows = [_cells(r) for r in re.findall(r"<tr[^>]*>(.*?)</tr>", m.group(0), re.S)]
    if not rows:
        raise ValueError("the M49 table has no rows")
    head = rows[0]
    missing = [c for c in COLUMNS if c not in head]
    if missing:
        raise ValueError(f"the M49 table has no column(s) {missing}")
    idx = {COLUMNS[c]: head.index(c) for c in COLUMNS}
    out = []
    for r in rows[1:]:
        if len(r) != len(head):
            continue
        rec = {k: r[i] for k, i in idx.items()}
        if not rec["iso2"]:
            continue  # Sark, for instance, has an M49 code but no ISO code
        out.append({"iso2": rec["iso2"], "m49": rec["m49"], "name": rec["name"],
                    "region": rec["region"], "subregion": rec["subregion"],
                    "intermediate_region": rec["intermediate_region"] or None})
    out.sort(key=lambda x: x["iso2"])
    return out


def document(rows: list[dict], retrieved: str) -> dict:
    return {
        "source": "United Nations Statistics Division, Standard country or area codes for statistical use (M49), overview table (English)",
        "url": URL,
        "retrieved": retrieved,
        "generated_by": "tools/m49_regions.py — regenerate, do not edit by hand",
        "region_order": REGION_ORDER,
        "countries": rows,
    }


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--html", help="read a saved copy of the M49 overview page instead of fetching it")
    ap.add_argument("--check", action="store_true", help="exit 1 if the file would change")
    args = ap.parse_args(argv)
    if args.html:
        page = Path(args.html).read_text(encoding="utf-8")
    else:
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (data-initiatives-atlas m49_regions.py)"})
        with urllib.request.urlopen(req, timeout=60) as r:
            page = r.read().decode("utf-8")
    try:
        rows = parse(page)
    except ValueError as e:
        print(f"m49_regions: {e}", file=sys.stderr)
        return 2
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else None
    if old and old.get("countries") == rows:
        print(f"m49_regions: {OUT.relative_to(REPO_ROOT)} is current ({len(rows)} countries or areas)")
        return 0
    if args.check:
        print(f"m49_regions: {OUT.relative_to(REPO_ROOT)} would change", file=sys.stderr)
        return 1
    doc = document(rows, dt.date.today().isoformat())
    OUT.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"m49_regions: wrote {OUT.relative_to(REPO_ROOT)} ({len(rows)} countries or areas)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
