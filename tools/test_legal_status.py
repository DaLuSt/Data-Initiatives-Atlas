#!/usr/bin/env python3
"""Tests for tools/legal_status.py (roadmap #1092). No network: the official sources are faked.

    python tools/test_legal_status.py
"""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import legal_status as ls  # noqa: E402

GRAPH = {"nodes": [
    {"id": "EU-A", "type": "regulation", "status": "active"},
    {"id": "EU-B", "type": "directive", "status": "superseded"},
    {"id": "EU-C", "type": "regulation", "status": "adopted"},
    {"id": "EU-D", "type": "directive", "status": "active"},
    {"id": "EU-ORG", "type": "organisation", "status": "active"},
    {"id": "BR-X", "type": "act", "status": "active", "country": "BR"},
]}
DETAILS = {"nodes": {
    "EU-A": {"identifiers": {"celex": "32016R0679"}},
    "EU-B": {"identifiers": {"celex": "31995L0046"}},
    "EU-C": {"identifiers": {"celex": "32024R2847", "eli": "http://data.europa.eu/eli/reg/2024/2847/oj"}},
    # A CELEX number in the sources alone is not enough: it may be another act the source cites.
    "EU-D": {"sources": [{"url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679"}]},
    "EU-ORG": {"sources": [{"url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R1725"}]},
    "BR-X": {"sources": [{"url": "https://legis.senado.leg.br/norma/31566943"}]},
}}


class TestLegalStatus(unittest.TestCase):
    def test_candidates_are_eu_legal_instruments_and_senate_records(self):
        eu = ls.eu_candidates(GRAPH, DETAILS)
        self.assertEqual(eu, {"EU-A": "32016R0679", "EU-B": "31995L0046", "EU-C": "32024R2847"})
        self.assertEqual(ls.senado_candidates(GRAPH, DETAILS), {"BR-X": "31566943"})

    def test_a_repealed_act_still_active_in_the_atlas_is_reported(self):
        eu = ls.eu_candidates(GRAPH, DETAILS)
        found = {"32016R0679": {"in_force": False, "end": "2027-01-01"},
                 "31995L0046": {"in_force": False, "end": "2018-05-24"},
                 "32024R2847": {"in_force": True, "end": "9999-12-31"}}
        rows = ls.compare(GRAPH, eu, found, {"BR-X": "31566943"}, {"BR-X": True})
        self.assertEqual([r["id"] for r in rows], ["EU-A", "BR-X"])
        self.assertIn("not in force", rows[0]["official"])
        self.assertIn("revoked", rows[1]["official"])

    def test_agreement_and_unreadable_records(self):
        eu = {"EU-A": "32016R0679"}
        ok = ls.compare(GRAPH, eu, {"32016R0679": {"in_force": True, "end": None}}, {}, {})
        self.assertEqual(ok, [])
        unread = ls.compare(GRAPH, eu, {}, {"BR-X": "1"}, {"BR-X": None})
        self.assertEqual({r["official"] for r in unread}, {"not found", "could not be read"})
        self.assertIn("No disagreement", ls.report([], 1, 1))

    def newer(self, versions, sources=(), served=lambda url: True, status="active", published="2016-05-04"):
        graph = {"nodes": [{"id": "EU-A", "type": "regulation", "status": status}]}
        details = {"nodes": {"EU-A": {"sources": [{"url": u} for u in sources]}}}
        found = {"32016R0679": {"published": published, "versions": versions}}
        return ls.compare_versions(graph, details, {"EU-A": "32016R0679"}, found, "2027-01-02", served)

    def test_a_newer_consolidated_text_is_reported_until_it_is_cited(self):
        old, new = (ls.version_url("32016R0679", d) for d in ("2020-01-01", "2026-12-30"))
        versions = ["2016-05-04", "2020-01-01", "2026-12-30"]
        self.assertEqual(self.newer(versions, [old]),
                         [{"id": "EU-A", "celex": "32016R0679", "newer": "2026-12-30", "read": "2020-01-01"}])
        self.assertEqual(self.newer(versions, [old, new]), [])
        self.assertEqual(self.newer(versions)[0]["read"], None)  # amended, but only the original is cited
        self.assertEqual(self.newer(["2016-05-04"]), [])  # the first version is the act as published

    def test_another_acts_consolidated_text_does_not_count_as_read(self):
        other = ls.version_url("32018R1725", "2026-12-31")
        self.assertEqual(len(self.newer(["2016-05-04", "2020-01-01"], [other])), 1)

    def test_future_unserved_and_dead_versions_are_not_reported(self):
        self.assertEqual(self.newer(["2016-05-04", "2028-01-01"]), [])
        self.assertEqual(self.newer(["2016-05-04", "2018-05-25"], served=lambda url: False), [])
        self.assertEqual(self.newer(["2016-05-04", "2020-01-01"], status="superseded"), [])

    def test_the_newest_served_version_is_the_one_reported(self):
        rows = self.newer(["2016-05-04", "2020-01-01", "2021-01-01"], served=lambda url: "2021" not in url)
        self.assertEqual(rows[0]["newer"], "2020-01-01")

    def test_a_version_that_could_not_be_checked_is_listed_but_is_not_a_finding(self):
        rows = self.newer(["2016-05-04", "2020-01-01"], served=lambda url: None)
        self.assertIsNone(rows[0]["newer"])
        self.assertIn("could not be read", ls.report_versions(rows, 1))

    def test_the_report_links_the_new_text(self):
        text = ls.report_versions(self.newer(["2016-05-04", "2020-01-01"]), 1)
        self.assertIn("https://publications.europa.eu/resource/celex/02016R0679-20200101", text)
        self.assertIn("as published", text)
        self.assertIn("No newer text", ls.report_versions([], 1))

    def test_the_workflow_runs_monthly_read_only(self):
        import yaml
        wf = yaml.safe_load((REPO_ROOT / ".github" / "workflows" / "legal-status.yml").read_text(encoding="utf-8"))
        on = wf.get("on") or wf.get(True)
        self.assertIn("schedule", on)
        self.assertEqual(wf["permissions"], {"contents": "read"})


if __name__ == "__main__":
    unittest.main()
