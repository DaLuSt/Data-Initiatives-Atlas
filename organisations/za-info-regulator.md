---
id: ZA-INFO-REGULATOR
type: organisation
name: "Information Regulator (South Africa)"
alternative_names:
  - "Information Regulator"
  - "the Regulator"
description: >
  South Africa's independent data-protection and access-to-information
  regulator, established under section 39 of POPIA and accountable to the
  National Assembly. It also enforces the Promotion of Access to Information
  Act, 2000.

level: national
country: ZA
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - ZA-PAIA
  - ZA
  - ZA-POPIA
relationships:
  - type: related-to
    target: ZA-PAIA
    source: fact
    evidence: "inforegulator.org.za, read directly (2026-10-11): the Regulator is 'empowered to monitor and enforce compliance by public and private bodies' with the Protection of Personal Information Act and with the Promotion of Access to Information Act, 2000 (Act 2 of 2000). An enforcement role under a law that did not create it, so related-to; the amendments that gave it this role were not read."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: ZA
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. inforegulator.org.za, read directly (2026-10-11): 'The Information Regulator (South Africa) is an independent body established in terms of section 39 of the Protection of Personal Information Act 4 of 2013. It is subject only to the law and the constitution and it is accountable to the national assembly.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: ZA-POPIA
    source: fact
    evidence: "inforegulator.org.za, read directly (2026-10-11): the Regulator is 'established in terms of section 39' of the Act and is 'empowered to monitor and enforce compliance by public and private bodies' with it and with the Promotion of Access to Information Act, 2000 (Act 2 of 2000)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Information Regulator (South Africa) — home"
    url: "https://inforegulator.org.za/"
    publisher: "Information Regulator (South Africa)"
    accessed: "2026-10-11"
---

# Information Regulator (South Africa)

> **Created 2026-10-11** (roadmap #474, South Africa). Its home page was read directly on a runner.

## Description

An independent body established under section 39 of [[ZA-POPIA]], subject only to the law and the Constitution and accountable to the National Assembly. It has a **dual mandate**: it monitors and enforces compliance with POPIA and with the Promotion of Access to Information Act, 2000 (PAIA, Act 2 of 2000). Its site covers registration of Information Officers, complaints, enforcement notices, PAIA resources and fees, a section on Acts, rules of procedure and Government Gazette notices, and invitations for public comment (for example on regulations on processing health or sex-life data under section 112(2)(c), 30 September 2025).

## Relationships

`part-of` [[ZA]] (anchor edge); `governed-by` [[ZA-POPIA]].
