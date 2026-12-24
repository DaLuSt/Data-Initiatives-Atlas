#!/usr/bin/env python3
"""The official status of national laws, from the legal databases that publish one (roadmap #1092).

Used by tools/legal_status.py. Each database below was tried on 2026-12-24 with laws in force and with
a repealed one. A reader takes the document's number in that database and returns `(state, words)`:

- "in force" or "ended", with the database's own words or dates;
- "unread" when the record could not be fetched or says neither. A failed request is never "in force".

An entity often cites more than one document of the same database, such as an older consolidated text
beside the newest one, or the law it replaced. So an entity is a finding only when a document it cites
has ended and none it cites is in force. An ended text beside one in force is listed as a note.

A database is asked only for laws that already cite it, so nothing here follows a law elsewhere.
"""
from __future__ import annotations

import datetime as dt
import html
import json
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

UA = {"User-Agent": "data-initiatives-atlas-legal-status"}
IN_FORCE, ENDED, UNREAD = "in force", "ended", "unread"
SPARQL_JSON = "application/sparql-results+json"


def fetch(url: str, accept: str = "*/*", tries: int = 4, timeout: int = 15) -> tuple[int, str]:
    """(HTTP status, text). 0 when the host did not answer. Retries server errors, never a refusal."""
    code = 0
    for n in range(tries):
        if n:
            time.sleep(n)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={**UA, "Accept": accept}),
                                        timeout=timeout) as r:
                return r.status, r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            code = e.code
            if code < 500:
                break
        except OSError:
            code = 0
    return code, ""


def plain(page: str) -> str:
    page = re.sub(r"<(script|style)\b.*?</\1\s*>", "", page, flags=re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page)))


def today() -> str:
    return dt.date.today().isoformat()


# --- one reader per database -------------------------------------------------------------------

def netherlands(i: str, get=fetch) -> tuple[str, str]:
    _, body = get("https://zoekservice.overheid.nl/sru/Search?operation=searchRetrieve&version=1.2"
                  f"&x-connection=BWB&query=dcterms.identifier=={i}&maximumRecords=200")
    ends = re.findall(r"<overheidbwb:geldigheidsperiode_einddatum>(\d{4}-\d\d-\d\d)", body)
    if not ends:
        return UNREAD, ""
    return (ENDED, f"valid until {max(ends)}") if max(ends) < today() else (IN_FORCE, "")


