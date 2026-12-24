#!/usr/bin/env python3
"""Report legal instruments whose official status or text has moved on from the Atlas (roadmap #1092).

It reads official sources with machine-readable status, compares with each entity's `status`, and
prints a Markdown report. For EU acts it also reports a newer consolidated text than the one the entity
cites. It changes no entity: a session or a person reads the report and acts.

- **EU acts** (regulations, directives, decisions, and other EU-level legislation whose sources cite a
  CELEX number): the EU Publications Office's linked-data endpoint gives `resource_legal_in-force` and
  `resource_legal_date_end-of-validity` for each CELEX number
  (https://publications.europa.eu/webapi/rdf/sparql).
- **Newer texts of those EU acts**: the same endpoint lists the dates of each act's consolidated
  versions. The version the Atlas read is the newest one among the entity's sources
  (`.../resource/celex/0<number>-<yyyymmdd>`), or the act as published if none is cited. A later version
  is reported once its date has passed and its English text is served: the Publications Office also
  lists dates on which nothing but the application of a provision changed, and those have no text.
  Reading the new text and adding it as a source clears the row.
- **Brazilian federal norms** cited by their Senate record (legis.senado.leg.br/norma/<id>): the record
  says "Norma revogada" when the norm has been repealed. Brazil's Decree 10.046/2019 was found revoked
  this way on 2026-12-10, a day after it happened.
- **National laws** that cite one of 13 national legal databases with a status per law: see
  tools/national_status.py. Spain's Order DEF/1076/2005, repealed in 2015, was found this way on
  2026-12-24.

    python tools/legal_status.py                 # print the report
    python tools/legal_status.py -o report.md    # and write it to a file

Run monthly by .github/workflows/legal-status.yml (the report is on the run's summary page).
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SPARQL = "https://publications.europa.eu/webapi/rdf/sparql"
UA = {"User-Agent": "data-initiatives-atlas-legal-status"}
SENADO = re.compile(r"legis\.senado\.leg\.br/norma/(\d+)")
CELLAR = "https://publications.europa.eu/resource/celex/"
CONSOLIDATED = re.compile(r"celex/(0\w+)-(\d{4})(\d{2})(\d{2})\b", re.I)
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


def sparql(query: str, timeout: int) -> list[dict]:
    req = urllib.request.Request(SPARQL + "?" + urllib.parse.urlencode({"query": query}),
                                 headers={**UA, "Accept": "application/sparql-results+json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)["results"]["bindings"]


def celex_values(celexes: list[str]) -> str:
    return " ".join('"%s"^^<http://www.w3.org/2001/XMLSchema#string>' % c for c in celexes)


def eu_status(celexes: list[str], timeout: int = 120) -> dict[str, dict]:
    """{CELEX: {"in_force": bool|None, "end": "YYYY-MM-DD"|None}} from the Publications Office."""
    result: dict[str, dict] = {}
    for i in range(0, len(celexes), 40):
        q = ("PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>\n"
             "SELECT ?celex ?inforce ?end WHERE { VALUES ?celex { %s } "
             "?w cdm:resource_legal_id_celex ?celex . "
             "OPTIONAL { ?w cdm:resource_legal_in-force ?inforce } "
             "OPTIONAL { ?w cdm:resource_legal_date_end-of-validity ?end } }" % celex_values(celexes[i:i + 40]))
        for b in sparql(q, timeout):
            c = b["celex"]["value"]
            inforce = b.get("inforce", {}).get("value")
            result[c] = {"in_force": None if inforce is None else inforce in ("1", "true"),
                         "end": b.get("end", {}).get("value")}
    return result


def eu_versions(celexes: list[str], timeout: int = 120) -> dict[str, dict]:
    """{CELEX: {"published": "YYYY-MM-DD"|None, "versions": [dates of its consolidated versions]}}."""
    result: dict[str, dict] = {}
    for i in range(0, len(celexes), 25):
        q = ("PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>\n"
             "SELECT DISTINCT ?celex ?published ?version WHERE { VALUES ?celex { %s } "
             "?w cdm:resource_legal_id_celex ?celex . "
             "OPTIONAL { ?w cdm:work_date_creation_legacy ?published } "
             "OPTIONAL { ?c cdm:act_consolidated_consolidates_resource_legal ?w . "
             "?c cdm:act_consolidated_date ?version } }" % celex_values(celexes[i:i + 25]))
        for b in sparql(q, timeout):
            r = result.setdefault(b["celex"]["value"], {"published": None, "versions": []})
            r["published"] = b.get("published", {}).get("value") or r["published"]
            v = b.get("version", {}).get("value")
            if v and v not in r["versions"]:
                r["versions"].append(v)
    for r in result.values():
        r["versions"].sort()
    return result


def version_url(celex: str, date: str) -> str:
    return f"{CELLAR}0{celex[1:]}-{date.replace('-', '')}"


def eu_text_served(url: str, timeout: int = 60) -> bool | None:
    """Whether the Publications Office serves this version's English text; None if it could not tell."""
    req = urllib.request.Request(url, method="HEAD", headers={
        **UA, "Accept": "application/xhtml+xml;q=0.9,text/html", "Accept-Language": "eng"})
    try:
        with urllib.request.urlopen(req, timeout=timeout):
            return True
    except urllib.error.HTTPError as e:
        return False if e.code == 404 else None
    except OSError:
        return None


