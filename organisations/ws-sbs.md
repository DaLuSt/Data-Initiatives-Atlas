---
id: WS-SBS
type: organisation
name: "Samoa Bureau of Statistics"
alternative_names:
  - "SBS"
description: >
  Samoa's statistics bureau, whose National ID Division runs the national
  digital identification system under the National Digital Identification
  Act 2024.

level: national
country: WS
region: null

status: active
organisation_role: executive
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - WS
  - WS-NDIA-2024
relationships:
  - type: part-of
    target: WS
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. sbs.gov.ws, read directly (2026-10-11), is the site of the Samoa Bureau of Statistics, whose National ID Division runs the National Digital ID system."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: WS-NDIA-2024
    source: fact
    evidence: "The Bureau's own National ID page (sbs.gov.ws/national-id, read directly 2026-10-11, recorded on WS-NDIA-2024): the National ID Division of the Bureau runs the National Digital ID system and the page links the 'National Digital Identification Act 2024'. Medium: the Act's text was not read, so the section giving the Bureau its role is not quoted (roadmap #770)."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "National ID — Samoa Bureau of Statistics"
    url: "https://sbs.gov.ws/national-id"
    publisher: "Samoa Bureau of Statistics"
    accessed: "2026-10-11"
---

# Samoa Bureau of Statistics (SBS)

> **Created 2026-10-11** (roadmap #471, Samoa). One page on its own site was read directly.

## Description

The Bureau's National ID Division is the body that "establish[es] and maintain[s] the National Digital ID system for Samoan citizens and residents" under the National Digital Identification Act 2024 ([[WS-NDIA-2024]]). The Bureau's statistical role, legal basis and date of creation were not read.

## Relationships

`part-of` [[WS]] (anchor edge).
