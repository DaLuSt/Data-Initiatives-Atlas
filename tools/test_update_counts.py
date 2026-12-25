#!/usr/bin/env python3
"""Tests for tools/update_counts.py (the headline numbers in README.md and .agent/state.yaml).

    python tools/test_update_counts.py
"""

from __future__ import annotations

import io
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import update_counts as uc  # noqa: E402

N = uc.numbers(
    {"entities": 801, "edges_total": 10002, "relationships": 1700, "associations": 3500, "wikilinks": 4802,
     "countries": 64, "regions": 1},
    countries_with_entities=30, unresolved_rows=55, candidates=4, queue=1,
    verification={"primary-source": 776, "unverified": 25})

README = """*Search, filter and explore 774 entities and 9,644 connections across sixty-three
countries — no install, no account.*

| **Entities** | 774 |
| **Connections** | 9,644 — of which **1,618** are typed relationships, each with its provenance |
| **Country scopes** | **63** — 28 with national entities beyond the anchor itself, the rest base anchors |
| **✅ Sourcing** | **All 774 entities are `verification: primary-source`** — every cited source has been opened, read and confirmed |

*Figures as of 2026-10-08. The live counts are always on the site itself.*

the primary source. **None of the 774 entities is still at this stage**, after
"""

STATE = """updated: "2026-10-09"
graph:
  entity_count: 774
  relationship_edges: 1618
  association_edges: 3407
  wikilink_edges: 4619
  edges_total: 9644
  countries: 63
  regions: 1

discovery:
  unresolved_rows_open: 62
  candidates_open: 9
  research_queue_items: 9
"""


class TestWords(unittest.TestCase):
    def test_the_numbers_the_readme_writes_out(self):
        self.assertEqual(uc.words(58), "fifty-eight")
        self.assertEqual(uc.words(63), "sixty-three")
        self.assertEqual(uc.words(70), "seventy")
        self.assertEqual(uc.words(100), "one hundred")
        self.assertEqual(uc.words(120), "one hundred and twenty")
        self.assertEqual(uc.words(7), "seven")
        self.assertEqual(uc.words(203), "two hundred and three")
        self.assertEqual(uc.words(200), "two hundred")

    def test_out_of_range_is_an_error_not_a_guess(self):
        with self.assertRaises(ValueError):
            uc.words(1000)

    def test_open_questions_counts_open_table_rows_only(self):
        text = ("| # | Question | Status | Noted |\n|---|---|---|---|\n| 1 | a | Open | x |\n"
                "| 22 | b \\| c | Open — next check 2027-03 | y |\n| 3 | Open data law | Declined (deliberate) | z |\n"
                "| C4 | d | Open: blocked | w |\n| C5 | e | Reference | w |\nnot | 3 | Open | a row\n")
        self.assertEqual(uc.open_questions(text), 3)


class TestPatchReadme(unittest.TestCase):
    def test_every_number_is_rewritten(self):
        out = uc.patch_readme(README, N, "2026-11-01")
        self.assertIn("801 entities and 10,002 connections across sixty-four\ncountries", out)
        self.assertIn("| **Entities** | 801 |", out)
        self.assertIn("| **Connections** | 10,002 — of which **1,700** are typed", out)
        self.assertIn("**64** — 30 with national entities", out)
        self.assertIn("**776 of 801 entities are `verification: primary-source`**", out)
        self.assertIn("the other **25** are not yet", out)
        self.assertIn("**None of the 801 entities is still at this stage**", out)
        self.assertIn("*Figures as of 2026-11-01.", out)
        self.assertNotIn("774", out)

    def test_nothing_else_changes(self):
        out = uc.patch_readme(README, N, None)
        self.assertIn("*Figures as of 2026-10-08.", out)
        self.assertEqual(out.count("\n"), README.count("\n"))

    def test_a_missing_pattern_is_an_error(self):
        with self.assertRaises(SystemExit):
            uc.patch_readme("nothing to see here\n", N, None)

    def test_all_primary_source_says_all(self):
        n = uc.numbers({"entities": 801, "edges_total": 1, "relationships": 1, "associations": 0, "wikilinks": 0,
                        "countries": 64, "regions": 1}, 30, 55, {"primary-source": 801})
        out = uc.patch_readme(README, n, None)
        self.assertIn("**All 801 entities are `verification: primary-source`** — every cited source", out)
        self.assertEqual(uc.patch_readme(out, n, None), out)

    def test_an_unverified_entity_stops_the_rewrite_when_the_readme_says_none(self):
        n = uc.numbers({"entities": 801, "edges_total": 1, "relationships": 1, "associations": 0, "wikilinks": 0,
                        "countries": 64, "regions": 1}, 30, 55, {"primary-source": 800, "unverified": 1})
        with self.assertRaises(SystemExit):
            uc.patch_readme(README + "No entity is `unverified` today.\n", n, None)

    def test_a_search_only_entity_stops_the_rewrite(self):
        n = uc.numbers({"entities": 801, "edges_total": 1, "relationships": 1, "associations": 0, "wikilinks": 0,
                        "countries": 64, "regions": 1}, 30, 55, {"primary-source": 800, "search-only": 1})
        with self.assertRaises(SystemExit):
            uc.patch_readme(README, n, None)

    def test_the_same_numbers_change_nothing(self):
        once = uc.patch_readme(README, N, None)
        self.assertEqual(uc.patch_readme(once, N, None), once)


