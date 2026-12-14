#!/usr/bin/env python3
"""Write site/atlas.jsonld: the Atlas as JSON-LD (roadmap #512, decided 2026-12-04).

Built from the same payload as site/graph.json and site/details.json, so it never disagrees with
them. tools/build_graph.py calls `write()` after it writes those two files; it can also be run on
its own against files already built:

    python tools/build_jsonld.py            # builds the payload with tools/build_graph.py

What it contains
- One node per entity. Its `@id` is the entity's stable URI, the site's own deep link:
  https://dalust.github.io/Data-Initiatives-Atlas/#<ID>. IDs are never reused
  (metadata/metadata-schema.md), so the URI is stable for as long as the entity exists.
- schema.org terms where one fits (name, alternateName, description, startDate, endDate,
  citation), and an `atlas:` term for everything that is the Atlas's own (type, level, status,
  confidence, the relationship types). The `atlas:` terms are defined in
  metadata/relationship-types.md and metadata/schema.json.
- Every typed relationship twice: as a plain link on the source entity (`atlas:member-of`:
  [the target]) for anyone who wants triples, and as a qualified `atlas:relationship` node that
  keeps its provenance, confidence, evidence and dates.
- No `sameAs` links to Wikidata or elsewhere: none has been read from a source yet. When one is,
  it belongs in the entity file first, and this export will carry it.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE = REPO_ROOT / "site"
BASE = "https://dalust.github.io/Data-Initiatives-Atlas/"
ATLAS = BASE + "vocab#"

# The closest schema.org class for each Atlas type; the Atlas type itself is always given too.
SCHEMA_TYPE = {
    "country": "Country", "region": "AdministrativeArea", "organisation": "Organization",
    "act": "Legislation", "regulation": "Legislation", "directive": "Legislation",
    "decision": "Legislation", "subordinate-legislation": "Legislation", "agreement": "Legislation",
    "soft-law": "CreativeWork", "policy": "CreativeWork", "strategy": "CreativeWork",
    "framework": "CreativeWork", "standard": "CreativeWork", "publication": "CreativeWork",
    "platform": "WebSite", "domain": "DefinedTerm",
}


def uri(entity_id: str) -> str:
    return BASE + "#" + entity_id


def context(rel_types: list[str]) -> dict:
    ctx = {"@vocab": "https://schema.org/", "atlas": ATLAS}
    for t in rel_types:
        ctx["atlas:" + t] = {"@type": "@id"}
    for k in ("atlas:country", "atlas:target", "atlas:organisations", "atlas:successor",
              "atlas:previousVersion"):
        ctx[k] = {"@type": "@id"}
    return ctx


EXTERNAL_ID_NAMES = {"celex": "CELEX", "iso3166": "ISO 3166-1 alpha-2"}


def build(graph: dict, details: dict) -> dict:
    dn, de = details.get("nodes", {}), details.get("edges", {})
    ids = {n["id"] for n in graph["nodes"]}
    rel_types = sorted({e["type"] for e in graph["edges"] if e.get("class") == "relationship"})
    out_edges: dict[str, list[dict]] = {}
    for e in graph["edges"]:
        if e.get("class") != "relationship":
            continue
        out_edges.setdefault(e["source"], []).append(e)

    nodes = []
    for n in sorted(graph["nodes"], key=lambda x: x["id"]):
        d = dn.get(n["id"], {})
        node = {
            "@id": uri(n["id"]),
            "@type": [SCHEMA_TYPE.get(n["type"], "Thing"), "atlas:" + n["type"]],
            "identifier": n["id"],
            "name": n.get("label") or n["id"],
            "url": uri(n["id"]),
        }
        if n.get("aliases"):
            node["alternateName"] = n["aliases"]
        # Official identifiers other data uses (roadmap #1112, FAIR I3): CELEX and ISO 3166 as
        # PropertyValues, the ELI URI as sameAs. The Atlas ID stays in `identifier` as before.
        xids = d.get("identifiers") or {}
        if xids:
            node["atlas:externalIdentifier"] = [
                {"@type": "PropertyValue", "propertyID": EXTERNAL_ID_NAMES.get(k, k), "value": v}
                for k, v in sorted(xids.items()) if k != "eli"]
            if xids.get("eli"):
                node["sameAs"] = xids["eli"]
        if d.get("description"):
            node["description"] = d["description"]
        for k in ("level", "status"):
            if n.get(k):
                node["atlas:" + k] = n[k]
        for k in ("confidence", "coverage", "verification", "rank", "organisation_role"):
            if d.get(k):
                node["atlas:" + k.replace("organisation_role", "organisationRole")] = d[k]
        if d.get("last_verified"):
            node["atlas:lastVerified"] = d["last_verified"]
        if d.get("start_date"):
            node["startDate"] = d["start_date"]
        if d.get("end_date"):
            node["endDate"] = d["end_date"]
        if n.get("country") and n["country"] in ids:
            node["atlas:country"] = uri(n["country"])
        if d.get("successor") and d["successor"] in ids:
            node["atlas:successor"] = uri(d["successor"])
        if d.get("previous_version") and d["previous_version"] in ids:
            node["atlas:previousVersion"] = uri(d["previous_version"])
        if d.get("sources"):
            node["citation"] = [
                {k2: v for k2, v in (("@type", "CreativeWork"), ("name", s.get("title")),
                                     ("url", s.get("url")), ("publisher", s.get("publisher")),
                                     ("atlas:accessed", s.get("accessed")))
                 if v}
                for s in d["sources"]]
        quals = []
        for e in sorted(out_edges.get(n["id"], []), key=lambda x: (x["type"], x["target"])):
            node.setdefault("atlas:" + e["type"], []).append(uri(e["target"]))
            q = {"@type": "atlas:Relationship", "atlas:relationshipType": e["type"],
                 "atlas:target": uri(e["target"]), "atlas:provenance": e.get("provenance"),
                 "atlas:confidence": e.get("confidence")}
            ed = de.get(f'{e["source"]}|{e["target"]}|{e["type"]}', {})
            if ed.get("evidence"):
                q["atlas:evidence"] = ed["evidence"]
            if ed.get("valid_from"):
                q["startDate"] = ed["valid_from"]
            if ed.get("valid_until"):
                q["endDate"] = ed["valid_until"]
            quals.append({k: v for k, v in q.items() if v is not None})
        if quals:
            node["atlas:relationship"] = quals
        nodes.append(node)

    rel = graph.get("release") or {}
    doc = {
        "@context": context(rel_types),
        "@id": BASE,
        "@type": "Dataset",
        "name": "Data Initiatives Atlas",
        "description": ("A knowledge graph of data governance: legislation, organisations, strategies "
                        "and standards, with sourced relationships between them."),
        "url": BASE,
        "version": rel.get("data_release"),
        "atlas:schemaVersion": rel.get("schema_version"),
        "isBasedOn": "https://github.com/DaLuSt/Data-Initiatives-Atlas",
        "license": (graph.get("license") or {}).get("url"),
        "atlas:sourceCommit": (graph.get("repository") or {}).get("commit"),
        "@graph": nodes,
    }
    return {k: v for k, v in doc.items() if v is not None}


def write(graph: dict, details: dict, out: Path) -> Path:
    doc = build(graph, details)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    return out


def main() -> int:
    # details.json no longer carries sources and evidence (they are in site/entities/, roadmap
    # #1100), so the export is built from the full payload, not from the written files.
    sys.path.insert(0, str(REPO_ROOT / "tools"))
    import build_graph
    payload, errors, _ = build_graph.build()
    if errors:
        print("build_jsonld: the build has errors; run tools/build_graph.py", file=sys.stderr)
        return 1
    out = write(payload["graph"], payload["details_full"], SITE / "atlas.jsonld")
    print(f"build_jsonld: wrote {out.relative_to(REPO_ROOT)} ({out.stat().st_size / 1024:.0f} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
