#!/usr/bin/env python3
"""Tests for tools/build_entities.py: the per-entity files and the notes renderer (roadmaps #1090, #1100).

    python tools/test_entities.py
"""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_entities as be  # noqa: E402
import build_graph  # noqa: E402


class TestRenderer(unittest.TestCase):
    IDS = {"EU-GDPR", "NL"}

    def r(self, md):
        return be.render_notes(md, self.IDS)

    def test_markup_in_a_note_is_escaped(self):
        out = self.r('A <script>alert(1)</script> and <img src=x onerror=y> "quote"')
        self.assertNotIn("<script", out)
        self.assertNotIn("<img", out)
        self.assertIn("&lt;script&gt;", out)

    def test_only_http_links_become_links(self):
        out = self.r("[ok](https://example.org/a) and [bad](javascript:alert(1))")
        self.assertIn('<a href="https://example.org/a" rel="noopener nofollow">ok</a>', out)
        self.assertNotIn('href="javascript', out)

    def test_wikilinks_to_known_entities_become_buttons(self):
        out = self.r("See [[EU-GDPR]] and [[NOT-AN-ENTITY]].")
        self.assertIn('<button class="rel-target" data-goto="EU-GDPR">EU-GDPR</button>', out)
        self.assertNotIn('data-goto="NOT-AN-ENTITY"', out)
        self.assertIn("NOT-AN-ENTITY", out)

    def test_structure(self):
        out = self.r("# Title\n\n## Description\n\nOne\nline.\n\n- **a** item\n  continued\n- `code`\n\n| A | B |\n|---|---|\n| 1 | 2 |\n")
        self.assertNotIn("Title", out)
        self.assertIn("<h4>Description</h4>", out)
        self.assertIn("<p>One line.</p>", out)
        self.assertIn("<li><strong>a</strong> item continued</li>", out)
        self.assertIn("<code>code</code>", out)
        self.assertIn("<th>A</th>", out)
        self.assertIn("<td>2</td>", out)
        self.assertNotIn("---", out)


class TestContentSecurityPolicy(unittest.TestCase):
    """The site's pages declare a strict policy: no inline or outside scripts."""

    def test_the_main_page_runs_only_its_own_scripts(self):
        import re
        html = (REPO_ROOT / "site" / "index.html").read_text(encoding="utf-8")
        m = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)"', html)
        self.assertIsNotNone(m, "site/index.html has no Content-Security-Policy meta")
        rules = dict((d.strip().split(" ", 1) + [""])[:2] for d in m.group(1).split(";") if d.strip())
        self.assertEqual(rules.get("script-src"), "'self'")
        self.assertEqual(rules.get("default-src"), "'none'")
        self.assertEqual(rules.get("object-src"), "'none'")
        self.assertEqual(rules.get("base-uri"), "'none'")
        self.assertLess(html.index("Content-Security-Policy"), html.index("<script"))
        self.assertIsNone(re.search(r'\son[a-z]+="', html), "an inline event handler would need unsafe-inline")

    def test_static_pages_carry_a_policy_without_scripts(self):
        self.assertNotIn("script-src", be.PAGE_CSP)
        self.assertIn("default-src 'none'", be.PAGE_CSP)


