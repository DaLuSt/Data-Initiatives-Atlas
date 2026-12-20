#!/usr/bin/env python3
"""Tests for how the browser suite (tools/test_ui.mjs) is wired into CI.

The browser itself runs in the `browser` job of validate.yml; these tests only read files.

    python tools/test_browser_ci.py
"""

from __future__ import annotations

import re
import shutil
import subprocess
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SUITE = (REPO_ROOT / "tools" / "test_ui.mjs").read_text(encoding="utf-8")


class TestSuiteSource(unittest.TestCase):
    def test_it_parses(self):
        node = shutil.which("node")
        if not node:
            self.skipTest("node is not installed")
        r = subprocess.run([node, "--check", str(REPO_ROOT / "tools" / "test_ui.mjs")], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)

    def test_every_top_level_section_belongs_to_a_shard(self):
        # A bare `{` or a loop at the top level would run in both shards (or in neither, once
        # a shard is named), so each is gated by runs('desktop') or runs('rest').
        import re
        self.assertNotRegex(SUITE, r"(?m)^(\{|for \(const scheme)")
        self.assertEqual(len(re.findall(r"(?m)^if \(runs\('desktop'\)\)", SUITE)), 1)
        self.assertGreaterEqual(len(re.findall(r"(?m)^if \(runs\('rest'\)\)", SUITE)), 8)

    def test_it_uses_the_client_library_only(self):
        self.assertIn("from 'playwright-core'", SUITE)
        self.assertNotIn("from 'playwright'", SUITE)

    def test_a_crashing_section_is_a_failed_check_not_the_end_of_the_run(self):
        self.assertIn("function crash(", SUITE)
        self.assertGreaterEqual(SUITE.count("} catch (e) { crash("), 15)
        # Every block opened with try { has its catch: the braces balance (node --check) and
        # the two counts agree.
        # (pickLayout() has a try of its own, with a different catch: it adds the control's
        # state to the error, then rethrows into the section's crash().)
        helpers_with_a_try = SUITE.count("async function pickLayout")
        self.assertEqual(SUITE.count("\n  try {") - helpers_with_a_try, SUITE.count("} catch (e) { crash("))

    def test_a_stale_selector_fails_fast(self):
        self.assertIn("setDefaultTimeout(6000)", SUITE)

    def test_no_entity_count_is_frozen_in_the_suite(self):
        # 652 was the number of entities when the suite was written; the data moves on.
        code = "\n".join(l for l in SUITE.splitlines() if not l.lstrip().startswith(("//", "*", "/*")))
        self.assertNotRegex(code, r"(===|<|>)\s*(6[0-9]{2}|7[0-9]{2})\b")
        self.assertIn("g.stats.entities", SUITE)

    def test_it_knows_the_current_markup(self):
        self.assertNotIn(".d-sec h4", SUITE)          # the detail sections are h3 now
        self.assertNotIn('has-text("Wikilinks")', SUITE)  # the sidebar says "Mentions"
        self.assertIn("openFilter(", SUITE)           # collapsed filter groups are opened first

    def test_the_selectors_it_uses_exist_in_the_site(self):
        html = (REPO_ROOT / "site" / "index.html").read_text(encoding="utf-8")
        ids = set(re.findall(r"#([a-z][a-z0-9-]*)\b", SUITE))
        # Only ids that are written in the markup itself (the rest are built by app.js).
        static = {i for i in ids if f'id="{i}"' in html}
        for must in ("search", "view-atlas", "view-explorer", "layout-mode", "f-level", "f-provenance",
                     "f-confidence", "edge-classes", "stage-status", "detail-close"):
            self.assertIn(must, static, must)
        js = (REPO_ROOT / "site" / "app.js").read_text(encoding="utf-8")
        for i in ids:
            self.assertTrue(f'id="{i}"' in html or f'"{i}"' in js or f"'{i}'" in js or f"#{i}" in js or f'id="{i}' in js,
                            f"#{i} is used by the browser suite but appears nowhere in the site")


