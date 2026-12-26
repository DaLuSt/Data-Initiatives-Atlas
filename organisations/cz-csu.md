---
id: CZ-CSU
type: organisation
name: Český statistický úřad
name_en: "Czech Statistical Office"
alternative_names:
  - ČSÚ
  - CSU
  - Czech Statistical Office
description: >
  Czechia's national statistical institute, and its national statistical
  institute within the European Statistical System.

level: national
country: CZ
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
  - EU-ESS
relationships:
  - type: part-of
    target: EU-ESS
    source: fact
    evidence: "The European Statistical System is the partnership between the Community statistical authority, which is the Commission (Eurostat), and the national statistical institutes and other national authorities responsible in each member state for the development, production and dissemination of European statistics, confirmed 2026-08-21 on ec.europa.eu/eurostat/web/european-statistical-system. ČSÚ is the Czech NSI (czso.cz). The founding regulation, EC 223/2009, is cited on secondary sources but was not itself read — the eur-lex.europa.eu source it is published on returns an AWS WAF bot-defense challenge to every fetch attempt in this environment, not the statute text."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: CZ-ZAKON-89-1995
    source: fact
    evidence: "Read 2026-12-26. Act No. 89/1995 Coll., section 3: 'Státní statistickou službu vykonává Český statistický úřad, který je ústředním správním úřadem.'"
    confidence: high
    valid_from: null
    valid_until: null


sources:
  - title: "Český statistický úřad"
    url: "https://www.czso.cz/"
    publisher: "Český statistický úřad (ČSÚ)"
    accessed: "2026-12-19"
  - title: "European Statistical System (ESS)"
    url: "https://ec.europa.eu/eurostat/web/european-statistical-system"
    publisher: "Eurostat / European Commission"
    accessed: "2026-12-19"
  - title: "Czech Statistical Office"
    url: "https://en.wikipedia.org/wiki/Czech_Statistical_Office"
    publisher: "Wikipedia"
    accessed: "2026-12-19"
  - title: "Zákon č. 89/1995 Sb., o státní statistické službě, ve znění pozdějších předpisů"
    url: "https://csu.gov.cz/zakon_o_statni_statisticke_sluzbe"
    publisher: "Český statistický úřad"
    accessed: "2026-12-26"
---

# Český statistický úřad

> **Re-checked 2026-12-19** (roadmap #1096): sources read again — czso.cz (Český statistický úřad), Eurostat's European Statistical System page and the Wikipedia article; the entity still matches them.

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`. ⚠
> `coverage: low`.

## Description

ČSÚ is Czechia's national statistical institute and the **eleventh** member
of [[EU-ESS]] in the Atlas.

Every EU member state the Atlas holds is now represented in the European
Statistical System. The three non-member states are not, each for a reason
recorded on its own entity: [[GB-ONS]] reaches [[UN-CES]] instead, and
[[NO-SSB]] and [[CH-BFS]] have no ESS edge because the system is defined as a
partnership with the institutes **of the member states**.

## Sources

Listed in frontmatter.
