---
id: SE-IMY
type: organisation
name: Swedish Authority for Privacy Protection
alternative_names:
  - IMY
  - Integritetsskyddsmyndigheten
description: >
  Sweden's national supervisory authority for data protection, and the
  Swedish member of the European Data Protection Board.

level: national
country: SE
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-08-21"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SE-IMY-INSTRUKTION
  - SE
  - EU-EDPB
relationships:
  - type: governed-by
    target: SE-IMY-INSTRUKTION
    source: fact
    evidence: "Förordning (2007:975) med instruktion för Integritetsskyddsmyndigheten, consolidated to SFS 2026:2011, read 2026-12-13 through the Riksdag's open data: section 1 sets IMY's task; section 2 a, 'Myndigheten är tillsynsmyndighet enligt - artikel 51.1 i Europaparlamentets och rådets förordning (EU) 2016/679'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: SE
    source: fact
    evidence: "IMY is a public body of SE; this anchor edge records national scope under metadata/relationship-types.md §2.3 and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The Swedish Authority for Privacy Protection is the national supervisory authority for data protection and as such sits on the European Data Protection Board, which is composed of the head of one supervisory authority from each member state and the European Data Protection Supervisor, confirmed 2026-08-21 on edpb.europa.eu's members page. Article 68 of the GDPR (eur-lex.europa.eu) was not itself read — see docs/re-verification.md on eur-lex's bot-defense wall."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Integritetsskyddsmyndigheten"
    url: "https://www.imy.se/en/"
    publisher: "Integritetsskyddsmyndigheten (IMY)"
    accessed: "2026-08-21"
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-08-21"
---

# Swedish Authority for Privacy Protection

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

Sweden's data protection authority - the **sixteenth** on [[EU-EDPB]].

## Sources

Listed in frontmatter.
