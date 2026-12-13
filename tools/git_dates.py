#!/usr/bin/env python3
"""The date each entity file was added to the repository, from git history (roadmap #1101).

Used for "what's new": the List view's Added column and the Atom feed of new entities. A shallow
clone does not have the history, so there it returns nothing and the build simply leaves the dates
out; the Pages and release workflows check out the full history (fetch-depth: 0). A file that was
moved counts from when it arrived at its current path.
"""
from __future__ import annotations

import subprocess
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def added_dates(repo: Path = REPO_ROOT) -> dict[str, str]:
    """{repository-relative path: YYYY-MM-DD it was first added}; {} without full history."""
    try:
        shallow = subprocess.run(["git", "rev-parse", "--is-shallow-repository"], cwd=repo,
                                 capture_output=True, text=True, timeout=30)
        if shallow.returncode != 0 or shallow.stdout.strip() != "false":
            return {}
        log = subprocess.run(["git", "log", "--diff-filter=A", "--no-renames", "--format=%x00%cs",
                              "--name-only", "--", "*.md"], cwd=repo, capture_output=True, text=True,
                             timeout=120)
    except (OSError, subprocess.SubprocessError):
        return {}
    if log.returncode != 0:
        return {}
    dates: dict[str, str] = {}
    current = None
    for line in log.stdout.splitlines():
        if line.startswith("\x00"):
            current = line[1:].strip()
        elif line.strip() and current:
            dates[line.strip()] = current   # log runs newest first, so the oldest add wins
    return dates