def australia(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://api.prod.legislation.gov.au/v1/titles('{i}')", "application/json")
    status = json.loads(body).get("status", "")
    return {"InForce": IN_FORCE, "Repealed": ENDED, "Ceased": ENDED}.get(status, UNREAD), status


def sweden(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://data.riksdagen.se/dokument/{i}.json", "application/json")
    facts = json.loads(body)["dokumentstatus"]["dokuppgift"]["uppgift"]
    facts = facts if isinstance(facts, list) else [facts]
    ended = [f"{f['kod']} {f.get('text') or ''}".strip() for f in facts if "upph" in f["kod"].lower()]
    dates = [m for e in ended for m in re.findall(r"\d{4}-\d\d-\d\d", e)]
    if ended and not (dates and min(dates) > today()):
        return ENDED, "; ".join(ended)[:80]
    return IN_FORCE, ""


def poland(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://api.sejm.gov.pl/eli/acts/{i}", "application/json")
    d = json.loads(body)
    return {"IN_FORCE": IN_FORCE, "NOT_IN_FORCE": ENDED}.get(d.get("inForce"), UNREAD), d.get("status", "")


def japan(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://laws.e-gov.go.jp/api/2/laws?law_id={i}", "application/json")
    laws = json.loads(body).get("laws") or []
    if not laws:
        return UNREAD, ""
    repeal = laws[0]["current_revision_info"]["repeal_status"]
    return (IN_FORCE, "") if repeal == "None" else (ENDED, repeal)


def linked_data(endpoint: str, subject: str, get) -> dict[str, str]:
    query = urllib.parse.quote(f"SELECT ?p ?o WHERE {{<{subject}> ?p ?o}}")
    _, body = get(endpoint + query, SPARQL_JSON)
    return {b["p"]["value"].split("#")[-1]: b["o"]["value"] for b in json.loads(body)["results"]["bindings"]}


def switzerland(i: str, get=fetch) -> tuple[str, str]:
    d = linked_data("https://fedlex.data.admin.ch/sparqlendpoint?query=",
                    f"https://fedlex.data.admin.ch/eli/cc/{i}", get)
    end = d.get("dateNoLongerInForce", "")
    if end and end <= today():
        return ENDED, f"no longer in force since {end}"
    return (IN_FORCE if d.get("inForceStatus", "").endswith("enforcement-status/0") else UNREAD), ""


def luxembourg(i: str, get=fetch) -> tuple[str, str]:
    d = linked_data("https://data.legilux.public.lu/sparqlendpoint?format=json&query=",
                    f"http://data.legilux.public.lu/eli/{i}", get)
    code = d.get("inForceStatus", "").rsplit("/", 1)[-1]
    return (IN_FORCE if code == "in-force" else ENDED if code == "no-longer-in-force" else UNREAD), code


def united_kingdom(i: str, get=fetch) -> tuple[str, str]:
    code, body = get(f"https://www.legislation.gov.uk/{i}/contents")
    m = re.search(r"<title>(.*?)</title>", body, re.S)
    if code != 200 or not m:
        return UNREAD, ""
    title = plain(m.group(1)).strip()
    return (ENDED, title[:90]) if re.search(r"\((?:repealed|revoked)", title, re.I) else (IN_FORCE, "")


def spain(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/{i}/metadatos", "application/json")
    d = json.loads(body)["data"][0]
    ended = [k for k in ("estatus_derogacion", "estatus_anulacion", "vigencia_agotada") if d[k] == "S"]
    date = d.get("fecha_derogacion") or ""
    if date > today().replace("-", ""):
        ended = []
    return (ENDED, f"{ended[0]} {date}".strip()) if ended else (IN_FORCE, "")


def norway(i: str, get=fetch) -> tuple[str, str]:
    code, body = get(f"https://lovdata.no/dokument/{i}")
    if code == 404:
        return ENDED, "no longer among the laws in force on Lovdata (404)"
    if code != 200:
        return UNREAD, ""
    return (ENDED, "Opphevet") if re.search(r"Opphevet\W+Gå til opprinnelig", plain(body)) else (IN_FORCE, "")


def latvia(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://likumi.lv/ta/id/{i}")
    # The page's search form has a "Statuss:" filter too; the law's own box is followed by one state.
    m = re.search(r"Statuss: (Spēkā esošs|Zaudējis spēku|Vēl nav spēkā)", plain(body))
    return ({"Spēkā esošs": IN_FORCE, "Zaudējis spēku": ENDED}.get(m.group(1), UNREAD), m.group(1)) if m \
        else (UNREAD, "")


def denmark(i: str, get=fetch) -> tuple[str, str]:
    _, body = get(f"https://www.retsinformation.dk/eli/{i}/xml")
    m = re.search(r"<Status[^>]*>([^<]+)", body)
    status = m.group(1).strip() if m else ""
    return {"Valid": IN_FORCE, "Historic": ENDED}.get(status, UNREAD), status


def austria(i: str, get=fetch) -> tuple[str, str]:
    code, body = get(f"https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer={i}")
    if code == 404:  # as for the Telekommunikationsgesetz 2003, which the same address serves for a past date
        return ENDED, "no text in force today in RIS (404)"
    whole = re.search(r"Gesamte Rechtsvorschrift für .{3,200}?, Fassung vom \d\d\.\d\d\.\d{4}", plain(body))
    return (IN_FORCE if code == 200 and whole else UNREAD), ""


# (country, what the report calls the database, pattern of the number in a source address, reader)
DATABASES = [
    ("NL", "Basiswettenbestand", re.compile(r"(BWB[RV]\d{7})"), netherlands),
    ("AU", "Federal Register of Legislation", re.compile(r"legislation\.gov\.au/(?:Details/)?([CF]\d{4}[A-Z]\d{5})"),
     australia),
    ("SE", "Riksdag's law records", re.compile(r"data\.riksdagen\.se/dokument/(sfs-\d+-\d+)"), sweden),
    ("PL", "Sejm's acts service", re.compile(r"api\.sejm\.gov\.pl/eli/acts/((?:DU|MP)/\d+/\d+)"), poland),
    ("JP", "e-Gov law search", re.compile(r"laws\.e-gov\.go\.jp/.*?(\d{3}[A-Z]{2}\d{10})"), japan),
    ("CH", "Fedlex", re.compile(r"fedlex\.[a-z.]*ch/eli/cc/([\w/]+?)/(?:de|en|fr|it|\d{8})\b"), switzerland),
    ("LU", "Legilux", re.compile(r"legilux\.public\.lu/(?:filestore/)?eli/(etat/leg/\w+/\d{4}/\d\d/\d\d/\w+/jo)"),
     luxembourg),
    ("GB", "legislation.gov.uk", re.compile(r"legislation\.gov\.uk/((?:ukpga|uksi|asp|nisr|eur)/\d{4}/\d+)"),
     united_kingdom),
    ("ES", "BOE", re.compile(r"(BOE-A-\d{4}-\d+)"), spain),
    ("NO", "Lovdata", re.compile(r"lovdata\.no/dokument/([A-Z]+/(?:lov|forskrift)/[\d-]+)"), norway),
    ("LV", "Likumi.lv", re.compile(r"likumi\.lv/(?:ta/(?:en/en/)?id/|doc\.php\?id=)(\d+)"), latvia),
    ("DK", "Retsinformation", re.compile(r"retsinformation\.dk/eli/(lta/\d+/\d+)"), denmark),
    ("AT", "RIS", re.compile(r"ris\.bka\.gv\.at/.*?Gesetzesnummer=(\d+)"), austria),
]
READERS = {name: reader for _, name, _, reader in DATABASES}
AT_ONCE = {name: threading.Semaphore(3) for name in READERS}  # no more than three requests to one database


def candidates(graph: dict, details: dict, legal_types: set[str]) -> dict[str, list[tuple[str, str]]]:
    """{entity id: [(database, number), ...]} for the laws of the countries above that the Atlas has in force.

    Laws not yet in force are left out: several databases do not tell them apart from ended ones."""
    out: dict[str, list[tuple[str, str]]] = {}
    for n in graph["nodes"]:
        if n.get("type") not in legal_types or n.get("status") not in ("active", "implemented"):
            continue
        for s in details["nodes"].get(n["id"], {}).get("sources", []) or []:
            for country, name, pattern, _ in DATABASES:
                m = pattern.search(str(s.get("url", ""))) if n.get("country") == country else None
                if m and (name, m.group(1)) not in out.setdefault(n["id"], []):
                    out[n["id"]].append((name, m.group(1)))
    return {i: docs for i, docs in out.items() if docs}


def read_one(doc: tuple[str, str]) -> tuple[str, str]:
    try:
        with AT_ONCE[doc[0]]:
            return READERS[doc[0]](doc[1])
    except (ValueError, KeyError, TypeError, IndexError, AttributeError):  # an answer in another shape
        return UNREAD, ""


def read_all(found: dict[str, list[tuple[str, str]]], workers: int = 16) -> dict[tuple[str, str], tuple[str, str]]:
    docs = sorted({d for ds in found.values() for d in ds})
    with ThreadPoolExecutor(workers) as pool:
        return dict(zip(docs, pool.map(read_one, docs)))


def compare(found: dict[str, list[tuple[str, str]]], states: dict[tuple[str, str], tuple[str, str]]) -> list[dict]:
    """One row per entity that has a finding ("ended"), a note ("older text") or a document left unread."""
    rows = []
    for i, docs in sorted(found.items()):
        by: dict[str, list[str]] = {IN_FORCE: [], ENDED: [], UNREAD: []}
        for d in docs:
            state, words = states.get(d, (UNREAD, ""))
            by[state].append(f"{d[0]} {d[1]}" + (f": {words}" if words and state == ENDED else ""))
        if by[ENDED]:
            kind = "older text" if by[IN_FORCE] else "ended"
            rows.append({"id": i, "kind": kind, "documents": by[ENDED] + by[UNREAD]})
        elif by[UNREAD]:
            rows.append({"id": i, "kind": UNREAD, "documents": by[UNREAD]})
    return rows


def report(rows: list[dict], n_laws: int, n_docs: int) -> str:
    lines = ["## National laws\n", f"Read the status of {n_docs} documents in {len(DATABASES)} national databases, "
             f"for {n_laws} national laws that cite them.\n"]
    findings = [r for r in rows if r["kind"] == "ended"]
    if findings:
        lines += ["| Entity | Ended according to |", "|---|---|"]
        lines += [f"| `{r['id']}` | {'; '.join(r['documents'])} |" for r in findings]
        lines.append("\nEach row is a lead: read the official record, find what replaced the law, and record both.")
    else:
        lines.append("No law that ended.")
    for kind, title in (("older text", "Cites an ended text beside one in force (nothing to do if it is an older version)"),
                        (UNREAD, "Could not be read this time")):
        some = [r for r in rows if r["kind"] == kind]
        if some:
            lines += [f"\n**{title}:**\n"] + [f"- `{r['id']}`: {'; '.join(r['documents'])}" for r in some]
    return "\n".join(lines) + "\n"
