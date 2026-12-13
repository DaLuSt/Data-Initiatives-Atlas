#!/usr/bin/env python3
"""Tests for tools/build_dcat_ap.py, the Atlas's DCAT-AP 3.0.1 description (roadmap #1111).

The SHACL check needs pyshacl (validation/requirements.txt, installed in CI); without it that one
test is skipped. No network.

    python tools/test_dcat_ap.py
"""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import build_dcat_ap as dcat  # noqa: E402
import build_graph  # noqa: E402

NAL = "http://publications.europa.eu/resource/authority/"


class TestDescription(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        payload, errors, _ = build_graph.build(strict_wikilinks=True)
        assert not errors, errors
        cls.graph = payload["graph"]
        cls.doc = dcat.build(cls.graph)
        cls.by_type = {}
        for n in cls.doc["@graph"]:
            for t in (n["@type"] if isinstance(n["@type"], list) else [n["@type"]]):
                cls.by_type.setdefault(t, []).append(n)

    def one(self, t):
        self.assertEqual(len(self.by_type.get(t, [])), 1, t)
        return self.by_type[t][0]

    def test_one_catalogue_with_its_mandatory_properties(self):
        c = self.one("dcat:Catalog")
        for k in ("dct:title", "dct:description", "dct:publisher"):
            self.assertIn(k, c)
        self.assertEqual(c["dcat:dataset"], {"@id": self.one("dcat:Dataset")["@id"]})

    def test_the_dataset_has_title_description_and_the_owners_choices(self):
        d = self.one("dcat:Dataset")
        self.assertEqual(d["dct:title"]["@value"], "Data Initiatives Atlas")
        self.assertIn(str(self.graph["stats"]["entities"]), d["dct:description"]["@value"])
        self.assertEqual([t["@id"] for t in d["dcat:theme"]],
                         [NAL + "data-theme/" + t for t in ("GOVE", "JUST", "TECH")])
        self.assertEqual(d["dcat:contactPoint"]["@id"], self.one("vcard:Kind")["@id"])
        self.assertTrue(self.one("vcard:Kind")["vcard:hasURL"]["@id"].endswith("/issues"))
        self.assertEqual(d["dct:creator"]["@id"], self.one("foaf:Person")["@id"])
        publisher = [n for n in self.by_type["foaf:Agent"] if n["@id"] == d["dct:publisher"]["@id"]]
        self.assertEqual(publisher[0]["foaf:name"], "Data Initiatives Atlas")

    def test_the_release_and_dates_come_from_the_data(self):
        d = self.one("dcat:Dataset")
        self.assertEqual(d.get("dcat:version"), (self.graph.get("release") or {}).get("data_release"))
        self.assertEqual(d["dct:modified"]["@value"], self.graph["generated_at"][:10])

    def test_every_distribution_is_a_published_file_under_cc0(self):
        dists = self.by_type["dcat:Distribution"]
        self.assertEqual([x["dcat:downloadURL"]["@id"].rsplit("/", 1)[1] for x in dists],
                         ["graph.json", "details.json", "atlas.jsonld", "atlas-entities.csv",
                          "atlas-relationships.csv"])
        for x in dists:
            self.assertEqual(x["dcat:accessURL"]["@id"], dcat.BASE)
            self.assertEqual(x["dct:license"]["@id"], NAL + "licence/CC0")
            self.assertTrue(x["dct:format"]["@id"].startswith(NAL + "file-type/"))
        self.assertEqual(self.doc["@graph"][0]["dct:license"]["@id"], NAL + "licence/CC0")

    def test_the_catalogue_was_issued_with_the_first_release(self):
        self.assertEqual(self.one("dcat:Catalog")["dct:issued"]["@value"], dcat.first_release())
        self.assertRegex(dcat.first_release(), r"^\d{4}-\d{2}-\d{2}$")

    def test_the_code_list_terms_are_the_checked_ones(self):
        used = {n["@id"] for n in self.doc["@graph"] if n["@id"].startswith(NAL)}
        self.assertEqual(used, {NAL + "licence/CC0", NAL + "data-theme", NAL + "language/ENG",
                                NAL + "access-right/PUBLIC", NAL + "file-type/JSON",
                                NAL + "file-type/JSON_LD", NAL + "file-type/CSV",
                                NAL + "planned-availability/AVAILABLE"} |
                         {NAL + "data-theme/" + t for t in ("GOVE", "JUST", "TECH")})

    def test_it_conforms_to_the_dcat_ap_shapes(self):
        try:
            import pyshacl  # noqa: F401
        except ImportError:
            self.skipTest("pyshacl is not installed (validation/requirements.txt)")
        import validate_dcat_ap
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "dcat-ap.jsonld"
            out.write_text(json.dumps(self.doc), encoding="utf-8")
            for name, conforms, report in validate_dcat_ap.validate(out):
                self.assertTrue(conforms, f"{name}\n{report}")

    def test_the_turtle_copy_holds_the_same_triples(self):
        try:
            import rdflib
            from rdflib.compare import isomorphic
        except ImportError:
            self.skipTest("rdflib is not installed (validation/requirements.txt)")
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "dcat-ap.jsonld"
            out.write_text(json.dumps(self.doc), encoding="utf-8")
            ttl = dcat.write_turtle(out)
            a = rdflib.Graph().parse(str(out), format="json-ld")
            b = rdflib.Graph().parse(str(ttl), format="turtle")
            self.assertTrue(isomorphic(a, b))
            self.assertGreater(len(b), 80)

    def test_the_site_links_the_description(self):
        html = (REPO_ROOT / "site" / "index.html").read_text(encoding="utf-8")
        self.assertIn('<link rel="alternate" type="application/ld+json" href="dcat-ap.jsonld"', html)
        self.assertIn('<link rel="alternate" type="text/turtle" href="dcat-ap.ttl"', html)
        self.assertIn('href="dcat-ap.jsonld"', html.split("<footer", 1)[1])

    def test_the_shapes_are_kept_with_their_source(self):
        readme = (REPO_ROOT / "validation" / "dcat-ap" / "README.md").read_text(encoding="utf-8")
        for f in ("dcat-ap-3.0.1-SHACL.ttl", "dcat-ap-3.0.1-shapes_recommended.ttl"):
            self.assertTrue((REPO_ROOT / "validation" / "dcat-ap" / f).is_file(), f)
            self.assertIn(f, readme)
        self.assertIn("CC BY 4.0", readme)


if __name__ == "__main__":
    unittest.main()
