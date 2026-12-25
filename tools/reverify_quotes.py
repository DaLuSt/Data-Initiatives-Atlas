#!/usr/bin/env python3
"""Check an entity's quoted passages against its cited sources (roadmap #1096).

A complement to tools/reverify.py, which looks for an entity's identifiers and names: this tool
fetches every `sources[].url` again and looks for each passage the entity quotes in single quotes
('...', 20 characters or more) in the text of those pages. It is a read, not a verdict:

  * a source counts as read only if it answers 200 with real content (at least 1,500 characters
    and no bot-check, "access denied" or "request rejected" page);
  * a quote counts as found if its first 40 letters and digits appear on one of the pages
    (punctuation and quote marks are ignored, so a page that puts quote marks inside a phrase
    still matches);
  * an entity is CLEAN only when every source was read, it quotes at least one passage and every
    quote was found. CLEAN supports re-dating `last_verified` (docs/re-verification.md); anything
    else needs a person to read the pages.

It changes nothing.

    python tools/reverify_quotes.py organisations/se-scb.md legislation/es-ens.md
"""
from __future__ import annotations

import html
import re
from html.parser import HTMLParser
import subprocess
import sys
import unicodedata
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parent.parent
MIN_CHARS = 1500
# Looked for in the page's visible text (not its scripts, where Wikipedia, for one, names its captcha
# settings), except the marker of Cloudflare's challenge page, which only appears in the markup. The
# script /cdn-cgi/challenge-platform/scripts/... is not a sign of a block: Cloudflare adds it to
# ordinary pages that it serves in full.
BLOCK_TEXT = re.compile(r"verify you are human|access denied|request rejected|just a moment|complete the captcha|"
                        r"are you a robot|unusual traffic", re.I)
BLOCK_MARKUP = re.compile(r"_cf_chl_opt|/cdn-cgi/challenge-platform/h/", re.I)
QUOTE = re.compile(r"(?<![A-Za-z])'([^'\n]{20,}?)'(?![A-Za-z])")


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", html.unescape(s)).lower()
    return re.sub(r"\s+", " ", s)


def letters(s: str) -> str:
    """Letters, digits and single spaces only: "Factur-X , the" and "Factur-X, the" are the same."""
    return re.sub(r" +", " ", re.sub(r"[^\w ]", "", norm(s)))


class _TextOnly(HTMLParser):
    """Collects a page's text, leaving out what is inside <script> and <style>. The standard parser
    handles end tags such as `</script >` that a regular expression would miss."""

    SKIP = {"script", "style"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.depth = 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.depth += 1

    def handle_endtag(self, tag):
        if tag in self.SKIP and self.depth:
            self.depth -= 1

    def handle_data(self, data):
        if not self.depth:
            self.parts.append(data)


def decode(raw: bytes) -> str:
    """UTF-8 when the bytes are valid UTF-8; otherwise the encoding the page declares in its markup,
    or Windows-1252 (which covers Latin-1), as older official sites still use."""
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError:
        pass
    m = re.search(rb"charset=[\"']?([\w-]+)", raw[:5000], re.I)
    declared = m.group(1).decode("ascii") if m else "cp1252"
    if declared.lower() in ("utf-8", "utf8"):
        return raw.decode("utf-8", "replace")
    try:
        return raw.decode("cp1252" if declared.lower() == "iso-8859-1" else declared, "replace")
    except LookupError:
        return raw.decode("cp1252", "replace")


def page_text(raw: bytes) -> str:
    parser = _TextOnly()
    parser.feed(decode(raw))
    parser.close()
    return norm(" ".join(parser.parts))


def looks_blocked(raw: bytes, text: str) -> bool:
    if len(text) < MIN_CHARS:
        return True
    return bool(BLOCK_TEXT.search(text[:5000]) or BLOCK_MARKUP.search(raw[:200000].decode("utf-8", "replace")))


def quotes(entity_text: str) -> list[str]:
    found = []
    for m in QUOTE.finditer(entity_text):
        q = m.group(1)
        if not q.startswith("http") and q not in found:
            found.append(q)
    return found


def quote_found(quote: str, pages: str) -> bool:
    parts = [p for p in re.split(r"\.\.\.|…", quote) if len(p.strip()) >= 20] or [quote]
    return all(letters(p.strip())[:40] in pages for p in parts)


def frontmatter(text: str) -> dict:
    """The YAML between the opening `---` line and the next `---` line (a URL may contain `---`)."""
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    return (yaml.safe_load(m.group(1)) if m else None) or {}


def accept_headers(url: str) -> list[str]:
    """The EU Publications Office answers a CELEX address with an RDF record about the act, unless
    the request asks for the English text."""
    if url.startswith("https://publications.europa.eu/resource/"):
        return ["-H", "Accept: application/xhtml+xml;q=0.9,text/html", "-H", "Accept-Language: eng"]
    return []


def fetch(url: str) -> tuple[str, bytes]:
    r = subprocess.run(["curl", "-sL", "--compressed", "--max-time", "40", "-A", "Mozilla/5.0",
                        *accept_headers(url), "-w", "\n%{http_code}", url], capture_output=True)
    body, _, code = r.stdout.rpartition(b"\n")
    if body[:4] == b"%PDF":
        pdf = subprocess.run(["pdftotext", "-", "-"], input=body, capture_output=True).stdout
        body = pdf
    return code.decode() or "000", body


def check(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    fm = frontmatter(text)
    read, unread, pages = [], [], []
    for s in fm.get("sources") or []:
        code, raw = fetch(s["url"])
        t = page_text(raw)
        (unread if code != "200" or looks_blocked(raw, t) else read).append(s["url"])
        pages.append(letters(t))
    allp = " ".join(pages)
    qs = quotes(text)
    missing = [q for q in qs if not quote_found(q, allp)]
    clean = bool(read) and not unread and bool(qs) and not missing
    return {"id": fm.get("id"), "read": read, "unread": unread, "quotes": len(qs), "missing": missing, "clean": clean}


def main(argv: list[str]) -> int:
    for arg in argv:
        r = check((REPO_ROOT / arg) if not Path(arg).is_absolute() else Path(arg))
        print(f"{'CLEAN' if r['clean'] else 'READ '}  {r['id']}: {len(r['read'])} read, {len(r['unread'])} not read, "
              f"{r['quotes']} quotes, {len(r['missing'])} not found")
        for u in r["unread"]:
            print(f"    not read: {u}")
        for q in r["missing"]:
            print(f"    not found: {q[:120]}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
