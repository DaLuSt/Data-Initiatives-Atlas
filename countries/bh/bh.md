---
id: BH
type: country
name: "Bahrain"
description: >
  Country anchor entity for Bahrain. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: BH
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - BH-PDPL-2018
  - BH-MOJ
  - BH-NCSC
  - BH-NCSS-2025-2028
  - BH-NDES
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Bahrain' with 'Date of Admission: 21-09-1971'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1971-09-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Kingdom of BAHRAIN' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bahrain' with 'Date of Admission: 21-09-1971'."
  - title: "Personal Data Protection — Bahrain National Portal"
    url: "https://www.bahrain.bh/wps/portal/en/BNP/ExploreBahrain/CyberSecurity"
    publisher: "Information & eGovernment Authority, Kingdom of Bahrain (National Portal)"
    accessed: "2026-11-01"
---

# Bahrain

## Description

Bahrain (ISO 3166-1 alpha-2: **`BH`**) is a **base country anchor**. It carries the Personal Data Protection Law ([[BH-PDPL-2018]]) and the Ministry of Justice, Islamic Affairs and Waqf ([[BH-MOJ]]) that performs the tasks of the Personal Data Protection Authority, the National Cyber Security Centre ([[BH-NCSC]]) and its strategy for 2025-2028 ([[BH-NCSS-2025-2028]]), and the National Digital Economy Strategy ([[BH-NDES]]), from the National Portal's own pages and the Centre's site; the Law's Arabic text and the strategies' documents were not opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Information & eGovernment Authority, the Telecommunications Regulatory Authority, the national open data portal and the electronic transactions law, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
