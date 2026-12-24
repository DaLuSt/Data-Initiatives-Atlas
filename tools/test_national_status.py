#!/usr/bin/env python3
"""Tests for tools/national_status.py (roadmap #1092). No network: the databases' answers are faked,
with the fields and words they gave on 2026-12-24 for a law in force and a repealed one.

    python tools/test_national_status.py
"""
from __future__ import annotations

import json
import sys
import unittest
import urllib.error
from pathlib import Path
from unittest import mock

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import legal_status as ls  # noqa: E402
import national_status as ns  # noqa: E402


def answer(body, code: int = 200):
    return lambda *a, **k: (code, body if isinstance(body, str) else json.dumps(body))


def bwb(*ends: str) -> str:
    return "".join(f"<overheidbwb:geldigheidsperiode_einddatum>{e}</overheidbwb:geldigheidsperiode_einddatum>" for e in ends)


def sfs(*facts: tuple[str, str]) -> dict:
    return {"dokumentstatus": {"dokuppgift": {"uppgift": [{"kod": k, "text": v} for k, v in facts]}}}


def triples(**facts: str) -> dict:
    return {"results": {"bindings": [{"p": {"value": f"http://example.org/model#{k}"}, "o": {"value": v}}
                                     for k, v in facts.items()]}}


def boe(**changes: str) -> dict:
    return {"data": [{"estatus_derogacion": "N", "estatus_anulacion": "N", "vigencia_agotada": "N", **changes}]}


CH = "https://fedlex.data.admin.ch/vocabulary/enforcement-status/"
LU = "http://data.legilux.public.lu/resource/authority/inforce/"
# reader: (answer for a law in force, answer for an ended one)
ANSWERS = {
    ns.netherlands: (answer(bwb("2018-05-24", "9999-12-31")), answer(bwb("2016-01-01", "2018-05-24"))),
    ns.australia: (answer({"status": "InForce"}), answer({"status": "Repealed"})),
    ns.sweden: (answer(sfs(("omtryck", ""))), answer(sfs(("upphnr", "SFS 2018:218"), ("upphavd", "2018-05-25 00:00:00")))),
    ns.poland: (answer({"inForce": "IN_FORCE"}), answer({"inForce": "NOT_IN_FORCE", "status": "uchylony"})),
    ns.japan: (answer({"laws": [{"current_revision_info": {"repeal_status": "None"}}]}),
               answer({"laws": [{"current_revision_info": {"repeal_status": "Repeal"}}]})),
    ns.switzerland: (answer(triples(inForceStatus=CH + "0")),
                     answer(triples(inForceStatus=CH + "3", dateNoLongerInForce="2023-09-01"))),
    ns.luxembourg: (answer(triples(inForceStatus=LU + "in-force")), answer(triples(inForceStatus=LU + "no-longer-in-force"))),
    ns.united_kingdom: (answer("<title>Data Protection Act 2018</title>"),
                        answer("<title>Data Protection Act 1984 (repealed 1.3.2000)</title>")),
    ns.spain: (answer(boe()), answer(boe(estatus_derogacion="S", fecha_derogacion="20200729"))),
    ns.norway: (answer("<h1>Lov om behandling av personopplysninger</h1>"), answer("", 404)),
    ns.latvia: (answer("Statuss: Visi <b>Statuss:</b> Spēkā esošs"), answer("Statuss: Visi <b>Statuss:</b> Zaudējis spēku")),
    ns.denmark: (answer("<Status>Valid</Status>"), answer("<Status>Historic</Status>")),
    ns.austria: (answer("Gesamte Rechtsvorschrift für Datenschutzgesetz, Fassung vom 24.12.2026"), answer("", 404)),
}