class TestPatchState(unittest.TestCase):
    def test_every_field_is_rewritten(self):
        out = uc.patch_state(STATE, N, "2026-11-01")
        for line in ("entity_count: 801", "relationship_edges: 1700", "association_edges: 3500",
                     "wikilink_edges: 4802", "edges_total: 10002", "countries: 64", "regions: 1",
                     "unresolved_rows_open: 55", "candidates_open: 4",
                     "research_queue_items: 1", 'updated: "2026-11-01"'):
            self.assertIn(line, out)

    def test_the_date_is_left_alone_without_one(self):
        self.assertIn('updated: "2026-10-09"', uc.patch_state(STATE, N, None))

    def test_a_field_that_is_missing_is_an_error(self):
        with self.assertRaises(SystemExit):
            uc.patch_state(STATE.replace("regions: 1\n", ""), N, None)


class TestTheRepositoryIsReadyForARelease(unittest.TestCase):
    """The numbers change only in the release pull request (roadmap #1206)."""

    @classmethod
    def setUpClass(cls):
        cls.live = uc.current_numbers()  # builds the graph, so once for all of these

    def setUp(self):
        patcher = mock.patch.object(uc, "current_numbers", return_value=dict(self.live))
        patcher.start()
        self.addCleanup(patcher.stop)
        self.files = {p: p.read_text(encoding="utf-8") for p in (uc.README, uc.STATE)}

    def assert_unchanged(self):
        for path, text in self.files.items():
            self.assertEqual(path.read_text(encoding="utf-8"), text, path.name)

    def run_quietly(self, argv):
        out = io.StringIO()
        with redirect_stdout(out):
            code = uc.main(argv)
        return code, out.getvalue()

    def test_the_next_release_can_write_its_numbers(self):
        self.assertEqual(self.run_quietly(["--check"])[0], 0)
        self.assert_unchanged()

    def test_without_an_option_it_prints_the_live_numbers_and_writes_nothing(self):
        code, out = self.run_quietly([])
        self.assertEqual(code, 0)
        self.assertRegex(out, r"(?m)^entities: \d+$")
        self.assert_unchanged()

    def test_a_data_change_alone_does_not_fail_the_check(self):
        grown = dict(self.live)
        grown["entities"] += 5
        grown["primary_source"] += 5
        with mock.patch.object(uc, "current_numbers", return_value=grown):
            self.assertEqual(self.run_quietly(["--check"])[0], 0)

    def test_a_rewording_that_breaks_the_next_release_fails_the_check(self):
        readme = Path(self.enterContext(tempfile.TemporaryDirectory())) / "README.md"
        readme.write_text("no numbers here", encoding="utf-8")
        with mock.patch.object(uc, "README", readme):
            with self.assertRaises(SystemExit):
                self.run_quietly(["--check"])

    def test_release_writes_both_files(self):
        folder = Path(self.enterContext(tempfile.TemporaryDirectory()))
        readme, state = folder / "README.md", folder / "state.yaml"
        readme.write_text(README, encoding="utf-8")
        state.write_text(STATE, encoding="utf-8")
        with mock.patch.multiple(uc, README=readme, STATE=state, REPO_ROOT=folder,
                                 current_numbers=lambda: N):
            self.assertEqual(self.run_quietly(["--release"])[0], 0)
        self.assertIn("801", readme.read_text(encoding="utf-8"))
        self.assertIn("entity_count: 801", state.read_text(encoding="utf-8"))

    def test_the_release_workflow_writes_and_commits_them(self):
        text = (REPO_ROOT / ".github" / "workflows" / "release-pr.yml").read_text(encoding="utf-8")
        self.assertIn("python tools/update_counts.py --release", text)
        self.assertRegex(text, r"git add [^\n]*README\.md")
        self.assertLess(text.index("update_counts.py --release"), text.index("Validate the prepared release"))

    def test_the_check_is_in_the_shared_checks(self):
        checks = (REPO_ROOT / "tools" / "check_all.py").read_text(encoding="utf-8")
        self.assertIn('"tools/update_counts.py", "--check"', checks)
        self.assertIn("tools/test_update_counts.py", checks)


if __name__ == "__main__":
    unittest.main()