class TestWorkflow(unittest.TestCase):
    TEXT = (REPO_ROOT / ".github" / "workflows" / "validate.yml").read_text(encoding="utf-8")

    @classmethod
    def setUpClass(cls):
        import yaml
        cls.wf = yaml.safe_load(cls.TEXT)
        cls.on = cls.wf.get("on", cls.wf.get(True))   # YAML 1.1 reads a bare `on` as True
        cls.job = cls.wf["jobs"]["browser-shard"]
        cls.gate = cls.wf["jobs"]["browser"]
        cls.shell = "\n".join(s.get("run", "") for s in cls.job["steps"])

    def test_the_required_job_is_unchanged_and_the_browser_job_is_separate(self):
        self.assertIn("validate", self.wf["jobs"])
        self.assertNotIn("needs", self.wf["jobs"]["validate"])
        self.assertNotIn("needs", self.job)

    def test_the_required_browser_check_keeps_its_name_and_needs_both_halves(self):
        # The ruleset requires a check named "browser": that job waits for the shards, runs even
        # when one fails (always()), and passes only on "success".
        self.assertEqual(self.gate["needs"], "browser-shard")
        self.assertIn("always()", self.gate["if"])
        gate_shell = "\n".join(s.get("run", "") for s in self.gate["steps"])
        self.assertIn('test "$RESULT" = "success"', gate_shell)
        self.assertEqual(self.gate["steps"][0]["env"]["RESULT"], "${{ needs.browser-shard.result }}")
        self.assertNotIn("name", self.gate)   # a display name would rename the required check

    def test_each_half_runs_on_its_own_runner(self):
        self.assertEqual(self.job["strategy"]["matrix"]["shard"], ["desktop", "rest"])
        self.assertIs(self.job["strategy"]["fail-fast"], False)
        steps = [s for s in self.job["steps"] if "test_ui.mjs" in s.get("run", "")]
        self.assertEqual(steps[0]["env"]["UI_SHARD"], "${{ matrix.shard }}")

    def test_browser_tests_skip_pushes_to_main_and_run_nightly(self):
        for job in (self.job, self.gate):
            self.assertIn("github.event_name != 'push'", job["if"])
        self.assertNotIn("if", self.wf["jobs"]["validate"])   # validate still runs on every push
        self.assertIn("push", self.on)
        self.assertIn("pull_request", self.on)
        self.assertEqual(len(self.on["schedule"]), 1)

    def test_the_graph_is_built_before_the_site_is_served(self):
        self.assertLess(self.shell.index("build_graph.py"), self.shell.index("http.server"))

    def test_the_client_library_is_pinned_and_no_browser_is_downloaded(self):
        self.assertRegex(self.shell, r"playwright-core@\d+\.\d+\.\d+")
        self.assertNotIn("playwright install", self.shell)
        self.assertIn("google-chrome", self.shell)

    def test_axe_core_is_pinned_and_required(self):
        # The accessibility rules section (roadmap #497) skips locally without axe-core, so CI
        # must install a pinned version and set REQUIRE_AXE=1 to make a missing install fail.
        self.assertRegex(self.shell, r"axe-core@\d+\.\d+\.\d+")
        self.assertIn("REQUIRE_AXE=1", self.shell)

    def test_the_suite_is_run_against_the_local_server(self):
        self.assertIn("node tools/test_ui.mjs", self.shell)
        self.assertIn("--directory site", self.shell)
        self.assertIn("8765", self.shell)

    def test_it_has_a_time_limit_and_no_secrets(self):
        self.assertIn("timeout-minutes", self.job)
        self.assertIn("timeout-minutes", self.gate)
        self.assertNotIn("secrets.", self.TEXT)

    def test_the_workflow_still_only_reads(self):
        self.assertEqual(self.wf["permissions"], {"contents": "read"})

    def test_actions_are_current(self):
        for step in self.job["steps"]:
            if step.get("uses", "").startswith(("actions/checkout", "actions/setup-python")):
                # Pinned by commit with a "# vX.Y.Z" comment (roadmap #773); YAML drops the comment.
                self.assertRegex(self.TEXT, re.escape(step["uses"]) + r"\s+#\s+v[7-9]\.", step["uses"])

    def test_node_modules_is_ignored(self):
        self.assertIn("node_modules/", (REPO_ROOT / ".gitignore").read_text(encoding="utf-8"))


class TestEveryWorkflow(unittest.TestCase):
    """Roadmap #773: no job may run for GitHub's six-hour default when it hangs."""

    def test_every_job_has_a_time_limit(self):
        import yaml
        for path in sorted((REPO_ROOT / ".github" / "workflows").glob("*.yml")):
            wf = yaml.safe_load(path.read_text(encoding="utf-8"))
            for name, job in wf["jobs"].items():
                with self.subTest(workflow=path.name, job=name):
                    self.assertIn("timeout-minutes", job)
                    self.assertLessEqual(job["timeout-minutes"], 120)


if __name__ == "__main__":
    unittest.main()
