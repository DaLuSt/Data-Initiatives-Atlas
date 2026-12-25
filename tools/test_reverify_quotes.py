#!/usr/bin/env python3
"""Tests for tools/reverify_quotes.py (roadmap #1096); offline."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import reverify_quotes as rq  # noqa: E402


class TestQuotes(unittest.TestCase):
    def test_single_quoted_passages_of_twenty_characters_or_more(self):
        text = "evidence: \"Read: 'The Agency is the national authority for data' and 'short one'.\" don't"
        self.assertEqual(rq.quotes(text), ["The Agency is the national authority for data"])

    def test_punctuation_and_inner_quote_marks_do_not_break_a_match(self):
        page = rq.letters(rq.page_text(b"<p>The ESS is the partnership between the &#39;National Statistical Institutes&#39;.</p>"))
        self.assertTrue(rq.quote_found("The ESS is the partnership between the National Statistical Institutes", page))
        self.assertFalse(rq.quote_found("A sentence that is not on the page at all", page))

    def test_script_and_style_are_left_out_even_with_spaced_end_tags(self):
        raw = b"<p>Kept text</p><script>var hidden = 1;</script ><style>.x{}</style\n><p>after</p>"
        text = rq.page_text(raw)
        self.assertIn("kept text", text)
        self.assertIn("after", text)
        self.assertNotIn("hidden", text)
        self.assertNotIn(".x", text)

    def test_frontmatter_survives_a_url_containing_three_dashes(self):
        text = '---\nid: X\nsources:\n  - url: "https://example.org/a---b"\n---\n# X\n'
        self.assertEqual(rq.frontmatter(text)["sources"][0]["url"], "https://example.org/a---b")

    def test_an_ellipsis_splits_a_quote(self):
        page = rq.letters("the first long part of a sentence here and much later the second long part appears")
        self.assertTrue(rq.quote_found("the first long part of a sentence ... the second long part appears", page))

    def test_a_space_before_a_comma_does_not_break_a_match(self):
        page = rq.letters(rq.page_text(b"<p>uses CII with <a>Factur-X</a> , the Franco-German standard</p>"))
        self.assertTrue(rq.quote_found("Factur-X, the Franco-German standard", page))

    def test_older_encodings_are_read(self):
        text = "Direcci\u00f3n General de la Polic\u00eda"
        for enc, meta in (("latin-1", ""), ("latin-1", '<meta charset="iso-8859-1">'), ("utf-8", "")):
            self.assertIn(text.lower(), rq.page_text((meta + text).encode(enc)))
        russian = "\u0411\u0435\u043b\u0430\u0440\u0443\u0441\u044c"
        self.assertIn(russian.lower(), rq.page_text(('<meta charset="windows-1251">' + russian).encode("cp1251")))
        self.assertIn("ab", rq.page_text(b'<meta charset="no-such-encoding">ab\xe9'))

    def test_short_or_bot_check_pages_do_not_count_as_read(self):
        self.assertTrue(rq.looks_blocked(b"<title>Request Rejected</title>", "request rejected"))
        long_text = "x" * 2000
        self.assertTrue(rq.looks_blocked(b"<div>Verify you are human</div>", "verify you are human " + long_text))
        self.assertFalse(rq.looks_blocked(b"<p>" + b"x" * 2000 + b"</p>", long_text))

    def test_the_publications_office_is_asked_for_the_text_not_the_record(self):
        # Without an Accept header a CELEX address answers with RDF about the act.
        h = rq.accept_headers("https://publications.europa.eu/resource/celex/52020JC0018")
        self.assertIn("Accept-Language: eng", h)
        self.assertTrue(any("application/xhtml+xml" in x for x in h))
        self.assertEqual(rq.accept_headers("https://example.org/resource/"), [])

    def test_cloudflares_background_script_is_not_a_block_but_its_challenge_page_is(self):
        body = b"<p>" + b"The page itself, served in full. " * 80 + b"</p>"
        script = b"<script>var u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=1'</script>"
        self.assertFalse(rq.looks_blocked(script + body, rq.page_text(script + body)))
        for marker in (b"<script>window._cf_chl_opt={}</script>",
                       b"<script src='/cdn-cgi/challenge-platform/h/g/orchestrate/chl_page/v1'></script>"):
            self.assertTrue(rq.looks_blocked(marker + body, rq.page_text(marker + body)))

    def test_a_captcha_setting_in_a_script_is_not_a_block(self):
        raw = b'<script>var wgConfirmEditCaptcha = 1;</script><p>' + b"y" * 2000 + b"</p>"
        self.assertFalse(rq.looks_blocked(raw, rq.page_text(raw)))
        challenge = b'<script src="/cdn-cgi/challenge-platform/h/b/orchestrate"></script><p>' + b"y" * 2000 + b"</p>"
        self.assertTrue(rq.looks_blocked(challenge, rq.page_text(challenge)))


if __name__ == "__main__":
    unittest.main()