class TestReaders(unittest.TestCase):
    def test_every_database_has_both_answers_here(self):
        self.assertEqual(set(ANSWERS), set(ns.READERS.values()))

    def test_in_force_and_ended(self):
        for reader, (live, ended) in ANSWERS.items():
            with self.subTest(reader.__name__):
                self.assertEqual(reader("1", live)[0], ns.IN_FORCE)
                self.assertEqual(reader("1", ended)[0], ns.ENDED)

    def test_a_failed_or_unexpected_answer_is_unread_never_in_force(self):
        for name, reader in ns.READERS.items():
            for body, code in (("", 0), ("", 403), ("", 500), ("<html>please wait</html>", 200), ("{}", 200)):
                if reader is ns.united_kingdom and body:
                    continue  # a page without a title is covered by the empty ones
                with self.subTest(name, code=code, body=body), mock.patch.dict(
                        ns.READERS, {name: lambda i, r=reader, b=body, c=code: r(i, answer(b, c))}):
                    if reader is ns.norway and code == 200:
                        continue  # any page Lovdata serves for a law's own address is that law
                    self.assertEqual(ns.read_one((name, "1"))[0], ns.UNREAD)

    def test_an_end_that_lies_ahead_is_not_an_end_yet(self):
        with mock.patch.object(ns, "today", lambda: "2026-12-24"):
            self.assertEqual(ns.netherlands("1", answer(bwb("2026-12-31")))[0], ns.IN_FORCE)
            self.assertEqual(ns.sweden("1", answer(sfs(("upphavd", "2027-01-01 00:00:00"))))[0], ns.IN_FORCE)
            self.assertEqual(ns.switzerland("1", answer(triples(inForceStatus=CH + "0", dateNoLongerInForce="2027-01-01")))[0],
                             ns.IN_FORCE)
            self.assertEqual(ns.spain("1", answer(boe(estatus_derogacion="S", fecha_derogacion="20270101")))[0], ns.IN_FORCE)

    def test_a_refusal_is_not_retried(self):
        calls = []

        def refuse(req, timeout):
            calls.append(req.full_url)
            raise urllib.error.HTTPError(req.full_url, 403, "Forbidden", {}, None)
        with mock.patch("urllib.request.urlopen", refuse), mock.patch("time.sleep"):
            self.assertEqual(ns.fetch("https://example.org/"), (403, ""))
        self.assertEqual(len(calls), 1)


class TestComparison(unittest.TestCase):
    GRAPH = {"nodes": [
        {"id": "NL-A", "type": "act", "status": "active", "country": "NL"},
        {"id": "NL-OLD", "type": "act", "status": "superseded", "country": "NL"},
        {"id": "NL-SOON", "type": "act", "status": "adopted", "country": "NL"},
        {"id": "BE-B", "type": "act", "status": "active", "country": "BE"},
        {"id": "ES-ORG", "type": "organisation", "status": "active", "country": "ES"},
        {"id": "ES-C", "type": "regulation", "status": "active", "country": "ES"},
    ]}
    WETTEN = "https://wetten.overheid.nl/BWBR0040940/2021-07-01"
    DETAILS = {"nodes": {
        "NL-A": {"sources": [{"url": WETTEN}, {"url": WETTEN + "#x"}, {"url": "https://wetten.overheid.nl/BWBR0011468"}]},
        "NL-OLD": {"sources": [{"url": WETTEN}]}, "NL-SOON": {"sources": [{"url": WETTEN}]},
        "BE-B": {"sources": [{"url": WETTEN}]},
        "ES-ORG": {"sources": [{"url": "https://www.boe.es/buscar/act.php?id=BOE-A-2020-1"}]},
        "ES-C": {"sources": [{"url": "https://www.boe.es/buscar/act.php?id=BOE-A-2020-2"}]},
    }}
    NEW, OLD = ("Basiswettenbestand", "BWBR0040940"), ("Basiswettenbestand", "BWBR0011468")

    def test_candidates_are_national_laws_in_force_that_cite_their_own_countrys_database(self):
        self.assertEqual(ns.candidates(self.GRAPH, self.DETAILS, ls.LEGAL_TYPES),
                         {"NL-A": [self.NEW, self.OLD], "ES-C": [("BOE", "BOE-A-2020-2")]})

    def test_a_law_is_a_finding_only_when_no_text_it_cites_is_in_force(self):
        found = {"NL-A": [self.NEW, self.OLD]}
        both = {self.NEW: (ns.IN_FORCE, ""), self.OLD: (ns.ENDED, "valid until 2018-05-24")}
        self.assertEqual([r["kind"] for r in ns.compare(found, both)], ["older text"])
        none = {**both, self.NEW: (ns.ENDED, "")}
        self.assertEqual([r["kind"] for r in ns.compare(found, none)], ["ended"])
        self.assertEqual(ns.compare(found, {self.NEW: (ns.IN_FORCE, ""), self.OLD: (ns.IN_FORCE, "")}), [])
        self.assertEqual([r["kind"] for r in ns.compare(found, {self.NEW: (ns.IN_FORCE, "")})], [ns.UNREAD])

    def test_the_report_names_the_law_and_the_databases_words(self):
        rows = ns.compare({"NL-A": [self.OLD]}, {self.OLD: (ns.ENDED, "valid until 2018-05-24")})
        self.assertIn("| `NL-A` | Basiswettenbestand BWBR0011468: valid until 2018-05-24 |", ns.report(rows, 1, 1))
        self.assertIn("No law that ended.", ns.report([], 1, 1))


if __name__ == "__main__":
    unittest.main()
