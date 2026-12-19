#!/usr/bin/env python3
"""Tests for tools/build_jsonld.py, the JSON-LD export (roadmap #512). No network.

    python tools/test_jsonld.py
"""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_graph  # noqa: E402
import build_jsonld as ld  # noqa: E402


class TestExport(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        payload, errors, _ = build_graph.build(strict_wikilinks=True)
        assert not errors, errors
        cls.graph, cls.details = payload["graph"], payload["details_full"]
        cls.doc = ld.build(cls.graph, cls.details)
        cls.by_id = {n["identifier"]: n for n in cls.doc["@graph"]}

    def test_official_identifiers(self):
        """Roadmap #1112: CELEX and ISO 3166 as PropertyValues, the ELI as sameAs."""
        gdpr = self.by_id["EU-GDPR"]
        self.assertIn({"@type": "PropertyValue", "propertyID": "CELEX", "value": "32016R0679"},
                      gdpr["atlas:externalIdentifier"])
        self.assertEqual(gdpr["sameAs"], "http://data.europa.eu/eli/reg/2016/679/oj")
        self.assertIn({"@type": "PropertyValue", "propertyID": "ISO 3166-1 alpha-2", "value": "NL"},
                      self.by_id["NL"]["atlas:externalIdentifier"])

    def test_one_node_per_entity_with_a_stable_uri(self):
        self.assertEqual(set(self.by_id), {n["id"] for n in self.graph["nodes"]})
        for i, n in self.by_id.items():
            self.assertEqual(n["@id"], "https://dalust.github.io/Data-Initiatives-Atlas/#" + i)

    def test_every_relationship_is_a_link_and_a_qualified_statement(self):
        rels = [e for e in self.graph["edges"] if e["class"] == "relationship"]
        links = sum(len(v) for n in self.doc["@graph"] for k, v in n.items()
                    if k.startswith("atlas:") and isinstance(v, list)
                    and k not in ("atlas:relationship", "atlas:externalIdentifier"))
        quals = sum(len(n.get("atlas:relationship", [])) for n in self.doc["@graph"])
        self.assertEqual(links, len(rels))
        self.assertEqual(quals, len(rels))

    def test_a_qualified_statement_keeps_provenance_evidence_and_dates(self):
        q = [r for r in self.by_id["ML"]["atlas:relationship"] if r["atlas:target"].endswith("#INTL-ECOWAS")]
        self.assertEqual(len(q), 1)
        self.assertEqual(q[0]["atlas:relationshipType"], "member-of")
        self.assertEqual(q[0]["atlas:provenance"], "fact")
        self.assertEqual(q[0]["endDate"], "2025-01-29")
        self.assertIn("no longer be members", q[0]["atlas:evidence"])

    def test_every_relationship_type_is_declared_as_a_link_in_the_context(self):
        ctx = self.doc["@context"]
        for t in {e["type"] for e in self.graph["edges"] if e["class"] == "relationship"}:
            self.assertEqual(ctx["atlas:" + t], {"@type": "@id"}, t)
        self.assertEqual(ctx["@vocab"], "https://schema.org/")

    def test_types_map_to_schema_org_and_keep_the_atlas_type(self):
        self.assertEqual(self.by_id["NL"]["@type"], ["Country", "atlas:country"])
        self.assertIn("Legislation", self.by_id["EU-GDPR"]["@type"])
        self.assertIn("atlas:regulation", self.by_id["EU-GDPR"]["@type"])

    def test_same_as_only_for_an_official_eli(self):
        """sameAs is used only for an act's European Legislation Identifier (roadmap #1112),
        never for a Wikidata or other match no source states."""
        same = {n["identifier"]: n["sameAs"] for n in self.doc["@graph"] if "sameAs" in n}
        self.assertTrue(same)
        for i, v in same.items():
            # An EU act's ELI from the Publications Office, or a national ELI from the official gazette.
            self.assertRegex(v, r"^https?://[^/]+/(.+/)?eli/", (i, v))
            self.assertEqual(v, self.details["nodes"][i]["identifiers"]["eli"], i)

    def test_written_file_is_json_and_names_the_release(self):
        with tempfile.TemporaryDirectory() as d:
            out = ld.write(self.graph, self.details, Path(d) / "atlas.jsonld")
            doc = json.loads(out.read_text(encoding="utf-8"))
        self.assertEqual(doc["@type"], "Dataset")
        self.assertEqual(doc["atlas:schemaVersion"], self.graph["release"]["schema_version"])


    def test_the_dataset_states_its_licence_and_commit(self):
        self.assertEqual(self.doc["license"], "https://creativecommons.org/publicdomain/zero/1.0/")
        commit = (self.graph.get("repository") or {}).get("commit")
        if commit:
            self.assertEqual(self.doc["atlas:sourceCommit"], commit)

    def test_citations_keep_the_date_the_source_was_read(self):
        cites = [c for n in self.doc["@graph"] for c in n.get("citation", [])]
        dated = [c for c in cites if c.get("atlas:accessed")]
        # 4,096 of 4,570 sources had an `accessed` date on 2026-12-13; most without are country-anchor sources.
        self.assertGreater(len(dated), len(cites) * 0.85)
        self.assertRegex(dated[0]["atlas:accessed"], r"^\d{4}-\d{2}-\d{2}")

if __name__ == "__main__":
    unittest.main(verbosity=2)
