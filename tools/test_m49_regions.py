#!/usr/bin/env python3
"""Tests for tools/m49_regions.py and the generated metadata/m49-regions.json. No network.

    python tools/test_m49_regions.py
"""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_graph  # noqa: E402
import m49_regions as m49  # noqa: E402

HEAD = ("<tr><th>Global Code</th><th>Global Name</th><th>Region Code</th><th>Region Name</th>"
        "<th>Sub-region Code</th><th>Sub-region Name</th><th>Intermediate Region Code</th>"
        "<th>Intermediate Region Name</th><th>Country or Area</th><th>M49 Code</th>"
        "<th>ISO-alpha2 Code</th><th>ISO-alpha3 Code</th></tr>")


def row(region, sub, inter, name, code, iso2, iso3):
    cells = ["001", "World", "", region, "", sub, "", inter, name, code, iso2, iso3]
    return "<tr>" + "".join(f"<td>{c}</td>" for c in cells) + "</tr>"


PAGE = ('<table id = "downloadTableEN" class="compact">' + HEAD +
        row("Europe", "Western Europe", "", "Netherlands (Kingdom of the)", "528", "NL", "NLD") +
        row("Africa", "Sub-Saharan Africa", "Western Africa", "C&ocirc;te d&#8217;Ivoire", "384", "CI", "CIV") +
        row("Europe", "Northern Europe", "", "Sark", "680", "", "") +
        "</table>" +
        '<table id = "downloadTableFR">' + HEAD + row("Europe", "x", "", "Pays-Bas", "528", "NL", "NLD") + "</table>")


class TestParse(unittest.TestCase):
    def test_reads_the_english_table_only_and_skips_rows_without_an_iso_code(self):
        rows = m49.parse(PAGE)
        self.assertEqual([r["iso2"] for r in rows], ["CI", "NL"])  # sorted; Sark has no ISO code
        nl = rows[1]
        self.assertEqual(nl["name"], "Netherlands (Kingdom of the)")
        self.assertEqual((nl["region"], nl["subregion"], nl["intermediate_region"]),
                         ("Europe", "Western Europe", None))

    def test_unescapes_names_and_keeps_the_intermediate_region(self):
        ci = m49.parse(PAGE)[0]
        self.assertEqual(ci["name"], "Côte d’Ivoire")
        self.assertEqual(ci["intermediate_region"], "Western Africa")

    def test_a_page_without_the_table_or_a_column_is_refused(self):
        with self.assertRaises(ValueError):
            m49.parse("<html>no table</html>")
        with self.assertRaises(ValueError):
            m49.parse('<table id="downloadTableEN"><tr><th>Region Name</th></tr></table>')

    def test_writes_the_file_and_then_reports_it_current(self):
        with tempfile.TemporaryDirectory() as d:
            html = Path(d) / "m49.html"
            html.write_text(PAGE, encoding="utf-8")
            out = Path(d) / "m49-regions.json"
            with mock.patch.object(m49, "OUT", out), mock.patch.object(m49, "REPO_ROOT", Path(d)):
                self.assertEqual(m49.main(["--html", str(html)]), 0)
                doc = json.loads(out.read_text(encoding="utf-8"))
                self.assertEqual(doc["url"], m49.URL)
                self.assertEqual(len(doc["countries"]), 2)
                self.assertEqual(m49.main(["--html", str(html), "--check"]), 0)


class TestGeneratedFile(unittest.TestCase):
    DOC = json.loads((REPO_ROOT / "metadata" / "m49-regions.json").read_text(encoding="utf-8"))
    # Country anchors that the M49 table does not list; each needs a reason here.
    NOT_IN_M49 = {"XK": "Kosovo has no M49 code or ISO-alpha2 code in the UN table",
                  "XS": "the Sahrawi Arab Democratic Republic (an AU member) has none either; owner decision 2026-12-03",
                  "TW": "Taiwan has an ISO code but no row in the UN M49 table; own-law rule, owner decision 2026-12-19"}

    def test_it_names_its_source(self):
        self.assertEqual(self.DOC["url"], m49.URL)
        self.assertIn("regenerate", self.DOC["generated_by"])
        self.assertEqual(self.DOC["region_order"], m49.REGION_ORDER)

    def test_every_country_anchor_has_a_region_or_a_stated_reason(self):
        by_iso = {r["iso2"]: r for r in self.DOC["countries"]}
        anchors = sorted(p.parent.name.upper() for p in (REPO_ROOT / "countries").glob("*/index.md"))
        self.assertGreater(len(anchors), 190)
        for code in anchors:
            if code in self.NOT_IN_M49:
                self.assertNotIn(code, by_iso, f"{code} is now in the M49 table: drop it from NOT_IN_M49")
                continue
            self.assertIn(code, by_iso, f"{code} has no M49 row")
            self.assertIn(by_iso[code]["region"], m49.REGION_ORDER, code)
            self.assertTrue(by_iso[code]["subregion"], code)

    def test_build_graph_puts_the_region_on_the_country_facet(self):
        loaded = build_graph.load_m49()
        self.assertEqual(loaded["NL"]["region"], "Europe")
        self.assertNotIn("XK", loaded)
        self.assertEqual(build_graph.load_m49(REPO_ROOT / "no-such-file.json"), {})


if __name__ == "__main__":
    unittest.main(verbosity=2)
