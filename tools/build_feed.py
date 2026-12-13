#!/usr/bin/env python3
"""site/feed.xml: an Atom feed of the entities most recently added to the Atlas (roadmap #1101).

Each entry links to the entity's static page (site/entity/<ID>.html, #1103). The dates come from git
(tools/git_dates.py); in a shallow clone there are none and the feed is not written.
"""
from __future__ import annotations

from pathlib import Path
from xml.sax.saxutils import escape

SITE_URL = "https://dalust.github.io/Data-Initiatives-Atlas/"
LIMIT = 60


def write(graph: dict, details_full: dict, site: Path, limit: int = LIMIT) -> Path | None:
    dn = details_full["nodes"]
    rows = [(dn[n["id"]]["added"], n) for n in graph["nodes"] if dn.get(n["id"], {}).get("added")]
    if not rows:
        return None
    rows.sort(key=lambda r: (r[0], r[1]["id"]), reverse=True)
    rows = rows[:limit]
    updated = rows[0][0] + "T00:00:00Z"
    entries = []
    for day, n in rows:
        url = SITE_URL + "entity/" + n["id"] + ".html"
        title = n.get("name_en") or n.get("label") or n["id"]
        summary = (dn.get(n["id"], {}).get("description") or "").strip()
        entries.append(
            "  <entry>\n"
            f"    <id>{escape(url)}</id>\n"
            f"    <title>{escape(title)}</title>\n"
            f'    <link rel="alternate" type="text/html" href="{escape(url)}"/>\n'
            f"    <updated>{day}T00:00:00Z</updated>\n"
            f"    <category term=\"{escape(n.get('type', ''))}\"/>\n"
            f"    <summary>{escape(summary)}</summary>\n"
            "  </entry>")
    feed = ('<?xml version="1.0" encoding="utf-8"?>\n'
            '<feed xmlns="http://www.w3.org/2005/Atom">\n'
            f"  <id>{SITE_URL}feed.xml</id>\n"
            "  <title>Data Initiatives Atlas: new entities</title>\n"
            f'  <link rel="self" href="{SITE_URL}feed.xml"/>\n'
            f'  <link rel="alternate" type="text/html" href="{SITE_URL}"/>\n'
            f"  <updated>{updated}</updated>\n"
            "  <author><name>Data Initiatives Atlas</name></author>\n"
            "  <rights>CC0 1.0</rights>\n"
            + "\n".join(entries) + "\n</feed>\n")
    out = site / "feed.xml"
    out.write_text(feed, encoding="utf-8")
    return out
