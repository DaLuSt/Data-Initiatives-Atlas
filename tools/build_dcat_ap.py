#!/usr/bin/env python3
"""Write site/dcat-ap.jsonld: a DCAT-AP 3.0.1 description of the Atlas itself (roadmap #1111).

DCAT-AP is the EU application profile of W3C DCAT for describing public-sector datasets in data
portals (SEMIC, https://semiceu.github.io/DCAT-AP/releases/3.0.1/). This file describes the Atlas
as one catalogue holding one dataset, with one distribution per published data file, so that a
portal can harvest it. It does not describe the Atlas's entities (that is atlas.jsonld).

Decisions (owner, 2026-12-13): the project is the publisher and the owner is the creator; the
contact point is the repository's issues page; the description follows base DCAT-AP 3.0.1, and a
national profile is added when a portal is chosen; the themes are GOVE, JUST and TECH from the EU
Data Theme vocabulary.

Everything that changes (the release, the dates, the counts, the file sizes) is read from the
built files, so nothing here is typed by hand. tools/build_graph.py calls `write()` after it has
written graph.json, details.json and atlas.jsonld; it can also be run on its own:

    python tools/build_dcat_ap.py

Validate the result against SEMIC's SHACL shapes with tools/validate_dcat_ap.py. The same
description is also written as Turtle (dcat-ap.ttl), the form data.europa.eu harvests.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE = REPO_ROOT / "site"
BASE = "https://dalust.github.io/Data-Initiatives-Atlas/"
REPO = "https://github.com/DaLuSt/Data-Initiatives-Atlas"
SELF = BASE + "dcat-ap.jsonld"
NAL = "http://publications.europa.eu/resource/authority/"

PROFILE = "https://semiceu.github.io/DCAT-AP/releases/3.0.1/"
# English labels as served by the EU Vocabularies (publications.europa.eu, read 2026-12-13).
THEMES = {"GOVE": "Government and public sector", "JUST": "Justice, legal system and public safety",
          "TECH": "Science and technology"}
KEYWORDS = ["data governance", "data protection", "open data", "cybersecurity", "interoperability",
            "data spaces", "legislation", "public sector bodies", "knowledge graph"]
CC0 = NAL + "licence/CC0"
CREATOR = {"name": "Daan Steur", "homepage": "https://github.com/DaLuSt"}

# The data files, in the order a reader most likely wants them.
DISTRIBUTIONS = [
    ("graph.json", "The graph: entities and relationships",
     "Every entity with its type, level, scope and status, and every typed relationship, as JSON.",
     "JSON", "application/json"),
    ("details.json", "The details: descriptions, dates and confidence",
     "Each entity's description, dates, confidence and research depth, and each relationship's dates, "
     "as JSON keyed by entity ID. Each entity's sources, relationship evidence and research notes are in "
     "its own file, entities/<ID>.json.", "JSON", "application/json"),
    ("atlas.jsonld", "The whole Atlas as linked data",
     "Every entity and relationship as JSON-LD, with schema.org terms and the Atlas's own "
     "vocabulary; qualified relationships keep provenance, confidence, evidence and dates.",
     "JSON_LD", "application/ld+json"),
    ("atlas-entities.csv", "Entities as CSV",
     "One row per entity: ID, names, type, level, country, status, dates, confidence and research depth.",
     "CSV", "text/csv"),
    ("atlas-relationships.csv", "Relationships as CSV",
     "One row per typed relationship: source, target, type, provenance, confidence, dates and evidence.",
     "CSV", "text/csv"),
]

CONTEXT = {
    "dcat": "http://www.w3.org/ns/dcat#",
    "dct": "http://purl.org/dc/terms/",
    "dcatap": "http://data.europa.eu/r5r/",
    "foaf": "http://xmlns.com/foaf/0.1/",
    "vcard": "http://www.w3.org/2006/vcard/ns#",
    "skos": "http://www.w3.org/2004/02/skos/core#",
    "owl": "http://www.w3.org/2002/07/owl#",
    "xsd": "http://www.w3.org/2001/XMLSchema#",
}


# "Data is available for a few years, medium term planning" (EU planned-availability vocabulary).
AVAILABILITY = NAL + "planned-availability/AVAILABLE"


def first_release(changelog: Path = REPO_ROOT / "CHANGELOG.md") -> str | None:
    """The date of the first data release, from CHANGELOG.md (written by tools/release.py)."""
    if not changelog.exists():
        return None
    dates = re.findall(r"^## Data release \S+ — (\d{4}-\d{2}-\d{2})", changelog.read_text(encoding="utf-8"), re.M)
    return min(dates) if dates else None


def ref(u: str) -> dict:
    return {"@id": u}


def text(s: str) -> dict:
    return {"@value": s, "@language": "en"}


def typed(v, t: str) -> dict:
    return {"@value": str(v), "@type": "xsd:" + t}


def build(graph: dict, site: Path = SITE) -> dict:
    s = graph.get("stats") or {}
    rel = graph.get("release") or {}
    built = str(graph.get("generated_at", ""))[:10]
    released = rel.get("released")
    publisher = {
        "@id": SELF + "#publisher", "@type": "foaf:Agent",
        "foaf:name": "Data Initiatives Atlas", "foaf:homepage": ref(REPO),
    }
    creator = {
        "@id": SELF + "#creator", "@type": ["foaf:Agent", "foaf:Person"],
        "foaf:name": CREATOR["name"], "foaf:homepage": ref(CREATOR["homepage"]),
    }
    contact = {
        "@id": SELF + "#contact", "@type": "vcard:Kind",
        "vcard:fn": "Data Initiatives Atlas: issues and corrections",
        "vcard:hasURL": ref(REPO + "/issues"),
    }
    licence = {"@id": CC0, "@type": "dct:LicenseDocument"}

    dists = []
    for name, title, desc, ftype, media in DISTRIBUTIONS:
        d = {
            "@id": SELF + "#" + name.replace(".", "-"), "@type": "dcat:Distribution",
            "dct:title": text(title), "dct:description": text(desc),
            "dcat:accessURL": ref(BASE), "dcat:downloadURL": ref(BASE + name),
            "dct:format": ref(NAL + "file-type/" + ftype),
            "dcat:mediaType": ref("https://www.iana.org/assignments/media-types/" + media),
            "dct:license": ref(CC0),
            "dcatap:availability": ref(AVAILABILITY),
        }
        f = site / name
        if f.exists():
            d["dcat:byteSize"] = typed(f.stat().st_size, "nonNegativeInteger")
        if built:
            d["dct:modified"] = typed(built, "date")
        dists.append(d)

    description = (
        "An open knowledge graph of data governance: the laws, public bodies, standards, frameworks, "
        "strategies, platforms and data spaces that govern data across the United Nations, the "
        f"European Union and {s.get('countries', 'many')} countries and territories. "
        f"It holds {s.get('entities', 'its')} entities joined by {s.get('relationships', 'typed')} "
        "typed relationships; every entity cites the primary sources it was read from, and every "
        "relationship says whether it is a sourced fact or the Atlas's own interpretation.")
    dataset = {
        "@id": SELF + "#dataset", "@type": "dcat:Dataset",
        "dct:title": text("Data Initiatives Atlas"),
        "dct:description": text(description),
        "dct:identifier": BASE,
        "dcat:landingPage": ref(BASE),
        "dct:publisher": ref(publisher["@id"]),
        "dct:creator": ref(creator["@id"]),
        "dcat:contactPoint": ref(contact["@id"]),
        "dcat:keyword": [text(k) for k in KEYWORDS],
        "dcat:theme": [ref(NAL + "data-theme/" + t) for t in THEMES],
        "dct:language": ref(NAL + "language/ENG"),
        "dct:accessRights": ref(NAL + "access-right/PUBLIC"),
        "dcat:distribution": [ref(d["@id"]) for d in dists],
        "foaf:page": ref(REPO),
    }
    if rel.get("data_release"):
        dataset["dcat:version"] = rel["data_release"]
    if released:
        dataset["dct:issued"] = typed(released, "date")
    if built:
        dataset["dct:modified"] = typed(built, "date")

    catalogue = {
        "@id": SELF + "#catalogue", "@type": "dcat:Catalog",
        "dct:title": text("Data Initiatives Atlas"),
        "dct:description": text("The catalogue of the Data Initiatives Atlas: one dataset, the "
                                "Atlas itself, with its data files."),
        "dct:publisher": ref(publisher["@id"]),
        "foaf:homepage": ref(BASE),
        "dct:language": ref(NAL + "language/ENG"),
        "dct:license": ref(CC0),
        "dcat:themeTaxonomy": ref(NAL + "data-theme"),
        "dcat:dataset": ref(dataset["@id"]),
        "dct:conformsTo": ref(PROFILE),
        # In DCAT 3 a catalogue is also a dataset, so the EU validator's full check (with background
        # knowledge) applies the dataset's recommendations to it too; these three hold for both.
        "dcat:contactPoint": ref(contact["@id"]),
        "dcat:keyword": [text(k) for k in KEYWORDS],
        "dcat:theme": [ref(NAL + "data-theme/" + t) for t in THEMES],
    }
    if built:
        catalogue["dct:modified"] = typed(built, "date")
    first = first_release()
    if first:
        catalogue["dct:issued"] = typed(first, "date")

    # The classes of the resources referred to. A harvester that loads the EU vocabularies knows
    # them already; stating them here lets the file validate on its own against SEMIC's shapes.
    kinds = [{"@id": u, "@type": "foaf:Document"} for u in (BASE, REPO)]
    kinds.append({"@id": PROFILE, "@type": "dct:Standard",
                  "dct:title": text("DCAT-AP 3.0.1, the DCAT Application Profile for data portals in Europe")})
    kinds.append({"@id": NAL + "data-theme", "@type": "skos:ConceptScheme",
                  "dct:title": text("Data theme")})
    kinds += [{"@id": NAL + "data-theme/" + t, "@type": "skos:Concept", "skos:prefLabel": text(lbl),
               "skos:inScheme": ref(NAL + "data-theme")} for t, lbl in THEMES.items()]
    kinds.append({"@id": NAL + "language/ENG", "@type": "dct:LinguisticSystem"})
    kinds.append({"@id": NAL + "access-right/PUBLIC", "@type": "dct:RightsStatement"})
    kinds.append({"@id": AVAILABILITY, "@type": "skos:Concept", "skos:prefLabel": text("available"),
                  "skos:inScheme": ref(NAL + "planned-availability")})
    kinds += [{"@id": NAL + "file-type/" + f, "@type": "dct:MediaTypeOrExtent"}
              for f in sorted({d[3] for d in DISTRIBUTIONS})]
    kinds += [{"@id": "https://www.iana.org/assignments/media-types/" + m, "@type": "dct:MediaType"}
              for m in sorted({d[4] for d in DISTRIBUTIONS})]

    return {"@context": CONTEXT,
            "@graph": [catalogue, dataset, *dists, publisher, creator, contact, licence, *kinds]}


def write(graph: dict, out: Path) -> Path:
    doc = build(graph, out.parent)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write("\n")
    write_turtle(out)
    return out


def write_turtle(jsonld: Path) -> Path | None:
    """The same description as Turtle (dcat-ap.ttl), next to the JSON-LD.

    data.europa.eu harvests DCAT-AP as RDF/XML, N-Triples or Turtle, not JSON-LD (its data provider
    manual, "How to request harvesting", read 2026-12-13), so the harvesting endpoint is this file.
    Needs rdflib (validation/requirements.txt, installed in CI and for the Pages build); without it
    the Turtle file is skipped with a message.
    """
    try:
        import rdflib
    except ImportError:
        print("build_dcat_ap: rdflib is not installed; dcat-ap.ttl not written")
        return None
    g = rdflib.Graph().parse(str(jsonld), format="json-ld")
    for prefix, ns in CONTEXT.items():
        g.bind(prefix, rdflib.Namespace(ns))
    ttl = jsonld.with_suffix(".ttl")
    ttl.write_text(g.serialize(format="turtle"), encoding="utf-8")
    return ttl


def main() -> int:
    graph = json.loads((SITE / "graph.json").read_text(encoding="utf-8"))
    out = write(graph, SITE / "dcat-ap.jsonld")
    print(f"build_dcat_ap: wrote {out.relative_to(REPO_ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
