#!/usr/bin/env python3
"""Tests for tools/build_vocab.py, the atlas: vocabulary (roadmap #1109). No network.

    python tools/test_vocab.py
"""
from __future__ import annotations

import json
import re
import sys
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_graph  # noqa: E402
import build_jsonld  # noqa: E402
import build_vocab as bv  # noqa: E402


class TestVocabulary(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        payload, errors, _ = build_graph.build()
        assert not errors, errors
        cls.ld = build_jsonld.build(payload["graph"], payload["details_full"])
        cls.doc = bv.build("test")
        cls.defined = {n["@id"].split("#", 1)[1] for n in cls.doc["@graph"] if "#" in n["@id"]}

    def test_every_atlas_term_the_export_uses_is_defined(self):
        text = json.dumps(self.ld)
        used = set(re.findall(r'"atlas:([A-Za-z-]+)"', text)) | {k.split(":", 1)[1] for k in self.ld["@context"] if k.startswith("atlas:")}
        self.assertEqual(used - self.defined, set())

    def test_every_type_and_relationship_type_has_a_definition_from_the_repository(self):
        by_id = {n["@id"]: n for n in self.doc["@graph"]}
        schema = json.loads((REPO_ROOT / "metadata" / "schema.json").read_text(encoding="utf-8"))
        for t in schema["types"] + schema["relationship_types"]:
            comment = by_id[bv.NS + t]["rdfs:comment"]
            self.assertFalse(comment.startswith("An Atlas"), t)

    def test_the_page_has_an_anchor_for_every_term(self):
        page = bv.page(self.doc)
        for term in self.defined:
            self.assertIn(f'id="{term}"', page, term)
        self.assertNotIn("<script", page)

    def test_the_files_are_written(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = bv.write(Path(tmp), "test")
            self.assertTrue((Path(tmp) / "vocab" / "index.html").is_file())
            self.assertTrue((Path(tmp) / "vocab.jsonld").is_file())
            self.assertEqual(len(out) >= 2, True)

    def test_the_namespace_is_the_one_the_export_uses(self):
        self.assertEqual(self.ld["@context"]["atlas"], bv.NS)


    def test_the_domains_are_a_concept_scheme_with_checked_eurovoc_matches(self):
        g = self.doc["@graph"] if hasattr(self, "doc") else bv.build()["@graph"]
        doms = [n for n in g if n.get("skos:inScheme", {}).get("@id") == bv.NS + "domains"]
        self.assertEqual(len(doms), len(bv.domain_concepts()))
        by = {n["skos:notation"]: n for n in doms}
        self.assertEqual(by["DOMAIN-EDUCATION"]["skos:closeMatch"], [{"@id": bv.EUROVOC + "668"}])
        self.assertNotIn("skos:closeMatch", by["DOMAIN-GOVERNMENT"])  # same label, different meaning
        for n in doms:
            self.assertTrue(n["@id"].startswith(bv.SITE), n["@id"])

    def test_external_matches_use_only_checked_terms(self):
        for n in self.doc["@graph"]:
            for pred in ("rdfs:subClassOf", "skos:closeMatch", "skos:relatedMatch"):
                for m in n.get(pred, []):
                    self.assertIn(m["@id"], bv.VERIFIED_EXTERNAL, n["@id"])
        by_id = {n["@id"]: n for n in self.doc["@graph"]}
        self.assertIn({"@id": bv.ELI + "transposes"}, by_id[bv.NS + "implements-requirement-from"]["skos:closeMatch"])

if __name__ == "__main__":
    unittest.main()
