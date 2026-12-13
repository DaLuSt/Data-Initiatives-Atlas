#!/usr/bin/env python3
"""Tests for tools/fair_assessment.py (roadmap #1108). No network: FAIR-Checker is replaced by a fake.

    python tools/test_fair_assessment.py
"""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import fair_assessment as fa  # noqa: E402


class TestAssessment(unittest.TestCase):
    def test_every_test_is_called_once(self):
        called = []
        scores = fa.assess(lambda code, url: called.append(code) or 2)
        self.assertEqual(called, fa.CODES)
        self.assertEqual(sum(scores.values()), 24)

    def test_a_row_round_trips_through_the_record(self):
        scores = dict(zip(fa.CODES, [2, 0, 1, 2, 2, 2, 1, 2, 0, 2, 2, 2]))
        row = fa.table_row("2026-12-13", scores)
        self.assertTrue(row.endswith("| 18/24 |"))
        self.assertEqual(fa.last_recorded("intro\n" + row + "\n"), scores)

    def test_the_last_run_of_the_same_tool_is_the_baseline(self):
        a = fa.table_row("2026-12-13", dict.fromkeys(fa.CODES, 1))
        b = fa.table_row("2027-01-03", dict.fromkeys(fa.CODES, 2))
        other = "| 2027-02-01 | F-UJI | " + " | ".join("0" * 12) + " | 0/24 |"
        self.assertEqual(fa.last_recorded("\n".join([a, b, other])), dict.fromkeys(fa.CODES, 2))

    def test_a_lower_score_is_reported_and_a_higher_one_is_not(self):
        before = dict.fromkeys(fa.CODES, 1)
        now = dict(before, F1B=0, I3=2)
        lower = fa.drops(before, now)
        self.assertEqual(len(lower), 1)
        self.assertIn("F1B (Persistent IDs): 1 -> 0", lower[0])

    def test_the_record_holds_a_baseline(self):
        text = (REPO_ROOT / "docs" / "fair-assessment.md").read_text(encoding="utf-8")
        self.assertIsNotNone(fa.last_recorded(text))
        for code, name, _ in fa.METRICS:
            self.assertIn(f"| {code} | {name} |", text)

    def test_the_workflow_compares_monthly_and_by_hand(self):
        import yaml
        wf = yaml.safe_load((REPO_ROOT / ".github" / "workflows" / "fair-assessment.yml").read_text(encoding="utf-8"))
        on = wf.get("on") or wf.get(True)
        self.assertIn("workflow_dispatch", on)
        self.assertIn("schedule", on)
        steps = " ".join(str(s.get("run", "")) for s in wf["jobs"]["assess"]["steps"])
        self.assertIn("tools/fair_assessment.py --compare", steps)
        self.assertEqual(wf["permissions"], {"contents": "read"})


if __name__ == "__main__":
    unittest.main()