def version_read(celex: str, sources: list[dict]) -> str | None:
    """The date of the newest consolidated version of this act among an entity's sources."""
    dates = ["-".join(m.groups()[1:]) for s in sources or []
             for m in [CONSOLIDATED.search(str(s.get("url", "")))] if m and m.group(1).upper() == "0" + celex[1:]]
    return max(dates, default=None)


def compare_versions(graph: dict, details: dict, eu: dict[str, str], found: dict[str, dict],
                     today: str, served=eu_text_served) -> list[dict]:
    """The live EU acts with a newer English text than the one the Atlas read."""
    status = {n["id"]: n.get("status") for n in graph["nodes"]}
    rows = []
    for i, c in sorted(eu.items()):
        if status[i] not in LIVE or c not in found:
            continue
        read = version_read(c, details["nodes"].get(i, {}).get("sources"))
        since = read or found[c]["published"] or ""
        unknown = None
        for v in sorted((v for v in found[c]["versions"] if since < v <= today), reverse=True):
            ok = served(version_url(c, v))
            if ok:
                rows.append({"id": i, "celex": c, "newer": v, "read": read})
                break
            if ok is None:
                unknown = unknown or v
        else:
            if unknown:
                rows.append({"id": i, "celex": c, "newer": None, "listed": unknown, "read": read})
    return rows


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


def report_versions(rows: list[dict], n_eu: int) -> str:
    lines = ["## Newer texts of EU acts\n", f"Compared the consolidated versions of {n_eu} EU acts with the "
             "version each entity cites.\n"]
    if not rows:
        lines.append("No newer text found.")
    else:
        lines += ["| Entity | Newest text | Read by the Atlas |", "|---|---|---|"]
        for r in rows:
            newest = (f"[{r['newer']}]({version_url(r['celex'], r['newer'])})" if r["newer"]
                      else f"{r['listed']} is listed, but could not be read")
            lines.append(f"| `{r['id']}` | {newest} | {r['read'] or 'as published'} |")
        lines.append("\nRead each new text against the entity, correct what changed, and add the text as a source "
                     "(its address is the link above). The row then disappears, also when nothing needed correcting.")
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("-o", "--out", type=Path)
    ap.add_argument("--fail-on-disagreement", action="store_true",
                    help="exit 1 if an official status disagrees with the Atlas or an EU act has a newer text "
                         "(records that could not be read do not count)")
    args = ap.parse_args(argv)
    sys.path.insert(0, str(REPO_ROOT / "tools"))
    import build_graph
    import national_status
    payload, errors, _ = build_graph.build()
    if errors:
        print("legal_status: the build has errors", file=sys.stderr)
        return 1
    graph, details = payload["graph"], payload["details_full"]
    eu, br = eu_candidates(graph, details), senado_candidates(graph, details)
    eu_found = eu_status(sorted(set(eu.values())))
    br_found = {i: senado_revoked(n) for i, n in br.items()}
    rows = compare(graph, eu, eu_found, br, br_found)
    versions = compare_versions(graph, details, eu, eu_versions(sorted(set(eu.values()))),
                                dt.date.today().isoformat())
    national = national_status.candidates(graph, details, LEGAL_TYPES)
    states = national_status.read_all(national)
    national_rows = national_status.compare(national, states)
    text = "\n".join([report(rows, len(eu), len(br)), report_versions(versions, len(eu)),
                      national_status.report(national_rows, len(national), len(states))])
    print(text)
    if args.out:
        args.out.write_text(text, encoding="utf-8")
    disagreements = [r for r in rows if r["official"] not in ("not found", "could not be read")]
    disagreements += [r for r in versions if r["newer"]]
    disagreements += [r for r in national_rows if r["kind"] == "ended"]
    return 1 if args.fail_on_disagreement and disagreements else 0


if __name__ == "__main__":
    sys.exit(main())
