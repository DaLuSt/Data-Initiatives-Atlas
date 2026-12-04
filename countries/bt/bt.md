---
id: BT
type: country
name: "Bhutan"
description: >
  Country anchor entity for Bhutan. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: BT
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
  - BT-BICMA
  - BT-ICM-ACT-2018
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Bhutan' with 'Date of Admission: 21-09-1971'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1971-09-21
    valid_until: null
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "The BIMSTEC Charter (signed scan on bimstec.org, page 1 read 2026-12-03), preamble: 'We, the peoples of the Member States ... represented by the Heads of State or Government of the People’s Republic of Bangladesh, Kingdom of Bhutan, the Republic of India, the Republic of the Union of Myanmar, Nepal, the Democratic Socialist Republic of Sri Lanka, and the Kingdom of Thailand'. Bhutan is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Bhutan' with year of membership 1982. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Bhutan' with 'Date of Admission: 21-09-1971'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Bhutan', M49 code 064, ISO-alpha2 code BT, ISO-alpha3 code BTN."
---

# Bhutan

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `BT` and the date of UN admission (1971-09-21) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.

## Description

Bhutan (ISO 3166-1 alpha-2: **`BT`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Bhutan have somewhere to attach. Since 2026-11-29 it carries the Bhutan InfoComm and Media Authority ([[BT-BICMA]]) and the Information,
Communications and Media Act of Bhutan 2018 ([[BT-ICM-ACT-2018]]), both from the Authority's own site, read directly.