class TestSplit(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        payload, errors, _ = build_graph.build()
        assert not errors, errors
        cls.p = payload

    def test_details_keeps_no_sources_or_evidence(self):
        d = self.p["details"]
        self.assertFalse(any("sources" in n for n in d["nodes"].values()))
        self.assertFalse(any("evidence" in e for e in d["edges"].values()))
        self.assertTrue(any("description" in n for n in d["nodes"].values()))

    def test_every_entity_has_a_file_with_its_sources_and_evidence(self):
        full, docs = self.p["details_full"], self.p["entities"]
        self.assertEqual(set(docs), set(full["nodes"]))
        for i, n in full["nodes"].items():
            self.assertEqual(docs[i].get("sources"), n.get("sources"), i)
        for key, ed in full["edges"].items():
            if ed.get("evidence"):
                src, tgt, _ = key.split("|", 2)
                self.assertEqual(docs[src]["evidence"][key], ed["evidence"])
                self.assertEqual(docs[tgt]["evidence"][key], ed["evidence"])

    def test_research_notes_are_there(self):
        docs = self.p["entities"]
        self.assertGreater(sum(1 for d in docs.values() if d.get("notes_html")), len(docs) * 0.9)
        self.assertIn("<h4>", docs["EU-GDPR"]["notes_html"])


class TestPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        import tempfile
        payload, errors, _ = build_graph.build()
        assert not errors, errors
        cls.tmp = tempfile.TemporaryDirectory()
        cls.site = Path(cls.tmp.name)
        cls.n = be.write_pages(payload["graph"], payload["details_full"], payload["entities"], cls.site)
        cls.ids = {n["id"] for n in payload["graph"]["nodes"]}

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_one_page_per_entity_with_its_canonical_address(self):
        self.assertEqual(self.n, len(self.ids))
        page = (self.site / "entity" / "EU-GDPR.html").read_text(encoding="utf-8")
        self.assertIn('<link rel="canonical" href="https://dalust.github.io/Data-Initiatives-Atlas/entity/EU-GDPR.html">', page)
        self.assertIn('href="../#EU-GDPR"', page)
        self.assertIn("<h2>Sources</h2>", page)
        self.assertNotIn("data-goto", page)

    def test_the_sitemap_lists_every_page_and_robots_points_to_it(self):
        sm = (self.site / "sitemap.xml").read_text(encoding="utf-8")
        self.assertEqual(sm.count("<loc>"), len(self.ids) + 2)
        self.assertIn("Sitemap: https://dalust.github.io/Data-Initiatives-Atlas/sitemap.xml",
                      (self.site / "robots.txt").read_text(encoding="utf-8"))

    def test_a_page_escapes_what_it_shows(self):
        node = {"id": "X-1", "label": "<b>x</b>", "type": "act"}
        out = be.page_html(node, {"description": 'a "b" <c>'}, {"sources": [{"title": "<t>", "url": "javascript:x"}]},
                           {}, [], [], None)
        self.assertNotIn("<b>x</b>", out)
        self.assertNotIn("<c>", out)
        self.assertNotIn('href="javascript', out)


class TestRetired(unittest.TestCase):
    def test_the_register_is_valid_and_no_retired_id_is_reused(self):
        payload, errors, _ = build_graph.build()
        assert not errors
        live = {n["id"] for n in payload["graph"]["nodes"]}
        self.assertEqual(be.retired_problems(be.load_retired(), live), [])

    def test_problems_are_found(self):
        live = {"NEW", "KEEP"}
        probs = be.retired_problems([{"id": "KEEP", "reason": "merged"},
                                     {"id": "OLD", "reason": "merged", "successor": "GONE"},
                                     {"id": "OLD2", "reason": "lost"}], live)
        self.assertEqual(len(probs), 3)

    def test_a_retired_id_gets_a_page_and_a_file(self):
        import json, tempfile
        with tempfile.TemporaryDirectory() as tmp:
            site = Path(tmp)
            be.write_retired([{"id": "OLD-1", "retired": "2027-01-05", "reason": "merged", "successor": "NEW",
                               "note": "<b>x</b>"}], {"NEW": {"id": "NEW", "label": "New one"}}, site)
            doc = json.loads((site / "entities" / "OLD-1.json").read_text(encoding="utf-8"))
            self.assertEqual(doc["successor"], "NEW")
            page = (site / "entity" / "OLD-1.html").read_text(encoding="utf-8")
            self.assertIn('href="NEW.html"', page)
            self.assertIn("noindex", page)
            self.assertNotIn("<b>x</b>", page)


if __name__ == "__main__":
    unittest.main()
