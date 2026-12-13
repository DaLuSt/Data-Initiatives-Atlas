#!/usr/bin/env python3
"""One small file per entity, fetched when the entity is opened (roadmaps #1090, #1100).

`details.json` had grown to 84% of its 1 MB budget (docs/performance.md, 2026-12-13), mostly because
it carried every entity's sources and every relationship's evidence. Those are only read when a
visitor opens an entity, so they move here:

    site/entities/<ID>.json = {
        "id": ...,
        "sources": [...],                         # title, url, publisher, accessed
        "evidence": {"SRC|TGT|type": "...", ...}, # every typed relationship touching the entity
        "notes_html": "..."                       # the Markdown body (research notes), rendered safely
    }

`details.json` keeps what the list, search and hover card need (description, dates, confidence and
the like, and each relationship's dates). The JSON-LD export is still built from the full payload.

The notes are rendered here, in Python, from a small Markdown subset (headings, paragraphs, bullet
lists, tables, **bold**, *italic*, `code`, [text](https://...) links and [[ID]] links). Everything is
HTML-escaped first, links are kept only for http(s) URLs, and [[ID]] becomes a button the site wires
to open that entity, so a note can never inject markup.
"""
from __future__ import annotations

import html
import json
import re
import shutil
from pathlib import Path

EVIDENCE_KEEP_IN_DETAILS = ("valid_from", "valid_until")


def split(details: dict, bodies: dict[str, str], ids: set[str]) -> tuple[dict, dict[str, dict]]:
    """(details.json without sources and evidence, {id: per-entity document})."""
    slim_nodes = {i: {k: v for k, v in n.items() if k != "sources"} for i, n in details["nodes"].items()}
    slim_edges = {}
    evidence_by_entity: dict[str, dict[str, str]] = {}
    for key, ed in details["edges"].items():
        rest = {k: v for k, v in ed.items() if k in EVIDENCE_KEEP_IN_DETAILS}
        if rest:
            slim_edges[key] = rest
        if ed.get("evidence"):
            src, tgt, _ = key.split("|", 2)
            for end in (src, tgt):
                evidence_by_entity.setdefault(end, {})[key] = ed["evidence"]
    slim = {k: v for k, v in details.items() if k not in ("nodes", "edges")}
    slim["nodes"], slim["edges"] = slim_nodes, slim_edges

    docs = {}
    for i in sorted(details["nodes"]):
        doc = {"id": i}
        if details["nodes"][i].get("sources"):
            doc["sources"] = details["nodes"][i]["sources"]
        if evidence_by_entity.get(i):
            doc["evidence"] = dict(sorted(evidence_by_entity[i].items()))
        notes = render_notes(bodies.get(i, ""), ids)
        if notes:
            doc["notes_html"] = notes
        docs[i] = doc
    return slim, docs


# ── a small, safe Markdown subset ──────────────────────────────────────────────────────────────

_WIKI = re.compile(r"\[\[([A-Za-z0-9][A-Za-z0-9_-]*)(?:\|([^\]]+))?\]\]")
_LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")
_AUTO = re.compile(r"&lt;(https?://[^\s&]+)&gt;")


def _inline(text: str, ids: set[str]) -> str:
    s = html.escape(text, quote=True)
    codes: list[str] = []

    def keep_code(m):
        codes.append("<code>" + m.group(1) + "</code>")
        return f"\x00{len(codes) - 1}\x00"
    s = re.sub(r"`([^`]+)`", keep_code, s)

    def wiki(m):
        target, label = m.group(1), m.group(2) or m.group(1)
        if target in ids:
            return f'<button class="rel-target" data-goto="{target}">{label}</button>'
        return label
    s = _WIKI.sub(wiki, s)
    s = _LINK.sub(lambda m: f'<a href="{m.group(2)}" rel="noopener nofollow">{m.group(1)}</a>', s)
    s = _AUTO.sub(lambda m: f'<a href="{m.group(1)}" rel="noopener nofollow">{m.group(1)}</a>', s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"<em>\1</em>", s)
    s = re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], s)
    return s


def render_notes(body: str, ids: set[str]) -> str:
    """The entity's Markdown body as HTML; the top-level `# Title` is dropped (the panel has it)."""
    out: list[str] = []
    para: list[str] = []
    items: list[str] = []
    rows: list[list[str]] = []

    def flush():
        if para:
            out.append("<p>" + _inline(" ".join(para), ids) + "</p>")
            para.clear()
        if items:
            out.append("<ul>" + "".join("<li>" + _inline(i, ids) + "</li>" for i in items) + "</ul>")
            items.clear()
        if rows:
            head, *rest = rows
            t = "<table><thead><tr>" + "".join("<th>" + _inline(c, ids) + "</th>" for c in head) + "</tr></thead>"
            t += "<tbody>" + "".join("<tr>" + "".join("<td>" + _inline(c, ids) + "</td>" for c in r) + "</tr>"
                                     for r in rest) + "</tbody></table>"
            out.append('<div class="table-wrap">' + t + "</div>")
            rows.clear()

    for raw in (body or "").splitlines():
        line = raw.rstrip()
        stripped = line.strip()
        if not stripped or stripped.startswith("<!--"):
            flush()
            continue
        h = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if h:
            flush()
            if len(h.group(1)) > 1:
                out.append("<h4>" + _inline(h.group(2), ids) + "</h4>")
            continue
        if stripped.startswith("|"):
            if para or items:
                flush()
            cells = [c.strip() for c in stripped.strip("|").split("|")]
            if not all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
                rows.append(cells)
            continue
        if rows:
            flush()
        b = re.match(r"^(\s*)[-*]\s+(.*)$", line)
        if b:
            if para:
                flush()
            items.append(b.group(2))
            continue
        if items and line.startswith(("  ", "\t")):
            items[-1] += " " + stripped
            continue
        if items:
            flush()
        if stripped.startswith(">"):
            stripped = stripped.lstrip("> ").strip()
        para.append(stripped)
    flush()
    return "".join(out)


def write(docs: dict[str, dict], out_dir: Path) -> int:
    """Write one file per entity into out_dir (emptied first, so a deleted entity leaves no file)."""
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)
    for i, doc in docs.items():
        with open(out_dir / f"{i}.json", "w", encoding="utf-8") as f:
            json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
            f.write("\n")
    return len(docs)
