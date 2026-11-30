---
id: RO-ANSPDCP
type: organisation
name: "National Supervisory Authority for Personal Data Processing (Romania)"
alternative_names:
  - "ANSPDCP"
description: >
  Romania's national supervisory authority for data protection, established by Law No. 102/2005 as an autonomous public
  authority with legal personality, independent of any other public administration; its tasks are set mainly by the
  GDPR, and its president and vice-president are appointed by the Senate for five years. Listed as Romania's member of
  the European Data Protection Board, based in Bucharest.

level: national
country: RO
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
  - RO
  - EU-EDPB
  - RO-LEGE-102-2005
relationships:
  - type: part-of
    target: RO
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The European Data Protection Board members page (edpb.europa.eu, read directly 2026-11-30) lists, for Romania, 'The National Supervisory Authority for Personal Data Processing', in Bucharest, with the website http://www.dataprotection.ro/."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The EDPB members page (read directly 2026-11-30) lists this authority as Romania's member of the Board, which is composed of the head of one supervisory authority of each member state and the European Data Protection Supervisor. Article 68 GDPR was not itself read here, as for the other authorities linked to the Board."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: RO-LEGE-102-2005
    source: fact
    evidence: "Law No. 102/2005 (republished), read directly 2026-11-30 on dataprotection.ro: Article 1(1), 'Se înfiinţează Autoritatea Naţională de Supraveghere a Prelucrării Datelor cu Caracter Personal ... ca autoritate publică cu personalitate juridică, autonomă şi independentă faţă de orice altă autoritate a administraţiei publice'; Article 1(3), its tasks are mainly regulated by Regulation (EU) 2016/679; Article 6(1), 'Preşedintele şi vicepreşedintele ... sunt numiţi de Senat, pentru un mandat cu durata de 5 ani'."
    confidence: high
    valid_from: null
    valid_until: null
sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Romania, with the authority's name, address, website and head."
  - title: "Legea nr. 102/2005 — republicare (PDF)"
    url: "https://www.dataprotection.ro/servlet/ViewDocument?id=1563"
    publisher: "ANSPDCP"
    accessed: "2026-11-30"
    note: "Read directly: Articles 1 and 6."
---

# National Supervisory Authority for Personal Data Processing (Romania)

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page, read directly. Its founding law, [[RO-LEGE-102-2005]], was read the same day on its own site
> (dataprotection.ro).

## Relationships

Part of [[RO]]; `governed-by` [[RO-LEGE-102-2005]]; `participates-in` [[EU-EDPB]].
