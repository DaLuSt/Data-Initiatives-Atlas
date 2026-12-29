#!/usr/bin/env python3
"""Publish the Atlas's own vocabulary at its namespace (roadmap #1109, FAIR I1/I2).

atlas.jsonld uses `atlas:` terms (https://dalust.github.io/Data-Initiatives-Atlas/vocab#...) for the
entity types, the relationship types and the Atlas's own properties. Until 2026-12-13 that address
answered 404, so no term could be looked up. This writes, from the definitions the repository already
keeps (so the vocabulary cannot drift from them):

    site/vocab/index.html   a page with one anchor per term: .../vocab#member-of lands on its definition
    site/vocab.jsonld       the same as RDFS classes and properties, with SKOS concept schemes for the
    site/vocab.ttl          controlled values (levels, statuses, confidence, ...); Turtle needs rdflib

Sources of the definitions: metadata/ontology.md §1 (types, organisation roles, ranks),
metadata/relationship-types.md §2.1 (relationship types), metadata/schema.json (the value lists), and
PROPERTIES below for the handful of properties only the export uses.
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
NS = "https://dalust.github.io/Data-Initiatives-Atlas/vocab#"
DOC = "https://dalust.github.io/Data-Initiatives-Atlas/vocab"

# Properties of the export that are not relationship types: (name, label, definition, kind)
# kind: "literal" or "link".
PROPERTIES = [
    ("level", "level", "Geographic level of an entity: international, regional, national, subnational or local.", "literal"),
    ("status", "status", "Lifecycle status of an entity (proposed, adopted, active, superseded, ...).", "literal"),
    ("confidence", "confidence", "How sure the Atlas is of an entity's or a relationship's facts: high, medium or low.", "literal"),
    ("coverage", "research depth", "How much of the entity the Atlas has read and recorded: low, medium or high.", "literal"),
    ("verification", "verification", "How the entity's sources were consulted: primary-source, search-only or unverified.", "literal"),
    ("rank", "legal rank", "The legal rank of a legal instrument: constitutional, organic, ordinary or delegated.", "literal"),
    ("organisationRole", "organisation role", "What an organisation does: executive, consultative, regulatory, standards-body or advisory.", "literal"),
    ("lastVerified", "last verified", "The date the entity's sources were last read.", "literal"),
    ("externalIdentifier", "external identifier", "An identifier an official source assigns to the entity, as a schema:PropertyValue: the CELEX number of an EU act, or a country's ISO 3166-1 alpha-2 code from the UN M49 table. The act's ELI is given as schema:sameAs.", "link"),
    ("country", "country", "The country anchor an entity is scoped to.", "link"),
    ("organisations", "organisations", "Organisations an entity names in its own frontmatter.", "link"),
    ("successor", "successor", "The entity that replaced this one.", "link"),
    ("previousVersion", "previous version", "The entity this one replaced.", "link"),
    ("relationship", "relationship", "A qualified relationship statement of this entity, an atlas:Relationship node.", "link"),
    ("relationshipType", "relationship type", "On an atlas:Relationship, the name of its relationship type (one of the relationship properties of this vocabulary).", "literal"),
    ("target", "target", "On an atlas:Relationship, the entity it points to.", "link"),
    ("provenance", "provenance", "On an atlas:Relationship: fact (stated by its source) or interpretation (the Atlas's own reading).", "literal"),
    ("evidence", "evidence", "On an atlas:Relationship, the text that records which source states it, and how.", "literal"),
    ("accessed", "accessed", "On a citation, the date the source was read.", "literal"),
    ("schemaVersion", "schema version", "The version of the Atlas's data model the export was built with (metadata/versioning.md).", "literal"),
    ("sourceCommit", "source commit", "The git commit of the repository the export was built from.", "literal"),
]

# Matches to established vocabularies (roadmap #1113), each checked on 2026-12-13 against the published
# ontology files: ELI (http://data.europa.eu/eli/ontology), W3C ORG (https://www.w3.org/ns/org.ttl) and
# DCMI Terms. Close or related matches only, written into the vocabulary; the export keeps its own terms.
# The reasons are in metadata/relationship-types.md §2.9.
ELI = "http://data.europa.eu/eli/ontology#"
ORG = "http://www.w3.org/ns/org#"
DCT = "http://purl.org/dc/terms/"
PROPERTY_MATCHES = {
    "member-of": [("skos:closeMatch", ORG + "memberOf")],
    "part-of": [("skos:closeMatch", DCT + "isPartOf")],
    "references": [("skos:closeMatch", DCT + "references"), ("skos:relatedMatch", ELI + "cites")],
    "replaces": [("skos:closeMatch", DCT + "replaces")],
    "supersedes": [("skos:closeMatch", DCT + "replaces"), ("skos:relatedMatch", ELI + "repeals")],
    "amends": [("skos:closeMatch", ELI + "amends")],
    "implements-requirement-from": [("skos:closeMatch", ELI + "transposes")],
}
LEGAL_TYPES = ("act", "regulation", "directive", "decision", "subordinate-legislation", "agreement")
CLASS_MATCHES = {**{t: [("rdfs:subClassOf", ELI + "LegalResource")] for t in LEGAL_TYPES},
                 "organisation": [("rdfs:subClassOf", ORG + "Organization")]}
VERIFIED_EXTERNAL = {ORG + "memberOf", ORG + "Organization", DCT + "isPartOf", DCT + "references",
                     DCT + "replaces", ELI + "cites", ELI + "repeals", ELI + "amends", ELI + "transposes",
                     ELI + "LegalResource"}

# The domain list as a SKOS concept scheme, with EuroVoc matches (roadmap #1113). Each EuroVoc concept was looked up
# on 2026-12-19 in the Publications Office's SPARQL endpoint (scheme http://eurovoc.europa.eu/100141, none deprecated).
# Close match: EuroVoc's English preferred or alternative label equals the domain's label. Related match: only a policy
# or broader concept exists, or the label matches but the meaning differs (EuroVoc's "government" is the executive).
# Domains with no EuroVoc concept found (Built Environment, Digital Infrastructure, Environment, Finance, Geospatial,
# Mobility) carry none. Reasons in metadata/relationship-types.md §2.9.
SITE = "https://dalust.github.io/Data-Initiatives-Atlas/#"
EUROVOC = "http://eurovoc.europa.eu/"
DOMAIN_MATCHES = {
    "DOMAIN-CHEMICALS": [("skos:closeMatch", "2739")],        # chemical product (alt. label "chemicals")
    "DOMAIN-CYBERSECURITY": [("skos:closeMatch", "c_04ae3ba8")],  # information security (alt. label "cybersecurity")
    "DOMAIN-EDUCATION": [("skos:closeMatch", "668")],          # education
    "DOMAIN-HEALTH": [("skos:closeMatch", "2479")],            # health policy (alt. label "health")
    "DOMAIN-RESEARCH": [("skos:closeMatch", "2914")],          # research
    "DOMAIN-SOCIAL-SECURITY": [("skos:closeMatch", "4050")],   # social security
    "DOMAIN-WATER": [("skos:closeMatch", "597")],              # water
    "DOMAIN-ENERGY": [("skos:relatedMatch", "2498")],          # energy policy
    "DOMAIN-FOOD": [("skos:relatedMatch", "2735")],            # foodstuff
    "DOMAIN-GOVERNMENT": [("skos:relatedMatch", "1172")],      # government (the executive)
    "DOMAIN-MANUFACTURING": [("skos:relatedMatch", "1377")],   # processing industry (alt. "manufacturing industry")
    "DOMAIN-NATIONAL-SECURITY": [("skos:relatedMatch", "4045")],  # public safety (alt. label "national security")
    "DOMAIN-POSTAL": [("skos:relatedMatch", "4133")],          # postal service
    "DOMAIN-SPACE": [("skos:relatedMatch", "4185")],           # space policy
}
VERIFIED_EXTERNAL = VERIFIED_EXTERNAL | {EUROVOC + c for ms in DOMAIN_MATCHES.values() for _, c in ms}


def domain_concepts() -> list[tuple[str, str]]:
    """(id, name) of every domain entity, from domains/*.md."""
    import yaml
    out = []
    for f in sorted((REPO_ROOT / "domains").glob("domain-*.md")):
        text = f.read_text(encoding="utf-8")
        if text.startswith("---"):
            fm = yaml.safe_load(text.split("\n---", 1)[0][3:]) or {}
            if fm.get("type") == "domain":
                out.append((fm["id"], fm.get("name") or fm["id"]))
    return out


LISTS = [  # (scheme name, label, schema.json key, the property whose values they are)
    ("levels", "Geographic levels", "levels", "level"),
    ("statuses", "Statuses", "statuses", "status"),
    ("confidence-levels", "Confidence levels", "confidence_levels", "confidence"),
    ("coverage-levels", "Research depth levels", "coverage_levels", "coverage"),
    ("verification-levels", "Verification levels", "verification_levels", "verification"),
    ("rank-levels", "Legal ranks", "rank_levels", "rank"),
    ("organisation-roles", "Organisation roles", "organisation_role_levels", "organisationRole"),
    ("provenance-values", "Provenance values", "relationship_source_values", "provenance"),
]


def _plain(md: str) -> str:
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", md)
    s = re.sub(r"`([^`]+)`", r"\1", s)
    s = re.sub(r"(?<![\w*])\*([^*]+)\*(?![\w*])", r"\1", s)
    s = re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", lambda m: m.group(2) or m.group(1), s)
    return s.strip()


def table_terms(path: Path, start: str, stop: str | None = None) -> dict[str, str]:
    """`| \`term\` | meaning | ...` rows of the table after the heading `start`."""
    text = path.read_text(encoding="utf-8")
    i = text.index(start)
    j = text.index(stop, i) if stop and stop in text[i:] else len(text)
    out = {}
    for m in re.finditer(r"^\| `([a-z][a-z-]*)` \| ([^|]+)\|", text[i:j], re.M):
        out.setdefault(m.group(1), _plain(m.group(2)))
    return out


def first_sentence(s: str) -> str:
    m = re.match(r"(.+?[.!?])(\s|$)", s)
    return m.group(1) if m else s


def definitions() -> dict:
    schema = json.loads((REPO_ROOT / "metadata" / "schema.json").read_text(encoding="utf-8"))
    onto = REPO_ROOT / "metadata" / "ontology.md"
    rels = table_terms(REPO_ROOT / "metadata" / "relationship-types.md", "### 2.1 Vocabulary", "### 2.2")
    types = table_terms(onto, "## 1. Entity types", "### 1.1")
    roles = table_terms(onto, "### 1.1 Organisation role", "### 1.2")
    ranks = table_terms(onto, "### 1.2 Legal rank", "## 2")
    return {"schema": schema, "rels": rels, "types": types, "roles": roles, "ranks": ranks}


def build(version: str | None = None) -> dict:
    d = definitions()
    schema = d["schema"]
    g: list[dict] = [{
        "@id": DOC, "@type": "owl:Ontology",
        "rdfs:label": "Data Initiatives Atlas vocabulary",
        "rdfs:comment": "The Atlas's own entity types, relationship types and properties, used by its JSON-LD "
                        "export (atlas.jsonld). Generated from the repository's metadata/ files.",
        "owl:versionInfo": version or schema.get("schema_version"),
        "dcterms:license": {"@id": "https://creativecommons.org/publicdomain/zero/1.0/"},
    }]
    g.append({"@id": NS + "Relationship", "@type": "rdfs:Class", "rdfs:label": "Relationship",
              "rdfs:comment": "A qualified relationship statement: its type, target, provenance, confidence, "
                              "evidence and dates.", "rdfs:isDefinedBy": {"@id": DOC}})
    for t in schema["types"]:
        node = {"@id": NS + t, "@type": "rdfs:Class", "rdfs:label": t.replace("-", " "),
                "rdfs:comment": d["types"].get(t, "An Atlas entity type (metadata/ontology.md §1)."),
                "rdfs:isDefinedBy": {"@id": DOC}}
        for pred, target in CLASS_MATCHES.get(t, []):
            node.setdefault(pred, []).append({"@id": target})
        g.append(node)
    for r in schema["relationship_types"]:
        node = {"@id": NS + r, "@type": ["rdf:Property", "owl:ObjectProperty"], "rdfs:label": r.replace("-", " "),
                "rdfs:comment": first_sentence(d["rels"].get(r, "An Atlas relationship type (metadata/relationship-types.md §2.1).")),
                "rdfs:isDefinedBy": {"@id": DOC}}
        for pred, target in PROPERTY_MATCHES.get(r, []):
            node.setdefault(pred, []).append({"@id": target})
        g.append(node)
    for name, label, comment, kind in PROPERTIES:
        g.append({"@id": NS + name,
                  "@type": ["rdf:Property", "owl:ObjectProperty" if kind == "link" else "owl:DatatypeProperty"],
                  "rdfs:label": label, "rdfs:comment": comment, "rdfs:isDefinedBy": {"@id": DOC}})
    extra = {"rank-levels": d["ranks"], "organisation-roles": d["roles"]}
    for scheme, label, key, prop in LISTS:
        sid = NS + scheme
        g.append({"@id": sid, "@type": "skos:ConceptScheme", "skos:prefLabel": label,
                  "rdfs:comment": f"The values of atlas:{prop}.", "rdfs:isDefinedBy": {"@id": DOC}})
        for v in schema.get(key, []):
            c = {"@id": NS + scheme + "-" + v, "@type": "skos:Concept", "skos:prefLabel": v,
                 "skos:notation": v, "skos:inScheme": {"@id": sid}}
            if extra.get(scheme, {}).get(v):
                c["skos:definition"] = extra[scheme][v]
            g.append(c)
    # The domains are entities of the Atlas; the scheme gathers them under their own IRIs, so the EuroVoc matches
    # attach to the same nodes as in atlas.jsonld.
    sid = NS + "domains"
    g.append({"@id": sid, "@type": "skos:ConceptScheme", "skos:prefLabel": "Domains",
              "rdfs:comment": "The subject-matter domains entities are classified in (their domains field), with "
                              "EuroVoc matches where EuroVoc has a concept.", "rdfs:isDefinedBy": {"@id": DOC}})
    for did, name in domain_concepts():
        c = {"@id": SITE + did, "@type": "skos:Concept", "skos:prefLabel": name, "skos:notation": did,
             "skos:inScheme": {"@id": sid}}
        for pred, code in DOMAIN_MATCHES.get(did, []):
            c.setdefault(pred, []).append({"@id": EUROVOC + code})
        g.append(c)
    return {"@context": {"rdf": "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
                         "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
                         "owl": "http://www.w3.org/2002/07/owl#",
                         "skos": "http://www.w3.org/2004/02/skos/core#",
                         "dcterms": "http://purl.org/dc/terms/"},
            "@graph": g}


def page(doc: dict) -> str:
    g = doc["@graph"]
    esc = html.escape

    def kinds(n):
        t = n["@type"]
        return t if isinstance(t, list) else [t]

    def matches(n):
        parts = []
        for pred, word in (("rdfs:subClassOf", "Subclass of"), ("skos:closeMatch", "Close match"),
                           ("skos:relatedMatch", "Related match")):
            for m in n.get(pred, []):
                parts.append(f'{word}: <a href="{esc(m["@id"])}">{esc(m["@id"])}</a>')
        return ("<br><small>" + "; ".join(parts) + "</small>") if parts else ""

    def section(title, items):
        rows = "".join(
            f'<dt id="{esc(n["@id"].split("#", 1)[1])}"><code>atlas:{esc(n["@id"].split("#", 1)[1])}</code> '
            f'<a class="anchor" href="#{esc(n["@id"].split("#", 1)[1])}" aria-label="Link to atlas:{esc(n["@id"].split("#", 1)[1])}">#</a></dt>'
            f'<dd>{esc(n.get("rdfs:comment") or n.get("skos:definition") or "")}{matches(n)}</dd>'

            for n in items)
        return f"<h2>{esc(title)}</h2><dl>{rows}</dl>"

    classes = [n for n in g if "rdfs:Class" in kinds(n)]
    rels = [n for n in g if "owl:ObjectProperty" in kinds(n) and n["@id"].split("#")[1] not in {p[0] for p in PROPERTIES}]
    props = [n for n in g if "rdf:Property" in kinds(n) and n["@id"].split("#")[1] in {p[0] for p in PROPERTIES}]
    lists = []
    for n in g:
        if "skos:ConceptScheme" in kinds(n):
            vals = [c for c in g if c.get("skos:inScheme", {}).get("@id") == n["@id"]]
            def matches(c):
                parts = [f'{"close" if p == "skos:closeMatch" else "related"}: '
                         f'<a href="{esc(m["@id"])}">EuroVoc {esc(m["@id"].rsplit("/", 1)[1])}</a>'
                         for p in ("skos:closeMatch", "skos:relatedMatch") for m in c.get(p, [])]
                return f" ({'; '.join(parts)})" if parts else ""
            items = "".join(f'<li id="{esc(c["@id"].split("#", 1)[1])}"><code>{esc(c["skos:prefLabel"])}</code>'
                            + (f" — {esc(c['skos:definition'])}" if c.get("skos:definition") else "")
                            + matches(c) + "</li>"
                            for c in vals)
            lists.append(f'<h3 id="{esc(n["@id"].split("#", 1)[1])}">{esc(n["skos:prefLabel"])}</h3>'
                         f'<p>{esc(n["rdfs:comment"])}</p><ul>{items}</ul>')
    head = g[0]
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Data Initiatives Atlas vocabulary</title>
<link rel="alternate" type="application/ld+json" href="../vocab.jsonld">
<link rel="alternate" type="text/turtle" href="../vocab.ttl">
<style>
  body {{ font: 16px/1.5 system-ui, sans-serif; max-width: 52rem; margin: 0 auto; padding: 1rem; color: #1b1f24; background: #fff; overflow-wrap: break-word; }}
  code {{ font-size: .92em; }} dt {{ margin-top: .9rem; font-weight: 600; }} dd {{ margin: .2rem 0 0 0; }}
  .anchor {{ color: #5f6770; text-decoration: none; font-weight: 400; }} :target {{ background: #fff6cc; }}
  @media (prefers-color-scheme: dark) {{ body {{ color: #e6e8eb; background: #14171a; }} :target {{ background: #3a3420; }} a {{ color: #7fb0ff; }} .anchor {{ color: #9aa3ad; }} }}
  .skip {{ position: absolute; left: -999rem; }} .skip:focus {{ left: 1rem; top: .5rem; padding: .4rem .8rem; background: #fff; color: #0b57d0; border: 2px solid; }}
</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<main id="content" tabindex="-1">
<h1>Data Initiatives Atlas vocabulary</h1>
<p>{esc(head["rdfs:comment"])} Version {esc(str(head.get("owl:versionInfo") or ""))}. Namespace
<code>{esc(NS)}</code>. Machine-readable: <a href="../vocab.jsonld">JSON-LD</a>, <a href="../vocab.ttl">Turtle</a>.
Back to <a href="../">the Atlas</a>.</p>
{section("Classes: entity types", classes)}
{section("Relationship types", rels)}
{section("Other properties", props)}
<h2>Controlled values</h2>
{"".join(lists)}
</main>
</body>
</html>
"""


def write(site: Path, version: str | None = None) -> list[Path]:
    doc = build(version)
    out = [site / "vocab.jsonld", site / "vocab" / "index.html"]
    (site / "vocab").mkdir(parents=True, exist_ok=True)
    out[0].write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    out[1].write_text(page(doc), encoding="utf-8")
    try:
        import rdflib
        g = rdflib.Graph().parse(data=json.dumps(doc), format="json-ld")
        (site / "vocab.ttl").write_text(g.serialize(format="turtle"), encoding="utf-8")
        out.append(site / "vocab.ttl")
    except ImportError:
        print("build_vocab: rdflib is not installed; vocab.ttl not written")
    return out


if __name__ == "__main__":
    for p in write(REPO_ROOT / "site"):
        print(f"build_vocab: wrote {p.relative_to(REPO_ROOT)}")
