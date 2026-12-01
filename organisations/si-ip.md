---
id: SI-IP
type: organisation
name: "Information Commissioner of the Republic of Slovenia"
alternative_names:
  - "IP-RS"
description: >
  Slovenia's Information Commissioner, established by the Information Commissioner Act of 2005 as an autonomous and
  independent state body competent both for access to public information and for supervising the protection of
  personal data; it took over the Inspectorate for Personal Data Protection. Listed as Slovenia's member of the
  European Data Protection Board, based in Ljubljana.

level: national
country: SI
region: EU

status: active
organisation_role: regulatory
confidence: medium
coverage: medium
verification: primary-source
start_date: 2005-12-31
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SI
  - EU-EDPB
  - SI-ZINFP
  - SI-ZVOP-2
relationships:
  - type: part-of
    target: SI
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The European Data Protection Board members page (edpb.europa.eu, read directly 2026-11-30) lists, for Slovenia, 'Information Commissioner of the Republic of Slovenia', in Ljubljana, with the website https://www.ip-rs.si/en/."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The EDPB members page (read directly 2026-11-30) lists this authority as Slovenia's member of the Board, which is composed of the head of one supervisory authority of each member state and the European Data Protection Supervisor. Article 68 GDPR was not itself read here, as for the other authorities linked to the Board."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: SI-ZINFP
    source: fact
    evidence: "Information Commissioner Act (Official Gazette No. 113/2005), in the Commissioner's English translation read directly 2026-11-30: Article 1(1), 'With this Act an Information Commissioner ... is established and his duties and powers defined'; Article 2(1), 'The Information Commissioner is an autonomous and independent state body', competent among other things for 'inspection supervision over implementation of the Act and other regulations, governing protection or processing of personal data'; Article 18, it takes over the staff, cases and archives of the Inspectorate for Personal Data Protection."
    confidence: high
    valid_from: 2005-12-31
    valid_until: null
sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Slovenia, with the authority's name, address, website and head."
  - title: "Information Commissioner of the Republic of Slovenia"
    url: "https://www.ip-rs.si/en/"
    publisher: "Information Commissioner of the Republic of Slovenia"
    accessed: "2026-11-30"
    note: "The Commissioner's own English site (ip-rs.si/en), read 2026-11-30, is titled 'Home Page - IPRS'."
  - title: "Information Commissioner Act (English translation)"
    url: "https://ip-rs.si/en/legislation/information-commissioner-act"
    publisher: "Information Commissioner of the Republic of Slovenia"
    accessed: "2026-11-30"
    note: "Read directly: Articles 1 to 3 and 16 to 20."
---

# Information Commissioner of the Republic of Slovenia

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page and the authority's own home page, read directly. Its founding law, [[SI-ZINFP]], was read the same day; the current data protection Act is [[SI-ZVOP-2]].

## Relationships

Part of [[SI]]; `governed-by` [[SI-ZINFP]]; `participates-in` [[EU-EDPB]].
