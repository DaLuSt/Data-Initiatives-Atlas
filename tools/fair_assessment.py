#!/usr/bin/env python3
"""Measure the Atlas's FAIRness with FAIR-Checker and compare it with the last recorded run (roadmap #1108).

FAIR-Checker (https://fair-checker.france-bioinformatique.fr, IFB/ELIXIR France; Gaignard et al.,
J Biomed Semant 14, 2023, doi:10.1186/s13326-023-00289-5) scores a web resource 0, 1 or 2 on twelve
tests mapped to the FAIR principles. Its combined endpoint does not name the tests, so each test is
called on its own.

    python tools/fair_assessment.py                  # assess the live site, print the table
    python tools/fair_assessment.py --compare        # exit 1 if a test scores lower than last time
    python tools/fair_assessment.py --record         # append the run to docs/fair-assessment.md

The record is the table in docs/fair-assessment.md; .github/workflows/fair-assessment.yml runs the
comparison monthly, so a drop shows as a failed workflow. Scores differ between tools, so only runs of
the same tool are compared.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
RECORD = REPO_ROOT / "docs" / "fair-assessment.md"
SITE = "https://dalust.github.io/Data-Initiatives-Atlas/"
API = "https://fair-checker.france-bioinformatique.fr/api/check/metric_{}?url={}"
TOOL = "FAIR-Checker"

# (API code, the tool's own name for the test, the FAIR principle it is mapped to)
METRICS = [
    ("F1A", "Unique IDs", "F1"), ("F1B", "Persistent IDs", "F1"),
    ("F2A", "Structured metadata", "F2"), ("F2B", "Shared vocabularies for metadata", "F2"),
    ("A11", "Open resolution protocol", "A1.1"), ("A12", "Authorisation procedure or access rights", "A1.2"),
    ("I1", "Machine readable format", "I1"), ("I2", "Use shared ontologies", "I2"),
    ("I3", "External links", "I3"), ("R11", "Metadata includes license", "R1.1"),
    ("R12", "Metadata includes provenance", "R1.2"), ("R13", "Community standards", "R1.3"),
]
CODES = [m[0] for m in METRICS]


def fetch(code: str, url: str = SITE, timeout: int = 180) -> int:
    """One test's score (0, 1 or 2) from FAIR-Checker."""
    req = urllib.request.Request(API.format(code, urllib.parse.quote(url, safe="")),
                                 headers={"User-Agent": "data-initiatives-atlas-fair-assessment"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = json.load(r)
    data = data[0] if isinstance(data, list) else data
    return int(data["score"])


def assess(fetcher=fetch, url: str = SITE) -> dict[str, int]:
    return {code: fetcher(code, url) for code in CODES}


def table_row(day: str, scores: dict[str, int]) -> str:
    return "| " + " | ".join([day, TOOL] + [str(scores[c]) for c in CODES] +
                             [f"{sum(scores.values())}/{2 * len(CODES)}"]) + " |"


def last_recorded(text: str) -> dict[str, int] | None:
    """The scores of the last run of the same tool in the record."""
    rows = [r for r in text.splitlines() if re.match(r"^\| \d{4}-\d{2}-\d{2} \| " + re.escape(TOOL) + r" \|", r)]
    if not rows:
        return None
    cells = [c.strip() for c in rows[-1].strip("|").split("|")]
    return {code: int(v) for code, v in zip(CODES, cells[2:2 + len(CODES)])}


def drops(before: dict[str, int], now: dict[str, int]) -> list[str]:
    return [f"{c} ({dict((m[0], m[1]) for m in METRICS)[c]}): {before[c]} -> {now[c]}"
            for c in CODES if now[c] < before.get(c, 0)]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--url", default=SITE)
    ap.add_argument("--compare", action="store_true", help="exit 1 if any test scores lower than last recorded")
    ap.add_argument("--record", action="store_true", help=f"append this run to {RECORD.relative_to(REPO_ROOT)}")
    args = ap.parse_args(argv)

    scores = assess(url=args.url)
    print(f"{TOOL} on {args.url}:")
    for code, name, principle in METRICS:
        print(f"  {principle:5} {code:4} {name:42} {scores[code]}")
    print(f"  total {sum(scores.values())}/{2 * len(CODES)}")

    status = 0
    if args.compare:
        before = last_recorded(RECORD.read_text(encoding="utf-8"))
        if before is None:
            print("no earlier run of this tool is recorded")
        else:
            lower = drops(before, scores)
            for line in lower:
                print("LOWER THAN LAST RECORDED:", line)
            status = 1 if lower else 0
    if args.record:
        text = RECORD.read_text(encoding="utf-8").rstrip("\n")
        RECORD.write_text(text + "\n" + table_row(dt.date.today().isoformat(), scores) + "\n", encoding="utf-8")
        print(f"recorded in {RECORD.relative_to(REPO_ROOT)}")
    return status


if __name__ == "__main__":
    sys.exit(main())
