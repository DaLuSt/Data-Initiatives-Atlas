#!/usr/bin/env python3
"""One small file per entity, fetched when the entity is opened (roadmaps #1090, #1100, #1207).

`details.json` had grown to 84% of its 1 MB budget (docs/performance.md, 2026-12-13), mostly because
it carried every entity's sources and every relationship's evidence. Those are only read when a
visitor opens an entity, so they move here:

    site/entities/<ID>.json = {
        "id": ...,
        "sources": [...],                         # title, url, publisher, accessed
        "evidence": {"SRC|TGT|type": "...", ...}, # every typed relationship touching the entity
        "notes_html": "...",                      # the Markdown body (research notes), rendered safely
        "details": {...},                         # the entity's own record in details.json, unchanged
        "related_dates": {"ID": {"start_date": "...", "end_date": "..."}, ...}
    }

`details.json` keeps what search and the list need (description, dates, confidence and the like, and
each relationship's dates), and the site fetches it only when one of those is used (roadmap #1207).
So that the detail panel, its timeline and the hover card do not need it, each entity file repeats
the entity's own record (`details`) and carries the dates of the other records its timeline shows
(`related_dates`):

- for a country, every other record of that country;
- for anything else, the acts recorded as amending it, and its successor.

A record without a date is left out, and so is `related_dates` when nothing is left. The JSON-LD
export is still built from the full payload.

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
TIMELINE_DATES = ("start_date", "end_date")


def related_dates(slim_nodes: dict[str, dict], nodes: list[dict], edges: list[dict]) -> dict[str, dict]:
    """{id: {other id: its start and end date}}: the dates of other records an entity's timeline shows."""
    of_country: dict[str, set[str]] = {}
    amended_by: dict[str, set[str]] = {}
    for n in nodes:
        if n.get("country"):
            of_country.setdefault(n["country"], set()).add(n["id"])
    for ed in edges:
        if ed.get("class") == "relationship" and ed.get("type") == "amends":
            amended_by.setdefault(ed["target"], set()).add(ed["source"])

    out = {}
    for n in nodes:
        i = n["id"]
        if n.get("type") == "country":
            others = of_country.get(i, set()) - {i}
        else:
            others = amended_by.get(i, set()) | {slim_nodes.get(i, {}).get("successor")}
        dates = {}
        for other in sorted(o for o in others if o):
            own = {k: slim_nodes[other][k] for k in TIMELINE_DATES if slim_nodes.get(other, {}).get(k)}
            if own:
                dates[other] = own
        if dates:
            out[i] = dates
    return out


def split(details: dict, bodies: dict[str, str], ids: set[str], nodes: list[dict],
          edges: list[dict]) -> tuple[dict, dict[str, dict]]:
    """(details.json without sources and evidence, {id: per-entity document}).

    `nodes` and `edges` are graph.json's lists: they hold each entity's type and country and the typed
    relationships, which `related_dates` needs."""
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

    dates = related_dates(slim_nodes, nodes, edges)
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
        doc["details"] = slim_nodes[i]
        if i in dates:
            doc["related_dates"] = dates[i]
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


# ── static pages for search engines (roadmap #1103) ────────────────────────────────────────────

SITE_URL = "https://dalust.github.io/Data-Initiatives-Atlas/"

# The static pages run no scripts; the JSON-LD block is data, which browsers do not execute.
PAGE_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'"
_PAGE_CSS = """
body{font:16px/1.5 system-ui,sans-serif;max-width:50rem;margin:0 auto;padding:1rem;color:#1b1f24;background:#fff;
overflow-wrap:break-word}
a{color:#0b57d0} .meta{color:#555} .chips span{display:inline-block;max-width:100%;box-sizing:border-box;border:1px solid #ccd;border-radius:1rem;
padding:0 .55rem;margin:0 .25rem .25rem 0;font-size:.85rem} h2{font-size:1.1rem;margin-top:1.6rem} h3{font-size:1rem}
li{margin:.25rem 0} details summary{cursor:pointer;color:#0b57d0;padding:.15rem 0} .ev{font-size:.9rem;color:#333}
table{border-collapse:collapse;font-size:.9rem} th,td{border:1px solid #ccd;padding:.2rem .4rem;text-align:left;vertical-align:top}
.table-wrap{overflow-x:auto} .open{display:inline-block;margin:.6rem 0;padding:.4rem .8rem;border:1px solid #0b57d0;border-radius:6px}
@media (prefers-color-scheme:dark){body{color:#e6e8eb;background:#14171a}a{color:#7fb0ff}.meta,.ev{color:#b9c0c8}
details summary{color:#7fb0ff}.chips span,th,td{border-color:#3a4048}.open{border-color:#7fb0ff}}
.skip{position:absolute;left:-999rem} .skip:focus{left:1rem;top:.5rem;padding:.4rem .8rem;background:#fff;color:#0b57d0;border:2px solid}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
"""
# The first thing a keyboard reaches on every static page, and what it jumps to (issue #1290).
SKIP_LINK = '<a class="skip" href="#content">Skip to content</a>'
MAIN_OPEN = '<main id="content" tabindex="-1">'


