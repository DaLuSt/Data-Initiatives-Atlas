---
id: HR-AZOP
type: organisation
name: "Agencija za zaštitu osobnih podataka"
name_en: "Croatian Personal Data Protection Agency"
alternative_names:
  - "Croatian Personal Data Protection Agency"
  - "AZOP"
description: >
  Croatia's national supervisory authority for data protection: under Article 4 of the Act implementing the GDPR
  (NN 42/2018, in force 25 May 2018), an independent state body, autonomous in its work and accountable to the Croatian
  Parliament, seated in Zagreb. Listed as Croatia's member of the European Data Protection Board.

level: national
country: HR
region: EU

status: active
organisation_role: regulatory
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - HR
  - EU-EDPB
  - HR-ZAKON-PROVEDBA-GDPR-2018
relationships:
  - type: part-of
    target: HR
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The European Data Protection Board members page (edpb.europa.eu, read directly 2026-11-30) lists, for Croatia, 'Agencija za zaštitu osobnih podataka (AZOP)', in Zagreb, with the website http://www.azop.hr/."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The EDPB members page (read directly 2026-11-30) lists this authority as Croatia's member of the Board, which is composed of the head of one supervisory authority of each member state and the European Data Protection Supervisor. Article 68 GDPR was not itself read here, as for the other authorities linked to the Board."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: HR-ZAKON-PROVEDBA-GDPR-2018
    source: fact
    evidence: "Zakon o provedbi Opće uredbe o zaštiti podataka (NN 42/2018), read directly 2026-11-30 in the official gazette: Article 4(1), 'Nadzorno tijelo u smislu odredbe članka 51. Opće uredbe o zaštiti podataka je Agencija za zaštitu osobnih podataka'; Article 4(2), 'Agencija je neovisno državno tijelo. Agencija je u svom radu samostalna i neovisna i za svoj rad odgovara Hrvatskome saboru'; Article 4(3), its seat is in Zagreb; Article 6 sets its powers beyond those of the GDPR."
    confidence: high
    valid_from: 2018-05-25
    valid_until: null
sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Croatia, with the authority's name, address, website and head."
  - title: "Zakon o provedbi Opće uredbe o zaštiti podataka (NN 42/2018-805)"
    url: "https://narodne-novine.nn.hr/clanci/sluzbeni/2018_05_42_805.html"
    publisher: "Narodne novine (official gazette of the Republic of Croatia)"
    accessed: "2026-11-30"
    note: "Read directly: Articles 4 to 6 and 57."
---

# Agencija za zaštitu osobnih podataka

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page, read directly. Its own site showed a challenge page on 2026-11-30, so it was not read. Its governing law,
> [[HR-ZAKON-PROVEDBA-GDPR-2018]], was read the same day in the official gazette.

## Relationships

Part of [[HR]]; `governed-by` [[HR-ZAKON-PROVEDBA-GDPR-2018]]; `participates-in` [[EU-EDPB]].
