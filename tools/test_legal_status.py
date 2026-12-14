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

    def test_the_workflow_runs_monthly_read_only(self):
        import yaml
        wf = yaml.safe_load((REPO_ROOT / ".github" / "workflows" / "legal-status.yml").read_text(encoding="utf-8"))
        on = wf.get("on") or wf.get(True)
        self.assertIn("schedule", on)
        self.assertEqual(wf["permissions"], {"contents": "read"})


if __name__ == "__main__":
    unittest.main()