def _label(node: dict) -> str:
    return node.get("name_en") or node.get("label") or node["id"]


def page_html(node: dict, detail: dict, doc: dict, nodes: dict[str, dict], rel_out: list, rel_in: list,
              country_label: str | None) -> str:
    """One entity as a static HTML page: what a search engine indexes, with a link into the site."""
    e = html.escape
    i = node["id"]
    url = SITE_URL + "entity/" + i + ".html"
    title = _label(node)
    desc = (detail.get("description") or "").strip()
    official = node.get("label") if node.get("name_en") and node.get("label") != node.get("name_en") else None
    chips = [x for x in (node.get("type", "").replace("-", " "), node.get("level"), node.get("status"),
                         country_label) if x]
    ev = doc.get("evidence") or {}

    def rels(items, arrow):
        out = []
        others = {r["target"] if arrow == "→" else r["source"] for r in items}
        labels = [_label(nodes[o]) for o in others if o in nodes]
        for r in items:
            other = r["target"] if arrow == "→" else r["source"]
            key = f'{r["source"]}|{r["target"]}|{r.get("type", "")}'
            o = nodes.get(other)
            name = e(_label(o)) if o else e(other)
            link = f'<a href="{e(other)}.html">{name}</a>' if o else name
            text = ev.get(key)
            # Each "Evidence" gets its own accessible name: a page can have dozens (issue #1290).
            rel = e(r.get("type", ""))
            said = f"{name} ({e(other)})" if o and labels.count(_label(o)) > 1 else name
            what = f"this entity {rel} {said}" if arrow == "→" else f"{said} {rel} this entity"
            out.append(f'<li>{arrow} <code>{e(r.get("type", ""))}</code> {link}'
                       + (f'<details class="ev"><summary>Evidence<span class="vh"> for: {what}</span></summary>{e(text)}</details>' if text else "")
                       + "</li>")
        return "<ul>" + "".join(out) + "</ul>"

    srcs = "".join(
        "<li>" + (f'<a href="{e(s["url"])}" rel="noopener nofollow">{e(s.get("title") or s["url"])}</a>'
                  if str(s.get("url", "")).startswith(("http://", "https://")) else e(s.get("title") or ""))
        + (f' — {e(s["publisher"])}' if s.get("publisher") else "")
        + (f' (read {e(str(s["accessed"]))})' if s.get("accessed") else "") + "</li>"
        for s in doc.get("sources") or [])
    ld = {"@context": "https://schema.org", "@type": "Thing", "@id": SITE_URL + "#" + i, "url": url,
          "identifier": i, "name": title, "description": desc,
          "isPartOf": {"@type": "Dataset", "name": "Data Initiatives Atlas", "url": SITE_URL},
          "license": "https://creativecommons.org/publicdomain/zero/1.0/"}
    # Official identifiers (roadmap #1112): as PropertyValues and sameAs, and as a line on the page.
    xid = detail.get("identifiers") or {}
    pv = [{"@type": "PropertyValue", "propertyID": name, "value": xid[k]}
          for k, name in (("celex", "CELEX"), ("iso3166", "ISO 3166-1 alpha-2")) if xid.get(k)]
    if pv:
        ld["identifier"] = [i, *pv]
    if str(xid.get("eli", "")).startswith(("http://", "https://")):
        ld["sameAs"] = xid["eli"]
    id_parts = []
    if xid.get("celex"):
        id_parts.append(f'CELEX <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:{e(xid["celex"])}" '
                        f'rel="noopener">{e(xid["celex"])}</a>')
    if "sameAs" in ld:
        id_parts.append(f'ELI <a href="{e(xid["eli"])}" rel="noopener">{e(xid["eli"])}</a>')
    if xid.get("iso3166"):
        id_parts.append(f'ISO 3166-1 {e(xid["iso3166"])}')
    ids_html = f'<p class="meta">Identifiers: {" · ".join(id_parts)}</p>' if id_parts else ""
    notes = doc.get("notes_html") or ""
    # Buttons in the notes open entities inside the interactive site; on a static page they become links.
    notes = re.sub(r'<button class="rel-target" data-goto="([A-Za-z0-9_-]+)">(.*?)</button>',
                   r'<a href="\1.html">\2</a>', notes)
    # The interactive panel nests the notes one level deeper; here they sit directly under an h2.
    notes = notes.replace("<h4>", "<h3>").replace("</h4>", "</h3>")
    ld_json = json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c")
    chip_html = "".join(f"<span>{e(c)}</span>" for c in chips)
    official_html = f'<p class="meta">Official name: {e(official)}</p>' if official else ""
    out_html = f"<h2>Relationships from this entity</h2>{rels(rel_out, '→')}" if rel_out else ""
    in_html = f"<h2>Relationships to this entity</h2>{rels(rel_in, '←')}" if rel_in else ""
    src_html = f"<h2>Sources</h2><ul>{srcs}</ul>" if srcs else ""
    notes_block = f"<h2>Research notes</h2>{notes}" if notes else ""
    checked = e(str(detail.get("last_verified") or "—"))
    gh = e(node.get("path", ""))
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{PAGE_CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} | Data Initiatives Atlas</title>
<meta name="description" content="{e(desc[:300])}">
<link rel="canonical" href="{e(url)}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc[:300])}">
<meta property="og:url" content="{e(url)}">
<meta property="og:type" content="article">
<script type="application/ld+json">{ld_json}</script>
<style>{_PAGE_CSS}</style>
</head>
<body>
{SKIP_LINK}
<header><p class="meta"><a href="../">Data Initiatives Atlas</a> · <code>{e(i)}</code></p></header>
{MAIN_OPEN}
<h1>{e(title)}</h1>
{official_html}
<p class="chips">{chip_html}</p>
{ids_html}
<p>{e(desc)}</p>
<a class="open" href="../#{e(i)}">Open in the interactive Atlas →</a>
{out_html}
{in_html}
{src_html}
{notes_block}
</main>
<footer><p class="meta">Last checked {checked}. Open data under CC0 1.0.
<a href="https://github.com/DaLuSt/Data-Initiatives-Atlas/blob/main/{gh}">The entity file on GitHub</a>.</p></footer>
</body>
</html>
"""


def not_found_html() -> str:
    """site/404.html, which GitHub Pages shows for every address that does not exist (issue #1290).

    It is served at any depth, so its links are full addresses."""
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{PAGE_CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found | Data Initiatives Atlas</title>
<style>{_PAGE_CSS}</style>
</head>
<body>
{SKIP_LINK}
<header><p class="meta"><a href="{SITE_URL}">Data Initiatives Atlas</a></p></header>
{MAIN_OPEN}
<h1>Page not found</h1>
<p>There is no page at this address. It may have been mistyped, or the page may have moved.</p>
<ul>
<li><a href="{SITE_URL}#view=list">Search the list of laws, standards and organisations</a></li>
<li><a href="{SITE_URL}">Go to the start of the Atlas</a></li>
<li><a href="{SITE_URL}vocab/">Read the vocabulary</a></li>
</ul>
<p>Did a link bring you here? <a href="https://github.com/DaLuSt/Data-Initiatives-Atlas/issues">Report it on GitHub</a>.</p>
</main>
</body>
</html>
"""


def write_pages(graph: dict, details_full: dict, docs: dict[str, dict], site: Path) -> int:
    """site/entity/<ID>.html for every entity, plus site/404.html, site/sitemap.xml and site/robots.txt."""
    nodes = {n["id"]: n for n in graph["nodes"]}
    countries = {c["code"]: c["label"] for c in (graph.get("facets") or {}).get("countries", [])}
    out_rel: dict[str, list] = {}
    in_rel: dict[str, list] = {}
    for ed in graph["edges"]:
        if ed.get("class") == "relationship":
            out_rel.setdefault(ed["source"], []).append(ed)
            in_rel.setdefault(ed["target"], []).append(ed)
    out_dir = site / "entity"
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)
    urls = [(SITE_URL, None), (SITE_URL + "vocab/", None)]
    for i in sorted(nodes):
        n = nodes[i]
        d = details_full["nodes"].get(i, {})
        page = page_html(n, d, docs.get(i, {}), nodes, out_rel.get(i, []), in_rel.get(i, []),
                         countries.get(n.get("country")) if n.get("country") else None)
        (out_dir / f"{i}.html").write_text(page, encoding="utf-8")
        urls.append((SITE_URL + "entity/" + i + ".html", d.get("last_verified")))
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, lastmod in urls:
        sm.append("  <url><loc>" + html.escape(u) + "</loc>"
                  + (f"<lastmod>{html.escape(str(lastmod))}</lastmod>" if lastmod else "") + "</url>")
    sm.append("</urlset>")
    (site / "404.html").write_text(not_found_html(), encoding="utf-8")
    (site / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    (site / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}sitemap.xml\n", encoding="utf-8")
    return len(nodes)


# ── retired IDs (roadmap #1110) ─────────────────────────────────────────────────────────────────

RETIRED_FILE = Path(__file__).resolve().parent.parent / "metadata" / "retired-ids.yaml"


def load_retired(path: Path = RETIRED_FILE) -> list[dict]:
    import yaml
    if not path.exists():
        return []
    data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    return list(data.get("retired") or [])


def retired_problems(retired: list[dict], live_ids: set[str]) -> list[str]:
    problems = []
    seen = set()
    for r in retired:
        i = r.get("id")
        if not i or not re.fullmatch(r"[A-Z0-9][A-Z0-9_-]*", str(i)):
            problems.append(f"retired entry without a valid id: {r!r}")
            continue
        if i in seen:
            problems.append(f"{i} is listed twice")
        seen.add(i)
        if i in live_ids:
            problems.append(f"{i} is retired but an entity uses it again (IDs are never reused)")
        if r.get("successor") and r["successor"] not in live_ids:
            problems.append(f"{i}: successor {r['successor']} is not an entity")
        if r.get("reason") not in ("merged", "withdrawn", "replaced"):
            problems.append(f"{i}: reason must be merged, withdrawn or replaced")
    return problems


def write_retired(retired: list[dict], nodes: dict[str, dict], site: Path) -> int:
    """A small page and file for each retired ID, so its address keeps answering."""
    e = html.escape
    for r in retired:
        i = str(r["id"])
        succ = r.get("successor")
        doc = {"id": i, "retired": str(r.get("retired") or ""), "reason": r.get("reason"),
               "successor": succ, "note": r.get("note")}
        (site / "entities").mkdir(parents=True, exist_ok=True)
        (site / "entities" / f"{i}.json").write_text(json.dumps(doc, ensure_ascii=False) + "\n", encoding="utf-8")
        go = (f'<p>Go to <a href="{e(succ)}.html">{e(_label(nodes[succ]))}</a> '
              f'(<a href="../#{e(succ)}">in the interactive Atlas</a>).</p>') if succ and succ in nodes else ""
        page = (f'<!doctype html><html lang="en"><head><meta charset="utf-8">'
                f'<meta http-equiv="Content-Security-Policy" content="{PAGE_CSP}">'
                f'<meta name="viewport" content="width=device-width, initial-scale=1">'
                f'<meta name="robots" content="noindex"><title>{e(i)} (retired) | Data Initiatives Atlas</title>'
                f'<style>{_PAGE_CSS}</style></head><body>'
                f'{SKIP_LINK}<header><p class="meta"><a href="../">Data Initiatives Atlas</a> · <code>{e(i)}</code></p></header>{MAIN_OPEN}'
                f'<h1>{e(i)} is no longer an entity</h1>'
                f'<p>It was {e(str(r.get("reason") or "retired"))} on {e(str(r.get("retired") or "an unrecorded date"))}.'
                f' {e(str(r.get("note") or ""))}</p>{go}</main></body></html>\n')
        (site / "entity").mkdir(parents=True, exist_ok=True)
        (site / "entity" / f"{i}.html").write_text(page, encoding="utf-8")
    return len(retired)
