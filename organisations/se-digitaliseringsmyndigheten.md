---
id: SE-DIGITALISERINGSMYNDIGHETEN
type: organisation
name: "Digitaliseringsmyndigheten"
name_en: "Digitaliseringsmyndigheten (Swedish digitalisation authority)"
alternative_names:
  - "Digitaliseringsmyndigheten (Swedish digitalisation authority)"
description: >
  A new Swedish state authority with overall responsibility for the digitalisation of society, starting on 1 January 2027. It takes over electronic communications and the coordination of digital government, and becomes the supervisory authority for the EU Data Governance Act.

level: national
country: SE
region: EU

status: planned
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: 2027-01-01
end_date: null
last_verified: "2026-12-24"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: part-of
    target: SE
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2026:1769), § 1: 'Digitaliseringsmyndigheten har ett övergripande ansvar för samhällets digitalisering'. A state authority of Sweden. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2027-01-01
    valid_until: null
  - type: governed-by
    target: SE-LAG-2024-500
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2024:502), § 3, in the wording that applies from 1 January 2027: 'Digitaliseringsmyndigheten är tillsynsmyndighet enligt lagen (2024:500)'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: SE-DIGG
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2026:1769), transitional provision 2: it repeals 'förordningen (2018:1486) med instruktion för Myndigheten för digital förvaltning'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: SE-PTS
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2026:1769), transitional provision 2: it repeals 'förordningen (2007:951) med instruktion för Post- och telestyrelsen'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Förordning (2026:1769) med instruktion för Digitaliseringsmyndigheten"
    url: "https://data.riksdagen.se/dokument/sfs-2026-1769.html"
    publisher: "Sveriges riksdag"
    accessed: "2026-12-24"
  - title: "Förordning (2024:502) med kompletterande bestämmelser till EU:s dataförvaltningsförordning, as amended up to SFS 2026:2093"
    url: "https://data.riksdagen.se/dokument/sfs-2024-502.html"
    publisher: "Sveriges riksdag"
    accessed: "2026-12-24"
---

# Digitaliseringsmyndigheten (Swedish digitalisation authority)

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Task (§ 1):** overall responsibility for the digitalisation of society, including electronic communications and shared digital government.
- **Replaces:** the ordinance repeals the instructions of the Post and Telecom Authority ([[SE-PTS]]) and of the Agency for Digital Government ([[SE-DIGG]]).
- **Data Governance Act:** supervisory authority from 1 January 2027 (Ordinance (2024:502), § 3).
- **Start:** Ordinance (2026:1769), issued on 3 September 2026, enters into force on 1 January 2027.

The English name is a description; no official one was read.
