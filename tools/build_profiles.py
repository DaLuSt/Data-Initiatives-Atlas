#!/usr/bin/env python3
"""Country profiles: what the Atlas holds for each country, by category (roadmap #1104).

Writes site/profiles.json, which the site's "Countries" view reads. For each country anchor it lists
the entity IDs that fall in each category below: the data protection law and authority, the
access-to-information law, the statistics office and law, strategies, cybersecurity laws and bodies,
and the supra-national instruments the Atlas records as applying there.

The sorting is by rule, not by hand, so it cannot drift from the data:

  * national entities only (an entity's `country` is the anchor), except the last category;
  * legal instruments are the types in LEGAL, bodies are organisations;
  * the data protection law is a legal instrument that implements requirements from the GDPR or
    whose name (English name, official name or alternative name) says so, in any of the languages
    listed in DP_NAME; the authority is an organisation that participates in the EDPB, whose
    name says so, or that is governed by or applies a data protection law and is named
    as a regulator (commissioner, authority, agency, ...): an intelligence service governed by the
    same law is not one;
  * the other categories use the name patterns below, or the cybersecurity domain.

A name pattern can miss an entity with an unusual name, and the view says so. A category left empty
is shown as "not in the Atlas yet", never as "the country has none".
"""
from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

LEGAL = {"act", "regulation", "subordinate-legislation", "directive", "decision"}
ORG = {"organisation"}
POLICY = {"strategy", "policy"}
NATIONAL = {"national", "subnational"}


def _rx(*parts: str) -> re.Pattern:
    return re.compile("|".join(parts), re.I)


# Names are folded (lower case, accents removed) before matching, so the patterns are unaccented.
DP_NAME = _rx(
    r"personal (data|information)", r"data protection", r"\bprivacy\b", r"\bgdpr\b",
    r"persoonsgegevens", r"gegevensbescherming", r"datenschutz", r"donnees (a caractere )?personnel",
    r"protection des donnees", r"informatique et (des )?libertes", r"datos personales",
    r"proteccion de datos", r"dados pessoais", r"protecao de dados", r"dati personali",
    r"protezione dei dati", r"ochron\w* danych", r"osobnich udaju", r"osobnih podataka",
    r"osebnih podatkov", r"osobnych udajov", r"henkilotie?to", r"personuppgift", r"personopplysning",
    r"persondata", r"isikuandme", r"asmens duomen", r"personas datu", r"szemelyes adat",
    r"kisisel veri", r"data pribadi", r"datelor cu caracter personal", r"lichnykh dannykh",
    r"persónuupplýsing", r"personupplysning", r"protection of data", r"information about private life",
)
REGULATOR = _rx(r"commission", r"authority", r"agency", r"inspectorate", r"ombuds", r"office", r"board",
                r"regulator", r"superintend", r"agjenci", r"administration")
FOI_NAME = _rx(
    r"access to (public )?information", r"freedom of information", r"right to information",
    r"access to (public |official )?documents", r"open government", r"openbaarheid", r"open overheid",
    r"acceso a la informacion", r"acesso a informacao", r"informationsfreiheit", r"informationszugang",
    r"offentlighet", r"julkisuu", r"acces aux documents", r"transparency and access",
    r"transparencia y acceso", r"administration transparente", r"accesso civico", r"civic access", r"transparent and open administration", r"dostep\w* do informacji", r"public information act",
    r"informacion publica", r"acesso a informacao", r"right to access information", r"freedom of government information",
    r"openness of the activities", r"transparency of public information", r"\binformationsgesetz",
    r"transparencia en la gestion publica", r"official information act", r"drejten e informimit", r"^information act",
    r"access to public sector information",
    r"official information disclosure", r"public information disclosure", r"access to administrative documents",
    r"code de l'information et de la communication", r"upplysingalog", r"right to (receive|obtain) information",
)
# Not general access-to-information laws: open-data and data-sharing laws, environmental-only access.
NOT_FOI = _rx(r"open government data", r"environment", r"availability and transparency")
STATS_NAME = _rx(r"statisti", r"estadistic", r"estatistic", r"tilasto", r"\bistat\b", r"\bcbs\b",
                 r"\bons\b", r"census", r"haut-commissariat au plan")
SUPRA_EDGE = {"applies-in"}
ENDED = {"superseded", "replaced", "archived"}
GDPR_IDS = {"EU-GDPR"}
DP_FORA = {"EU-EDPB"}

CATEGORIES = [
    ("dp_law", "Data protection law"),
    ("dp_authority", "Data protection authority"),
    ("foi_law", "Access-to-information law"),
    ("stats_office", "Statistics office and bodies"),
    ("stats_law", "Statistics law"),
    ("strategy", "Strategies and policies"),
    ("cyber_law", "Cybersecurity law"),
    ("cyber_body", "Cybersecurity body"),
    ("supra", "Supra-national instruments that apply here"),
]


