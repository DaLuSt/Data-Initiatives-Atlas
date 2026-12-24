---
id: AT-STATISTIK
type: organisation
name: Statistics Austria
alternative_names:
  - Statistik Austria
  - Bundesanstalt Statistik Österreich
description: >
  Austria's national statistical institute and the national authority
  within the European Statistical System.

level: national
country: AT
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source
organisation_role: executive
start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - AT-BSTATG-2000
  - AT
  - EU-ESS
relationships:
  - type: governed-by
    target: AT-BSTATG-2000
    source: fact
    evidence: "Bundesstatistikgesetz 2000, § 22(1), read 2026-12-14 in RIS: 'Das Österreichische Statistische Zentralamt wird mit dem Inkrafttreten dieses Bundesgesetzes als Anstalt öffentlichen Rechts des Bundes mit dem Namen Bundesanstalt „Statistik Österreich“ errichtet.' § 22(3): it is seated in Vienna and has legal personality. RIS gives § 22 the in-force date 1 January 2000."
    confidence: high
    valid_from: 2000-01-01
    valid_until: null
  - type: part-of
    target: AT
    source: fact
    evidence: "Statistics Austria is a public body of AT; this anchor edge records national scope under metadata/relationship-types.md §2.3 and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: EU-ESS
    source: fact
    evidence: "Statistics Austria is the national statistical institute of its member state; the European Statistical System is the partnership between Eurostat and the national statistical institutes and other national authorities responsible for European statistics (ec.europa.eu/eurostat 'European Statistical System', confirmed 2026-08-21: 'The ESS is the partnership between the EU statistical authority, which is the Commission (Eurostat), the National Statistical Institutes (NSIs), and Other National Authorities (ONAs) in each EU country')."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: AT-DZG
    source: fact
    evidence: "Read 2026-12-24. Datenzugangsgesetz, § 4(2): the single information point 'hat sich bei der Erfüllung der aus dem DGA resultierenden Aufgaben der Bundesanstalt Statistik Österreich zu bedienen'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Statistics Austria"
    url: "https://www.statistik.at/en/"
    publisher: "Statistik Austria"
    accessed: "2026-12-19"
  - title: "European Statistical System (ESS)"
    url: "https://ec.europa.eu/eurostat/web/european-statistical-system"
    publisher: "Eurostat"
    accessed: "2026-12-19"
  - title: "Statistik Austria — Impressum"
    url: "https://www.statistik.at/impressum"
    publisher: "Statistik Austria"
    accessed: "2026-12-19"
  - title: "Datenzugangsgesetz (DZG), text in force on 24 December 2026"
    url: "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20012941"
    publisher: "Rechtsinformationssystem des Bundes (RIS), Republic of Austria"
    accessed: "2026-12-24"
---

# Statistics Austria

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 3 cited sources opened again and every passage quoted from them found again, unchanged. The quotes it does not find there come from laws read in December 2026 and cited on the laws' own entities.

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

Austria's national statistical institute - the **sixteenth** on
[[EU-ESS]]. Its legal name, **Bundesanstalt Statistik Österreich**, is
confirmed on the institute's own Impressum page (the ESS overview page
describes the partnership generally but does not enumerate members, so the
"sixteenth" count is the Atlas's own tally rather than a sourced claim).

## Sources

Listed in frontmatter.
