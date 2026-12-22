---
id: EU-IL-ADEQUACY
type: decision
name: European Commission adequacy decision for Israel
alternative_names:
  - Decision 2011/61/EU
  - Israeli adequacy decision
description: >
  Commission Decision 2011/61/EU of 31 January 2011 (C(2011) 332), adopted under Directive 95/46/EC, finding that the
  State of Israel provides an adequate level of protection for personal data transferred from the European Union in
  automated international transfers, or where non-automated transfers are subject to further automated processing in
  Israel. It names the Israeli Law, Information and Technology Authority (ILITA) as the competent supervisory authority.
  It predates the General Data Protection Regulation and stays in force under Article 45(9) GDPR until amended,
  replaced or repealed.

level: regional
country: null
region: EU

status: active
rank: delegated
confidence: high
coverage: medium
verification: primary-source
start_date: 2011-02-01
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - EU-COMMISSION
related_entities:
  - IL-PROTECTION-OF-PRIVACY-LAW-1981
  - IL
  - EU-ADEQUACY-REVIEW-2024
relationships:
  - type: applies-in
    target: IL
    source: fact
    evidence: "The decision's text on the National Archives mirror (legislation.gov.uk/eudn/2011/61/adopted, read directly 2026-11-30): Article 1(1), 'For the purposes of Article 25(2) of Directive 95/46/EC, the State of Israel is considered as providing an adequate level of protection for personal data transferred from the European Union in relation to automated international transfers of personal data from the European Union or, where they are not automated, they are subject to further automated processing in the State of Israel'; Article 1(2) names 'the Israeli Law, Information and Technology Authority (ILITA)' as the competent supervisory authority. 'Done at Brussels, 31 January 2011.'"
    confidence: high
    valid_from: 2011-02-01
    valid_until: null

identifiers:
  celex: "32011D0061"
  eli: "http://data.europa.eu/eli/dec/2011/61(1)/oj"
sources:
  - title: "2011/61/EU: Commission Decision of 31 January 2011 on the adequate protection of personal data by the State of Israel with regard to automated processing of personal data (mirror)"
    url: "https://www.legislation.gov.uk/eudn/2011/61/adopted"
    publisher: "The National Archives (legislation.gov.uk), mirror of the adopted decision"
    accessed: "2026-11-30"
    note: "Read directly: the title (notified under document C(2011) 332), Articles 1 to 7 and the Annex."
  - title: "CELLAR SPARQL endpoint — record of CELEX 32011D0061"
    url: "https://publications.europa.eu/webapi/rdf/sparql"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-30"
    note: "Queried directly: cdm:work_date_document 2011-01-31, cdm:resource_legal_date_entry-into-force 2011-02-01, cdm:resource_legal_date_end-of-validity 9999-12-31."
  - title: "Adequacy decisions — European Commission"
    url: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
    publisher: "European Commission"
    accessed: "2026-11-07"
    note: "Lists Israel among the 17 adequacy decisions, with CELEX 32011D0061 (discovery/unresolved.md row #282)."
  - title: "Consolidated text of 2016-12-17 (CELEX 02011D0061-20161217)"
    url: "https://publications.europa.eu/resource/celex/02011D0061-20161217"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-22"
---

# European Commission adequacy decision for Israel

> **Created 2026-11-30** (discovery/unresolved.md row #282; Israel had no entity until now, roadmap #483). The decision
> was read in full on the National Archives mirror; its dates come from the Publications Office's CELLAR metadata.
> `start_date` is the date of entry into force (`metadata/metadata-schema.md`).

## What it says

- **Finding (Article 1(1)):** Israel provides an adequate level of protection for personal data transferred from the EU
  "in relation to automated international transfers", or where non-automated transfers are subject to further automated
  processing in Israel. The scope is narrower than a general finding: manual transfers that stay manual are not covered.
- **Supervisory authority (Article 1(2) and Annex):** the "Israeli Law, Information and Technology Authority (ILITA)",
  at the Government Campus, Tel Aviv. ILITA has no entity in the Atlas: Israel's own government sites answered 403 on
  2026-11-29 and 2026-11-30, so its present name and status were not read.
- **Territory (Article 2):** the decision concerns the State of Israel "as defined in accordance with international law"
  and "shall be applied in accordance with international law".
- **Suspension and monitoring (Articles 3 to 5, as amended in 2016):** the decision no longer lists the cases in which a
  Member State's authority may suspend data flows. When an authority uses its own powers to suspend or ban flows to
  Israel, the Member State informs the Commission "without delay". The Commission monitors Israel's legal order,
  "including developments concerning access to personal data by public authorities", and may propose repealing,
  suspending or narrowing the decision. Read in the consolidated text of 17 December 2016
  (amended by Implementing Decision (EU) 2016/2295).
- **Dates:** done at Brussels on 31 January 2011; in force 1 February 2011 (CELLAR).

It predates the GDPR and survives under Article 45(9) GDPR. The Commission's first review of the decisions adopted
under Directive 95/46/EC ([[EU-ADEQUACY-REVIEW-2024]]) covers it and `measures` it; the review's section on Israel was
not re-read here.

## Relationships

- `applies-in` [[IL]] — the country the finding is about.
- No edge to the Israeli law is asserted: the Israeli Protection of Privacy Law is now modelled as
  [[IL-PROTECTION-OF-PRIVACY-LAW-1981]] (from the Knesset's database record only), but a Commission finding assesses a
  country's law, it is not governed by it.

Compare [[EU-AD-ADEQUACY]] and [[EU-CH-ADEQUACY]], also adopted under Directive 95/46/EC.