def fold(s: str) -> str:
    s = unicodedata.normalize("NFKD", s or "")
    return "".join(c for c in s if not unicodedata.combining(c)).lower()


def names(n: dict) -> str:
    return " | ".join(fold(x) for x in [n.get("label"), n.get("name_en"), *(n.get("aliases") or [])] if x)


def build(graph: dict) -> dict:
    nodes = {n["id"]: n for n in graph["nodes"]}
    rel = [e for e in graph["edges"] if e.get("class") == "relationship"]
    out_edges: dict[str, list[dict]] = {}
    for e in rel:
        out_edges.setdefault(e["source"], []).append(e)

    def targets(nid: str, types: set[str]) -> set[str]:
        return {e["target"] for e in out_edges.get(nid, []) if e.get("type") in types}

    dp_laws: set[str] = set()
    for nid, n in nodes.items():
        if n["type"] in LEGAL and n.get("level") in NATIONAL:
            if targets(nid, {"implements-requirement-from"}) & GDPR_IDS or DP_NAME.search(names(n)):
                dp_laws.add(nid)
    # A data protection law may itself name the body that administers it (law -governed-by-> body), often a
    # ministry whose name says nothing about data protection: Bahrain, Brunei Darussalam, Kiribati, Mexico.
    named_by_law = {b for law in dp_laws for b in targets(law, {"governed-by"})}

    countries = {nid: {k: [] for k, _ in CATEGORIES}
                 for nid, n in nodes.items() if n["type"] == "country"}

    for nid, n in nodes.items():
        cc = n.get("country")
        t = n["type"]
        if t == "country":
            continue
        nm = names(n)
        doms = set(n.get("domains") or [])
        if cc in countries and n.get("level") in NATIONAL:
            cats = countries[cc]
            if t in LEGAL:
                if nid in dp_laws:
                    cats["dp_law"].append(nid)
                if FOI_NAME.search(nm) and not NOT_FOI.search(nm):
                    cats["foi_law"].append(nid)
                if STATS_NAME.search(nm):
                    cats["stats_law"].append(nid)
                if "DOMAIN-CYBERSECURITY" in doms:
                    cats["cyber_law"].append(nid)
            elif t in ORG:
                named_dpa = bool(targets(nid, {"participates-in", "member-of"}) & DP_FORA or DP_NAME.search(nm))
                if (named_dpa or nid in named_by_law
                        or (targets(nid, {"governed-by", "applies-to"}) & dp_laws and REGULATOR.search(nm))):
                    cats["dp_authority"].append(nid)
                if named_dpa:
                    # A law that a data protection authority (known by its name or its EDPB-type forum, not
                    # by this very rule) is governed by is the country's data protection law, whatever its
                    # title says: Benin's Code du numérique, for example.
                    for law in targets(nid, {"governed-by"}):
                        ln = nodes.get(law)
                        if ln and FOI_NAME.search(names(ln)) and not DP_NAME.search(names(ln)):
                            continue  # one body for both: its access-to-information law is not a data protection law
                        if ln and ln["type"] in LEGAL and ln.get("country") == cc and ln.get("level") in NATIONAL:
                            cats["dp_law"].append(law)
                if STATS_NAME.search(nm):
                    cats["stats_office"].append(nid)
                if "DOMAIN-CYBERSECURITY" in doms:
                    cats["cyber_body"].append(nid)
            elif t in POLICY:
                cats["strategy"].append(nid)
        if n.get("level") in {"regional", "international"}:
            for cc2 in targets(nid, SUPRA_EDGE):
                if cc2 in countries:
                    countries[cc2]["supra"].append(nid)

    for cats in countries.values():
        for k in cats:
            # Current ones first: a body or law that was superseded stays listed, but after its successor.
            cats[k] = sorted(set(cats[k]), key=lambda i: (nodes[i].get("status") in ENDED,
                                                          fold(nodes[i].get("name_en") or nodes[i]["label"])))
    return {
        "generated_at": graph.get("generated_at"),
        "categories": [{"key": k, "label": lab} for k, lab in CATEGORIES],
        "countries": {cc: {k: v for k, v in cats.items() if v} for cc, cats in sorted(countries.items())},
    }


def write(graph: dict, out: Path) -> Path:
    data = build(graph)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    return out


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    g = json.loads((root / "site" / "graph.json").read_text(encoding="utf-8"))
    p = write(g, root / "site" / "profiles.json")
    print(f"build_profiles: wrote {p.relative_to(root)} ({p.stat().st_size / 1024:.0f} KB)")
