---
id: KH
type: country
name: "Cambodia"
alternative_names:
  - "Kingdom of Cambodia"
description: >
  Country anchor entity for Cambodia. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: KH
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - KH-NIS
  - KH-LAW-STATISTICS-2015
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Cambodia' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Cambodia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Cambodia' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Cambodia' with 'Date of Admission: 14-12-1955'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Cambodia', M49 code 116, ISO-alpha2 code KH, ISO-alpha3 code KHM."
  - title: "Cambodia — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Cambodia"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Kingdom of Cambodia' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Cambodia

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `KH` and the date of UN admission (1955-12-14) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Kingdom of Cambodia" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Cambodia (ISO 3166-1 alpha-2: **`KH`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Cambodia have somewhere to attach. Since 2026-11-30 it carries the national
statistics office ([[KH-NIS]]), from the UN Statistics Division's list and the office's own site.
