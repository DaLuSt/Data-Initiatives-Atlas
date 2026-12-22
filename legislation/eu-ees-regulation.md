---
id: EU-EES-REGULATION
type: regulation
name: "Regulation (EU) 2017/2226 establishing an Entry/Exit System (EES)"
alternative_names:
  - "EES Regulation"
  - "Regulation (EU) 2017/2226"
description: >
  EU regulation of 30 November 2017 (OJ L 327 of 9 December 2017; in force 29 December 2017) establishing the Entry/Exit System to record the date, time and place of entry and exit of third-country nationals crossing the external borders, calculate the duration of authorised stays and generate alerts when they expire, with eu-LISA responsible for the EES Central System.

level: regional
country: null
region: EU

status: active
confidence: high
coverage: medium
verification: primary-source

start_date: 2017-12-29
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-NATIONAL-SECURITY
organisations:
  - EU-LISA
related_entities:
  - EU
  - EU-LISA
  - EU-IT-SYSTEMS-INTEROPERABILITY
relationships:
  - type: part-of
    target: EU
    source: fact
    evidence: "Regulation (EU) 2017/2226 establishing an Entry/Exit System (EES), read through the Publications Office's CELEX resource 32017R2226 (2026-12-10). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: EU-LISA
    source: fact
    evidence: "Read in the consolidated Regulation (Article 37(3), 2026-12-22): 'eu-LISA shall be responsible for the operational management of the EES Central System and the CIR, the NUIs and the Secure Communication Channel between the EES Central System and the VIS Central System'."
    confidence: high
    valid_from: null
    valid_until: null

identifiers:
  celex: "32017R2226"
  eli: "http://data.europa.eu/eli/reg/2017/2226/oj"
sources:
  - title: "Regulation (EU) 2017/2226 establishing an Entry/Exit System (EES)"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R2226"
    publisher: "Official Journal of the European Union (read through the Publications Office's CELEX resource, 32017R2226)"
    accessed: "2026-12-10"
  - title: "Consolidated text of 2026-06-12 (CELEX 02017R2226-20260612)"
    url: "https://publications.europa.eu/resource/celex/02017R2226-20260612"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-22"
---

# Regulation (EU) 2017/2226 establishing an Entry/Exit System (EES)

## Description

Read in the Official Journal text served by the Publications Office on 2026-12-10, and re-read on 2026-12-22 in the
consolidated text of 2026-06-12.

- **Dates:** adopted 30 November 2017; OJ L 327 of 9 December 2017; in force on the twentieth day after publication,
  **29 December 2017** (`start_date`). The date the EES started operations was not read.
- **Article 1:** an Entry/Exit System for (a) recording the date, time and place of entry and exit of third-country
  nationals at the borders where it operates; (b) calculating the duration of their authorised stay; (c) alerting
  Member States when the authorised stay has expired; and further purposes.
- **eu-LISA** is responsible for the EES Central System and the common identity repository (CIR), the national uniform interfaces and the secure channel to VIS.

`related-to` [[EU-LISA]] for its operational management (a regulation is not itself "maintained", so not
`maintained-by`). Its system is one of the six that [[EU-IT-SYSTEMS-INTEROPERABILITY]] connects.

## Not researched

The date the system started (or starts) operations and implementing acts.
