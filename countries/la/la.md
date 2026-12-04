---
id: LA
type: country
name: "Lao People's Democratic Republic"
alternative_names:
  - "Laos"
description: >
  Country anchor entity for Lao People's Democratic Republic. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: LA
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
  - UN
  - LA-MTC
  - LA-ELECTRONIC-DATA-PROTECTION-LAW-2017
  - LA-CYBERSECURITY-LAW-2025
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Lao People’s Democratic Republic' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Lao PDR is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Lao People's Democratic Republic' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Lao People’s Democratic Republic' with 'Date of Admission: 14-12-1955'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Lao People's Democratic Republic', M49 code 418, ISO-alpha2 code LA, ISO-alpha3 code LAO."
  - title: "Lao People's Democratic Republic — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Laos"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Laos' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Lao People's Democratic Republic

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `LA` and the date of UN admission (1955-12-14) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Laos" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Lao People's Democratic Republic (ISO 3166-1 alpha-2: **`LA`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Lao People's Democratic Republic have somewhere to attach. Since 2026-11-30 it carries the Law on Electronic Data Protection
of 2017 ([[LA-ELECTRONIC-DATA-PROTECTION-LAW-2017]]) and the Law on Cybersecurity of 2025
([[LA-CYBERSECURITY-LAW-2025]]), read as scans on the Ministry of Technology and Communications' site ([[LA-MTC]]).
