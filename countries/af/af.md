---
id: AF
type: country
name: "Afghanistan"
description: >
  Country anchor entity for Afghanistan. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Since 2026-12-01 it carries its telecommunications
  regulator.

level: national
country: AF
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - AF-ATRA
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Afghanistan' with 'Date of Admission: 19-11-1946'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1946-11-19
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Islamic Republic of AFGHANISTAN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Afghanistan' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Afghanistan' with 'Date of Admission: 19-11-1946'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Afghanistan', M49 code 004, ISO-alpha2 code AF, ISO-alpha3 code AFG."
---

# Afghanistan

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `AF` and the date of UN admission (1946-11-19) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.

## Description

Afghanistan (ISO 3166-1 alpha-2: **`AF`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Afghanistan have somewhere to attach. Since 2026-12-01 it carries the Afghanistan Telecom Regulatory Authority ([[AF-ATRA]]), read on its own site.
