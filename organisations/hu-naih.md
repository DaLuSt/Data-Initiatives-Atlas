---
id: HU-NAIH
type: organisation
name: "Nemzeti Adatvédelmi és Információszabadság Hatóság"
name_en: "Hungarian National Authority for Data Protection and Freedom of Information"
alternative_names:
  - "Hungarian National Authority for Data Protection and Freedom of Information"
  - "NAIH"
description: >
  Hungary's national authority for data protection and freedom of information, established by Act CXII of 2011
  (in force 1 January 2012) as an autonomous state administration organ that may not be instructed in its functions;
  its president is appointed by the President of the Republic on the Prime Minister's proposal for nine years. Listed
  as Hungary's member of the European Data Protection Board, based in Budapest.

level: national
country: HU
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
  - HU
  - EU-EDPB
  - HU-INFOTV
relationships:
  - type: part-of
    target: HU
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The European Data Protection Board members page (edpb.europa.eu, read directly 2026-11-30) lists, for Hungary, 'Hungarian National Authority for Data Protection and Freedom of Information', in Budapest, with the website https://naih.hu/."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The EDPB members page (read directly 2026-11-30) lists this authority as Hungary's member of the Board, which is composed of the head of one supervisory authority of each member state and the European Data Protection Supervisor. Article 68 GDPR was not itself read here, as for the other authorities linked to the Board."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: HU-INFOTV
    source: fact
    evidence: "The Authority's 'About the Authority' page (naih.hu, read directly 2026-11-30): 'the Act CXII of 2011 on the right to informational self-determination and on the freedom of information ..., which entered into force on 1 January 2012, established the Authority and regulated its operation in detail. From an organisational perspective, the NAIH is an autonomous state administration organ; it may not be instructed in its functions ... The tasks of the NAIH may only be determined by an Act of Parliament.' Medium: the Authority's description, not the Act's text."
    confidence: medium
    valid_from: 2012-01-01
    valid_until: null
sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Hungary, with the authority's name, address, website and head."
  - title: "Hungarian National Authority for Data Protection and Freedom of Information"
    url: "https://naih.hu/"
    publisher: "Nemzeti Adatvédelmi és Információszabadság Hatóság"
    accessed: "2026-11-30"
    note: "The Authority's own site (naih.hu), read 2026-11-30, is titled 'A Hatóságról - Nemzeti Adatvédelmi és Információszabadság Hatóság'."
  - title: "About the Authority — NAIH"
    url: "https://naih.hu/about-the-authority"
    publisher: "Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)"
    accessed: "2026-11-30"
    note: "Read directly: establishment by Act CXII of 2011, status, president, vice-presidents and staff."
---

# Nemzeti Adatvédelmi és Információszabadság Hatóság

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page and the authority's own home page, read directly. Its founding law, [[HU-INFOTV]], is known from its own description (the Act's text did not connect).

## Relationships

Part of [[HU]]; `governed-by` [[HU-INFOTV]]; `participates-in` [[EU-EDPB]].
