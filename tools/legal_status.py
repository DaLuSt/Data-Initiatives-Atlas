#!/usr/bin/env python3
"""Report legal instruments whose official status no longer matches the Atlas (roadmap #1092).

It reads two official sources with machine-readable status, compares with each entity's `status`, and
prints a Markdown report. It changes no entity: a session or a person reads the report and acts.

- **EU acts** (regulations, directives, decisions, and other EU-level legislation whose sources cite a
  CELEX number): the EU Publications Office's linked-data endpoint gives `resource_legal_in-force` and
  `resource_legal_date_end-of-validity` for each CELEX number
  (https://publications.europa.eu/webapi/rdf/sparql).
- **Brazilian federal norms** cited by their Senate record (legis.senado.leg.br/norma/<id>): the record
  says "Norma revogada" when the norm has been repealed. Brazil's Decree 10.046/2019 was found revoked
  this way on 2026-12-10, a day after it happened.

    python tools/legal_status.py                 # print the report
    python tools/legal_status.py -o report.md    # and write it to a file

Run monthly by .github/workflows/legal-status.yml (the report is on the run's summary page).
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SPARQL = "https://publications.europa.eu/webapi/rdf/sparql"
UA = {"User-Agent": "data-initiatives-atlas-legal-status"}
SENADO = re.compile(r"legis\.senado\.leg\.br/norma/(\d+)")
LEGAL_TYPES = {"act", "regulation", "directive", "decision", "subordinate-legislation", "agreement"}
LIVE = {"active", "adopted", "implemented", "planned", "proposed"}


def eu_candidates(graph: dict, details: dict) -> dict[str, str]:
    """{entity id: its CELEX number}: EU-level legal instruments with a recorded `identifiers.celex`.

    Until 2026-12-14 this took the first CELEX number cited in an entity's sources, which for five
    entities was another act's (the ePrivacy Directive's first source cites the GDPR). The number
    is now recorded per entity and checked against its sources (schema 1.3.0, roadmap #1112)."""
    out = {}
    for n in graph["nodes"]:
        if n.get("type") not in LEGAL_TYPES or n.get("country"):
            continue
        celex = (details["nodes"].get(n["id"], {}).get("identifiers") or {}).get("celex")
        if celex:
            out[n["id"]] = celex.upper()
    return out


def senado_candidates(graph: dict, details: dict) -> dict[str, str]:
    out = {}
    for n in graph["nodes"]:
        for s in details["nodes"].get(n["id"], {}).get("sources", []) or []:
            m = SENADO.search(str(s.get("url", "")))
            if m:
                out[n["id"]] = m.group(1)
                break
    return out


def eu_status(celexes: list[str], timeout: int = 120) -> dict[str, dict]:
    """{CELEX: {"in_force": bool|None, "end": "YYYY-MM-DD"|None}} from the Publications Office."""
    result: dict[str, dict] = {}
    for i in range(0, len(celexes), 40):
        chunk = celexes[i:i + 40]
        values = " ".join('"%s"^^<http://www.w3.org/2001/XMLSchema#string>' % c for c in chunk)
        q = ("PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>\n"
             "SELECT ?celex ?inforce ?end WHERE { VALUES ?celex { %s } "
             "?w cdm:resource_legal_id_celex ?celex . "
             "OPTIONAL { ?w cdm:resource_legal_in-force ?inforce } "
             "OPTIONAL { ?w cdm:resource_legal_date_end-of-validity ?end } }" % values)
        req = urllib.request.Request(SPARQL + "?" + urllib.parse.urlencode({"query": q}),
                                     headers={**UA, "Accept": "application/sparql-results+json"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            data = json.load(r)
        for b in data["results"]["bindings"]:
            c = b["celex"]["value"]
            inforce = b.get("inforce", {}).get("value")
            result[c] = {"in_force": None if inforce is None else inforce in ("1", "true"),
                         "end": b.get("end", {}).get("value")}
    return result


def senado_revoked(norma: str, timeout: int = 60) -> bool | None:
    req = urllib.request.Request(f"https://legis.senado.leg.br/norma/{norma}", headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            text = r.read().decode("utf-8", "replace")
    except OSError:
        return None
    return "Norma revogada" in text


def compare(graph: dict, eu: dict[str, str], eu_found: dict[str, dict],
            br: dict[str, str], br_found: dict[str, bool | None]) -> list[dict]:
    """The entities whose official status disagrees with the Atlas, or could not be read."""
    status = {n["id"]: n.get("status") for n in graph["nodes"]}
    rows = []
    for i, c in sorted(eu.items()):
        f = eu_found.get(c)
        if f is None:
            rows.append({"id": i, "source": f"CELEX {c}", "official": "not found", "atlas": status[i]})
        elif f["in_force"] is False and status[i] in LIVE:
            rows.append({"id": i, "source": f"CELEX {c}", "official": f"not in force (end of validity {f['end']})",
                         "atlas": status[i]})
        elif f["in_force"] is True and status[i] in ("superseded", "replaced", "archived"):
            rows.append({"id": i, "source": f"CELEX {c}", "official": "in force", "atlas": status[i]})
    for i, norma in sorted(br.items()):
        r = br_found.get(i)
        if r is None:
            rows.append({"id": i, "source": f"Senado norma {norma}", "official": "could not be read", "atlas": status[i]})
        elif r and status[i] in LIVE:
            rows.append({"id": i, "source": f"Senado norma {norma}", "official": "revoked (Norma revogada)",
                         "atlas": status[i]})
    return rows


def report(rows: list[dict], n_eu: int, n_br: int) -> str:
    lines = [f"# Legal status check\n",
             f"Compared {n_eu} EU acts (by CELEX) and {n_br} Brazilian norms (by Senate record) with the Atlas.\n"]
    if not rows:
        lines.append("No disagreement found.")
    else:
        lines += ["| Entity | Official source | Official status | Atlas status |", "|---|---|---|---|"]
        lines += [f"| `{r['id']}` | {r['source']} | {r['official']} | {r['atlas']} |" for r in rows]
        lines.append("\nEach row is a lead, not a finding: open the entity, read the official record, and record "
                     "a change with its source. A wrong CELEX pick (an entity whose first cited CELEX is "
                     "another act) shows up here too.")
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("-o", "--out", type=Path)
    ap.add_argument("--fail-on-disagreement", action="store_true",
                    help="exit 1 if an official status disagrees with the Atlas (records that could not be read do not count)")
    args = ap.parse_args(argv)
    sys.path.insert(0, str(REPO_ROOT / "tools"))
    import build_graph
    payload, errors, _ = build_graph.build()
    if errors:
        print("legal_status: the build has errors", file=sys.stderr)
        return 1
    graph, details = payload["graph"], payload["details_full"]
    eu, br = eu_candidates(graph, details), senado_candidates(graph, details)
    eu_found = eu_status(sorted(set(eu.values())))
    br_found = {i: senado_revoked(n) for i, n in br.items()}
    rows = compare(graph, eu, eu_found, br, br_found)
    text = report(rows, len(eu), len(br))
    print(text)
    if args.out:
        args.out.write_text(text, encoding="utf-8")
    disagreements = [r for r in rows if r["official"] not in ("not found", "could not be read")]
    return 1 if args.fail_on_disagreement and disagreements else 0


if __name__ == "__main__":
    sys.exit(main())
