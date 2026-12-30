#!/usr/bin/env python3
"""Tests for the country profiles (tools/build_profiles.py, roadmap #1104)."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_profiles  # noqa: E402


def node(i, t, **kw):
    n = {"id": i, "type": t, "label": kw.pop("label", i), "level": kw.pop("level", "national")}
    n.update(kw)
    return n


def edge(s, t, typ):
    return {"source": s, "target": t, "class": "relationship", "type": typ}


GRAPH = {
    "generated_at": "2026-12-14T00:00:00Z",
    "nodes": [
        node("XX", "country", label="Examplia"),
        node("YY", "country", label="Otherland"),
        node("ZZ", "country", label="Thirdland"),
        node("EU-GDPR", "regulation", level="regional"),
        node("EU-EDPB", "organisation", level="regional"),
        node("XX-DPA-LAW", "act", country="XX", label="Wet op de persoonsgegevens"),
        node("XX-IMPL", "act", country="XX", label="Implementation Act"),
        node("XX-REG", "organisation", country="XX", label="Datatilsynet"),
        node("XX-SPY", "organisation", country="XX", label="Directorate-General for Internal Security"),
        node("XX-COMM", "organisation", country="XX", label="Communications Commission"),
        node("XX-FOI", "act", country="XX", label="Ley de acceso a la información pública"),
        node("ZZ-FOI", "act", country="ZZ", label="Law on Free Access to Information"),
        node("ZZ-DOCS", "act", country="ZZ", label="Law on Administrative Procedure and Access to Administrative Documents"),
        node("YY-LU", "act", country="YY", label="Loi relative à une administration transparente et ouverte"),
        node("YY-IT", "subordinate-legislation", country="YY", label="Diritto di accesso civico e obblighi di trasparenza"),
        node("XX-OGD", "act", country="XX", label="OPEN Government Data Act"),
        node("XX-ENV", "act", country="XX", label="Access to Information on the Environment Regulations"),
        node("XX-NSO", "organisation", country="XX", label="Statistics Examplia"),
        node("XX-STAT", "act", country="XX", label="Statistics Act"),
        node("XX-STRAT", "strategy", country="XX", label="National Data Strategy"),
        node("XX-CYB", "act", country="XX", label="Cyber Act", domains=["DOMAIN-CYBERSECURITY"]),
        node("XX-CERT", "organisation", country="XX", label="CERT", domains=["DOMAIN-CYBERSECURITY"]),
        node("XX-CITY", "act", country="XX", level="subnational", label="City Privacy By-law"),
        node("REG-TREATY", "agreement", level="regional", label="Regional Treaty"),
        node("ZZ-CODE", "act", country="ZZ", label="Code du numérique"),
        node("ZZ-APDP", "organisation", country="ZZ", label="Autorité de protection des données personnelles"),
        node("ZZ-TELCO-LAW", "act", country="ZZ", label="Telecommunications Act"),
        node("ZZ-TELCO", "organisation", country="ZZ", label="Telecommunications Authority"),
        node("YY-PDP", "act", country="YY", label="Personal Data Protection Act"),
        node("YY-MIN", "organisation", country="YY", label="Ministry of Justice"),
        node("YY-SUPER", "organisation", country="YY", label="Superintendencia de Industria"),
        node("YY-CLERK", "organisation", country="YY", label="Ministry of Health"),
        node("YY-OLD-DPA", "organisation", country="YY", label="A former Data Protection Service", status="replaced"),
    ],
    "edges": [
        edge("XX-IMPL", "EU-GDPR", "implements-requirement-from"),
        edge("XX-REG", "EU-EDPB", "participates-in"),
        edge("XX-SPY", "XX-DPA-LAW", "governed-by"),
        edge("XX-COMM", "XX-DPA-LAW", "governed-by"),
        edge("REG-TREATY", "XX", "applies-in"),
        edge("ZZ-APDP", "ZZ-CODE", "governed-by"),
        edge("ZZ-APDP", "ZZ-FOI", "governed-by"),
        edge("ZZ-TELCO", "ZZ-TELCO-LAW", "governed-by"),
        edge("YY-PDP", "YY-MIN", "governed-by"),
        edge("YY-SUPER", "YY-PDP", "governed-by"),
        edge("YY-CLERK", "YY-PDP", "governed-by"),
        edge("REG-TREATY", "YY", "applies-in"),
        {"source": "EU-GDPR", "target": "YY", "class": "wikilink"},
    ],
}


class ProfilesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.p = build_profiles.build(GRAPH)
        cls.xx = cls.p["countries"]["XX"]

    def test_categories_listed_in_order(self):
        keys = [c["key"] for c in self.p["categories"]]
        self.assertEqual(keys[0], "dp_law")
        self.assertEqual(keys[-1], "supra")

    def test_dp_law_by_name_in_another_language_and_by_gdpr_edge(self):
        self.assertIn("XX-DPA-LAW", self.xx["dp_law"])
        self.assertIn("XX-IMPL", self.xx["dp_law"])
        self.assertIn("XX-CITY", self.xx["dp_law"])  # subnational counts as the country's own

    def test_dp_authority_rules(self):
        self.assertIn("XX-REG", self.xx["dp_authority"])  # EDPB participant
        self.assertIn("XX-COMM", self.xx["dp_authority"])  # governed by the law, named as a regulator
        self.assertNotIn("XX-SPY", self.xx["dp_authority"])  # governed by it, but not a regulator

    def test_the_body_a_dp_law_names_as_its_administrator_counts(self):
        yy = self.p["countries"]["YY"]
        self.assertIn("YY-MIN", yy["dp_authority"])  # the law is governed by it, whatever its name
        self.assertIn("YY-SUPER", yy["dp_authority"])  # a superintendency is a regulator
        self.assertNotIn("YY-CLERK", yy["dp_authority"])  # a ministry merely governed by the law

    def test_a_replaced_body_is_listed_after_the_current_ones(self):
        self.assertEqual(self.p["countries"]["YY"]["dp_authority"], ["YY-MIN", "YY-SUPER", "YY-OLD-DPA"])

    def test_the_law_a_named_dpa_is_governed_by_is_a_dp_law(self):
        zz = self.p["countries"]["ZZ"]
        self.assertIn("ZZ-CODE", zz["dp_law"])
        self.assertIn("ZZ-APDP", zz["dp_authority"])
        self.assertNotIn("ZZ-TELCO-LAW", zz["dp_law"])  # a regulator not named for data protection adds nothing

    def test_a_dpa_that_also_oversees_access_to_information(self):
        """Montenegro: one agency for both, and its access-to-information law is not a data protection law."""
        zz = self.p["countries"]["ZZ"]
        self.assertNotIn("ZZ-FOI", zz["dp_law"])
        self.assertEqual(sorted(zz["foi_law"]), ["ZZ-DOCS", "ZZ-FOI"])

    def test_foi_excludes_open_data_and_environment_only(self):
        self.assertEqual(self.xx["foi_law"], ["XX-FOI"])

    def test_statistics_office_without_statistics_in_its_name(self):
        """Morocco's statistics office is the Haut-Commissariat au Plan."""
        import build_profiles
        self.assertTrue(build_profiles.STATS_NAME.search("Haut-Commissariat au Plan"))
        self.assertFalse(build_profiles.STATS_NAME.search("Commissariat général du Plan"))

    def test_statistics_strategy_cyber(self):
        self.assertEqual(self.xx["stats_office"], ["XX-NSO"])
        self.assertEqual(self.xx["stats_law"], ["XX-STAT"])
        self.assertEqual(self.xx["strategy"], ["XX-STRAT"])
        self.assertEqual(self.xx["cyber_law"], ["XX-CYB"])
        self.assertEqual(self.xx["cyber_body"], ["XX-CERT"])

    def test_supra_from_applies_in_only(self):
        self.assertEqual(self.xx["supra"], ["REG-TREATY"])
        self.assertEqual(self.p["countries"]["YY"]["supra"], ["REG-TREATY"])

    def test_empty_categories_left_out(self):
        self.assertNotIn("stats_law", self.p["countries"]["YY"])

    def test_a_transparent_administration_law_counts(self):
        self.assertEqual(self.p["countries"]["YY"]["foi_law"], ["YY-IT", "YY-LU"])

    def test_access_laws_with_a_name_of_their_own(self):
        """Iceland's act, Benin's code and Lithuania's law do not carry "access to information" in their titles."""
        import build_profiles
        for name in ("upplysingalog nr. 140/2012", "loi portant code de l'information et de la communication",
                     "law on the right to receive information and reuse data (lithuania)"):
            self.assertTrue(build_profiles.FOI_NAME.search(name), name)
        self.assertFalse(build_profiles.FOI_NAME.search("communications act"))

    def test_every_listed_id_is_a_node(self):
        ids = {n["id"] for n in GRAPH["nodes"]}
        for cats in self.p["countries"].values():
            for v in cats.values():
                self.assertTrue(set(v) <= ids)


if __name__ == "__main__":
    unittest.main(verbosity=1)
