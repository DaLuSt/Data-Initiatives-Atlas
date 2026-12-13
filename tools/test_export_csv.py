#!/usr/bin/env python3
"""Tests for tools/export_csv.py and CITATION.cff (roadmap #1102). No network.

    python tools/test_export_csv.py
"""
from __future__ import annotations

import csv
import sys
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_graph  # noqa: E402
import export_csv  # noqa: E402


class TestCsv(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        payload, errors, _ = build_graph.build()
        assert not errors, errors
        cls.p = payload
        cls.tmp = tempfile.TemporaryDirectory()
        cls.ent, cls.rel = export_csv.write(payload["graph"], payload["details_full"], Path(cls.tmp.name))

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def rows(self, path):
        with open(path, encoding="utf-8-sig", newline="") as f:
            return list(csv.DictReader(f))

    def test_one_row_per_entity_and_per_relationship(self):
        self.assertEqual(len(self.rows(self.ent)), len(self.p["graph"]["nodes"]))
        rels = [e for e in self.p["graph"]["edges"] if e["class"] == "relationship"]
        self.assertEqual(len(self.rows(self.rel)), len(rels))

    def test_every_row_states_the_licence_and_evidence_is_kept(self):
        ents, rels = self.rows(self.ent), self.rows(self.rel)
        self.assertTrue(all(r["licence"].startswith("CC0 1.0") for r in ents + rels))
        self.assertGreater(sum(1 for r in rels if r["evidence"]), len(rels) * 0.9)

    def test_formula_cells_are_neutralised(self):
        self.assertEqual(export_csv._safe("=1+1"), "'=1+1")
        self.assertEqual(export_csv._safe("Act"), "Act")


class TestCitation(unittest.TestCase):
    def test_citation_file_is_valid_and_has_no_stale_version(self):
        import yaml
        c = yaml.safe_load((REPO_ROOT / "CITATION.cff").read_text(encoding="utf-8"))
        for k in ("cff-version", "message", "title", "authors", "license", "repository-code", "type"):
            self.assertIn(k, c)
        self.assertEqual(c["license"], "CC0-1.0")
        self.assertNotIn("version", c)   # each release is a tag; a version here would go stale

    def test_the_release_attaches_the_data(self):
        text = (REPO_ROOT / ".github" / "workflows" / "release-publish.yml").read_text(encoding="utf-8")
        self.assertIn("gh release upload", text)
        self.assertIn("atlas-entities.csv", text)


if __name__ == "__main__":
    unittest.main()
