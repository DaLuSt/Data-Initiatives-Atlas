#!/usr/bin/env python3
"""Tests for "what's new" (roadmap #1101): git added dates and the Atom feed. No network.

    python tools/test_whats_new.py
"""
from __future__ import annotations

import re
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_feed  # noqa: E402
import git_dates  # noqa: E402

ATOM = "{http://www.w3.org/2005/Atom}"


class TestWhatsNew(unittest.TestCase):
    def test_added_dates_are_dates_or_absent(self):
        dates = git_dates.added_dates()
        for path, day in list(dates.items())[:200]:
            self.assertRegex(day, r"^\d{4}-\d{2}-\d{2}$", path)

    def test_the_feed_lists_the_newest_first_and_escapes(self):
        graph = {"nodes": [{"id": "A-1", "label": "Old <one>", "type": "act"},
                           {"id": "B-2", "label": "New & shiny", "type": "organisation"},
                           {"id": "C-3", "label": "Undated", "type": "act"}]}
        details = {"nodes": {"A-1": {"added": "2026-01-02", "description": "x"},
                             "B-2": {"added": "2026-12-13", "description": "y"}, "C-3": {}}}
        with tempfile.TemporaryDirectory() as tmp:
            out = build_feed.write(graph, details, Path(tmp))
            root = ET.parse(out).getroot()
            titles = [e.find(ATOM + "title").text for e in root.findall(ATOM + "entry")]
            self.assertEqual(titles, ["New & shiny", "Old <one>"])
            self.assertEqual(root.find(ATOM + "updated").text, "2026-12-13T00:00:00Z")
            self.assertTrue(root.find(ATOM + "entry").find(ATOM + "id").text.endswith("/entity/B-2.html"))

    def test_no_dates_no_feed(self):
        with tempfile.TemporaryDirectory() as tmp:
            self.assertIsNone(build_feed.write({"nodes": [{"id": "A", "label": "a"}]}, {"nodes": {"A": {}}}, Path(tmp)))

    def test_the_deploy_has_the_history_it_needs(self):
        text = (REPO_ROOT / ".github" / "workflows" / "pages.yml").read_text(encoding="utf-8")
        self.assertRegex(text, r"fetch-depth: 0")


if __name__ == "__main__":
    unittest.main()
