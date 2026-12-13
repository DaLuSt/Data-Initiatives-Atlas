#!/usr/bin/env python3
"""Validate site/dcat-ap.jsonld against SEMIC's DCAT-AP 3.0.1 shapes (roadmap #1111).

    python tools/validate_dcat_ap.py              # the built file
    python tools/validate_dcat_ap.py other.jsonld

Needs pyshacl (validation/requirements.txt). Exits 1 and prints the report if the file breaks a
shape (a violation). The recommended shapes only warn; their warnings are printed and listed in
validation/dcat-ap/README.md. The shapes are in validation/dcat-ap/.
"""
from __future__ import annotations

import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SHAPES = REPO_ROOT / "validation" / "dcat-ap"
SHAPE_FILES = ("dcat-ap-3.0.1-SHACL.ttl", "dcat-ap-3.0.1-shapes_recommended.ttl")


def validate(path: Path) -> list[tuple[str, bool, str]]:
    """(shape file, conforms, report) for each shape file; warnings do not break conformance."""
    import rdflib
    from pyshacl import validate as shacl
    data = rdflib.Graph().parse(str(path), format="json-ld")
    out = []
    for name in SHAPE_FILES:
        shapes = rdflib.Graph().parse(str(SHAPES / name), format="turtle")
        conforms, _, report = shacl(data, shacl_graph=shapes, inference="none", allow_warnings=True)
        out.append((name, bool(conforms), report))
    return out


def main(argv: list[str]) -> int:
    args = [a for a in argv[1:] if a != "-v"]
    path = Path(args[0]) if args else REPO_ROOT / "site" / "dcat-ap.jsonld"
    ok = True
    for name, conforms, report in validate(path):
        warnings = report.count("Severity: sh:Warning")
        print(f"{name}: {'conforms' if conforms else 'DOES NOT CONFORM'}, {warnings} warning(s)")
        if not conforms or "-v" in argv:
            ok = ok and conforms
            print(report)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
