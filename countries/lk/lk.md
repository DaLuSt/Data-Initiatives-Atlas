---
id: LK
type: country
name: "Sri Lanka"
alternative_names:
  - "Democratic Socialist Republic of Sri Lanka"
description: >
  Country anchor entity for Sri Lanka. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: LK
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - LK-DPA
  - LK-PDPA-2022
  - UN
relationships:
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "BIMSTEC's Member States page (read directly 2026-11-01) lists Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka and Thailand. Sri Lanka is one of the seven."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Sri Lanka' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Sri Lanka' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Sri Lanka' with 'Date of Admission: 14-12-1955'."
  - title: "Data Protection Authority, Sri Lanka — home"
    url: "https://www.dpa.gov.lk/"
    publisher: "Data Protection Authority, Sri Lanka"
    accessed: "2026-10-11"
---

# Sri Lanka

## Description

Sri Lanka (ISO 3166-1 alpha-2: **`LK`**) is a **base country anchor**. It carries the Personal Data Protection Act ([[LK-PDPA-2022]]) and the Authority it set up ([[LK-DPA]]), both from the Authority's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
