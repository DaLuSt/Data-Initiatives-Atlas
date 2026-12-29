#!/usr/bin/env python3
"""Tests for tools/build_entities.py: the per-entity files and the notes renderer (roadmaps #1090, #1100, #1207).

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
    ENTITY_MAX = 40_000   # one entity file, gzipped; about twice the largest of 2026-12-24 (docs/performance.md)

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

    # The detail panel, its timeline and the hover card read an entity's own file, so that the site
    # does not have to load details.json for them (roadmap #1207).

    def _dates(self, i):
        n = self.p["details_full"]["nodes"].get(i) or {}
        return {k: n[k] for k in ("start_date", "end_date") if n.get(k)}

    def test_every_file_repeats_the_entitys_own_record(self):
        nodes, docs = self.p["details"]["nodes"], self.p["entities"]
        self.assertEqual(set(docs), {n["id"] for n in self.p["graph"]["nodes"]})
        for i, doc in docs.items():
            self.assertEqual(doc["details"], nodes[i], i)
            self.assertEqual(list(doc["details"]), list(nodes[i]), i)   # the same order of keys
            self.assertNotIn("sources", doc["details"], i)
            self.assertNotIn(None, doc["details"].values(), i)

    def test_a_country_has_the_dates_of_its_records(self):
        nodes, docs = self.p["graph"]["nodes"], self.p["entities"]
        countries = [n["id"] for n in nodes if n["type"] == "country"]
        self.assertGreater(len(countries), 190)
        for c in countries:
            want = {n["id"]: self._dates(n["id"]) for n in nodes
                    if n.get("country") == c and n["id"] != c and self._dates(n["id"])}
            self.assertEqual(docs[c].get("related_dates", {}), want, c)
        self.assertGreater(len(docs["NL"]["related_dates"]), 10)

    def test_another_entity_has_the_dates_of_its_amending_acts_and_its_successor(self):
        docs, full = self.p["entities"], self.p["details_full"]["nodes"]
        amends = [(e["source"], e["target"]) for e in self.p["graph"]["edges"]
                  if e["class"] == "relationship" and e["type"] == "amends"]
        found = {"amending act": 0, "successor": 0}
        for n in self.p["graph"]["nodes"]:
            i = n["id"]
            if n["type"] == "country":
                continue
            want = {}
            for src, tgt in amends:
                if tgt == i and self._dates(src):
                    want[src] = self._dates(src)
                    found["amending act"] += 1
            succ = full[i].get("successor")
            if succ and self._dates(succ):
                want[succ] = self._dates(succ)
                found["successor"] += 1
            self.assertEqual(docs[i].get("related_dates", {}), want, i)
        self.assertTrue(all(found.values()), found)

    def test_related_dates_hold_only_dates_and_are_sorted(self):
        import re
        with_dates = 0
        for i, doc in self.p["entities"].items():
            if "related_dates" not in doc:
                continue
            with_dates += 1
            rd = doc["related_dates"]
            self.assertTrue(rd, f"{i}: an empty related_dates should be left out")
            self.assertEqual(list(rd), sorted(rd), i)
            for other, dates in rd.items():
                self.assertTrue(dates, f"{i}: {other} has no date and should be left out")
                self.assertLessEqual(set(dates), {"start_date", "end_date"}, f"{i}: {other}")
                for v in dates.values():
                    self.assertTrue(isinstance(v, str) and re.match(r"\d{4}", v), f"{i}: {other}: {v!r}")
        self.assertGreater(with_dates, 100)

    def test_the_related_dates_rules_on_a_small_example(self):
        # Cases the real data may not have: a dated country anchor, an amending act that is only a
        # shared-context link, a record without dates.
        nodes = [{"id": "XX", "type": "country", "country": "XX"},
                 {"id": "XX-B", "type": "act", "country": "XX"}, {"id": "XX-A", "type": "act", "country": "XX"},
                 {"id": "XX-NONE", "type": "act", "country": "XX"}, {"id": "YY-C", "type": "act", "country": "YY"}]
        own = {"XX": {"start_date": "1900-01-01"},
               "XX-B": {"start_date": "2001-01-01", "end_date": "2002-01-01", "successor": "YY-C"},
               "XX-A": {"end_date": "2003-01-01", "rank": "ordinary", "successor": "XX-NONE"},
               "XX-NONE": {"confidence": "high"}, "YY-C": {"start_date": "2004-01-01"}}
        edges = [{"source": "XX-A", "target": "XX-B", "class": "relationship", "type": "amends"},
                 {"source": "XX-NONE", "target": "XX-B", "class": "relationship", "type": "amends"},
                 {"source": "XX-B", "target": "YY-C", "class": "relationship", "type": "related-to"},
                 {"source": "XX-A", "target": "YY-C", "class": "association", "field": "successor"},
                 {"source": "XX-A", "target": "XX", "class": "relationship", "type": "amends"}]
        _, docs = be.split({"nodes": own, "edges": {}}, {}, set(own), nodes, edges)
        b = {"start_date": "2001-01-01", "end_date": "2002-01-01"}
        self.assertEqual({i: d["related_dates"] for i, d in docs.items() if "related_dates" in d}, {
            "XX": {"XX-A": {"end_date": "2003-01-01"}, "XX-B": b},
            "XX-B": {"XX-A": {"end_date": "2003-01-01"}, "YY-C": {"start_date": "2004-01-01"}}})

    def test_every_entity_file_is_within_its_budget(self):
        import gzip, json
        for i, doc in self.p["entities"].items():
            raw = json.dumps(doc, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
            if len(raw) <= self.ENTITY_MAX:
                continue   # gzip would only make it smaller
            size = len(gzip.compress(raw, 6))
            self.assertLessEqual(size, self.ENTITY_MAX,
                                 f"entities/{i}.json is {size:,} bytes gzipped; budget {self.ENTITY_MAX:,}")

    def test_details_json_keeps_its_format(self):
        d = self.p["details"]
        self.assertEqual(set(d), {"generated_at", "license", "repository", "nodes", "edges"})
        described = sum(1 for n in d["nodes"].values() if n.get("description"))
        self.assertGreater(described, len(d["nodes"]) * 0.9)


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

    # ── accessibility of the static pages (issue #1290) ──

    def static_pages(self):
        import build_vocab
        for p in sorted((self.site / "entity").glob("*.html")):
            yield p.name, p.read_text(encoding="utf-8")
        yield "404.html", (self.site / "404.html").read_text(encoding="utf-8")
        yield "vocab", build_vocab.page(build_vocab.build("test"))

    def test_every_static_page_has_one_main_and_a_skip_link_to_it(self):
        for name, page in self.static_pages():
            self.assertEqual((page.count("<main "), page.count("</main>"), page.count('id="content"')), (1, 1, 1), name)
            body = page.split("<body>", 1)[1].lstrip()
            self.assertTrue(body.startswith('<a class="skip" href="#content">'), name)

    def test_headings_never_skip_a_level(self):
        import re
        for name, page in self.static_pages():
            levels = [int(x) for x in re.findall(r"<h([1-6])[ >]", page)]
            self.assertEqual(levels[0], 1, name)
            self.assertEqual(levels.count(1), 1, name)
            for a, b in zip(levels, levels[1:]):
                self.assertLessEqual(b, a + 1, f"{name}: h{a} is followed by h{b}")

    def test_every_evidence_has_its_own_name(self):
        import re
        for name, page in self.static_pages():
            names = re.findall(r"<summary>(.*?)</summary>", page)
            self.assertEqual(len(names), len(set(names)), name)
            for n in names:
                self.assertRegex(n, r'^Evidence<span class="vh"> for: .+</span>$')

    def test_the_colours_have_enough_contrast_in_both_modes(self):
        import re

        def lum(c):
            c = c.lstrip("#")
            c = "".join(x * 2 for x in c) if len(c) == 3 else c
            v = [int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)]
            v = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in v]
            return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]

        def contrast(a, b):
            hi, lo = sorted((lum(a), lum(b)), reverse=True)
            return (hi + .05) / (lo + .05)
        light, dark = be._PAGE_CSS.split("@media (prefers-color-scheme:dark)", 1)
        for mode, css, bg in (("light", light, "#fff"), ("dark", dark, "#14171a")):
            self.assertIn(f"background:{bg}", css)
            for sel in ("body", "a", ".meta", ".ev", "details summary"):
                m = re.search(r"(?:^|[}\s,{])" + re.escape(sel) + r"(?:,[^{]*)?\{[^}]*?(?<![-\w])color:(#[0-9a-f]+)", css)
                self.assertIsNotNone(m, f"{mode}: {sel} has no colour of its own")
                self.assertGreaterEqual(contrast(m.group(1), bg), 4.5, f"{mode}: {sel}")

    def test_the_page_not_found_works_at_any_depth(self):
        import re
        page = (self.site / "404.html").read_text(encoding="utf-8")
        self.assertIn('<html lang="en">', page)
        self.assertIn("noindex", page)
        for href in re.findall(r'href="([^"]+)"', page):
            self.assertTrue(href == "#content" or href.startswith("https://"), href)
        self.assertNotIn("404.html", (self.site / "sitemap.xml").read_text(encoding="utf-8"))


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
            self.assertNotIn("details", doc)
            self.assertNotIn("related_dates", doc)
            page = (site / "entity" / "OLD-1.html").read_text(encoding="utf-8")
            self.assertIn('href="NEW.html"', page)
            self.assertIn("noindex", page)
            self.assertNotIn("<b>x</b>", page)


if __name__ == "__main__":
    unittest.main()
