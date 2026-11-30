---
id: HR-AZOP
type: organisation
name: "Agencija za zaštitu osobnih podataka"
name_en: "Croatian Personal Data Protection Agency"
alternative_names:
  - "Croatian Personal Data Protection Agency"
  - "AZOP"
description: >
  Croatia's national supervisory authority for data protection, listed as Croatia's member of the European
  Data Protection Board on the Board's members page, based in Zagreb. Only its listing and, where reachable, its own
  home page were read; its founding law and powers were not.

level: national
country: HR
region: EU

status: active
organisation_role: regulatory
confidence: medium
coverage: low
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

sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Croatia, with the authority's name, address, website and head."
---

# Agencija za zaštitu osobnih podataka

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page, read directly. Its own site answered 403 on 2026-11-30 or showed a challenge page, so it was not read. Its founding law,
> powers and date were not read.

## Relationships

Part of [[HR]]; `participates-in` [[EU-EDPB]].
