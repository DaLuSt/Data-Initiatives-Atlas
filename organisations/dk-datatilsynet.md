---
id: DK-DATATILSYNET
type: organisation
name: Datatilsynet
name_en: "Danish Data Protection Agency"
alternative_names:
  - Danish Data Protection Agency
description: >
  Denmark's national supervisory authority for data protection, and the
  Danish member of the European Data Protection Board.

level: national
country: DK
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - DK-DATABESKYTTELSESLOVEN
  - DK
  - EU-EDPB
relationships:
  - type: governed-by
    target: DK-DATABESKYTTELSESLOVEN
    source: fact
    evidence: "Read in the text of Act No. 502 of 23 May 2018 served as XML by Retsinformation (eli/lta/2018/502; read 2026-12-10): § 27, 'Datatilsynet, der består af et råd og et sekretariat, fører i overensstemmelse med databeskyttelsesforordningens kapitel VI og VII tilsyn med enhver behandling, der omfattes af denne lov ... Datatilsynet udøver sine funktioner i fuld uafhængighed'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: DK
    source: fact
    evidence: "Datatilsynet is a public body of DK; this anchor edge records national scope under metadata/relationship-types.md §2.3 and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "Confirmed by reading datatilsynet.dk's own English page directly (2026-08-25): 'The Danish Data Protection Agency is the independent authority that supervises compliance with the rules on protection of personal data,' with its own dedicated navigation link to 'The European Data Protection Board' page. edpb.europa.eu's own members page, also read directly, lists a contact entry for Denmark among the member authorities. Article 68 of the GDPR was not itself read this pass."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Datatilsynet"
    url: "https://www.datatilsynet.dk/english"
    publisher: "Datatilsynet"
    accessed: "2026-10-07"
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-12-19"
---

# Datatilsynet

> **Re-checked 2026-12-19** (roadmap #1096): sources read again — datatilsynet.dk/english ('the independent authority that supervises compliance with the rules on protection of personal data') and the EDPB members page (Datatilsynet listed for Denmark); the entity still matches them.

> **Verified 2026-08-25.** Both cited pages were read directly and
> confirm Datatilsynet's identity and its place among the EDPB's
> member authorities.

## Description

Confirmed by reading datatilsynet.dk directly (2026-08-25): Denmark's
data protection authority - the **fifteenth** on [[EU-EDPB]].

## Sources

Listed in frontmatter, both read directly this pass.
