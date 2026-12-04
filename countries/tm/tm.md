---
id: TM
type: country
name: "Turkmenistan"
description: >
  Country anchor entity for Turkmenistan. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: TM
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
  - TM-STAT
  - TM-LAW-288-IV-2012
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Turkmenistan' with 'Date of Admission: 02-03-1992'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1992-03-02
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Turkmenistan' with 'Member since 1992' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Turkmenistan' with year of membership 2000. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Turkmenistan' with 'Date of Admission: 02-03-1992'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Turkmenistan', M49 code 795, ISO-alpha2 code TM, ISO-alpha3 code TKM."
---

# Turkmenistan

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `TM` and the date of UN admission (1992-03-02) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.

## Description

Turkmenistan (ISO 3166-1 alpha-2: **`TM`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Turkmenistan have somewhere to attach. Since 2026-11-30 it carries the national
statistics office ([[TM-STAT]]), from the office's own site.
