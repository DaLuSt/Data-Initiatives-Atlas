---
id: NP
type: country
name: "Nepal"
alternative_names:
  - "Federal Democratic Republic of Nepal"
description: >
  Country anchor entity for Nepal. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: NP
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-09"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - NP-PRIVACY-ACT
  - UN
relationships:
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "BIMSTEC's Member States page (read directly 2026-11-01) lists Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka and Thailand. Nepal is one of the seven."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Nepal' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Nepal' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Nepal' with 'Date of Admission: 14-12-1955'."
  - title: "The Privacy Act, 2075 (2018) — English text (Act Number 14 of the year 2075)"
    url: "https://lpr.adb.org/sites/default/files/resource/%5Bnid%5D/nepal-the-privacy-act-2075-2018-english.pdf"
    publisher: "Nepal Law Commission text, hosted by the Asian Development Bank"
    accessed: "2026-10-09"
  - title: "वैयक्तिक गोपनीयता सम्बन्धी ऐन, २०७५ (The Privacy Act, 2075)"
    url: "https://lawcommission.gov.np/content/12261/the-privacy-act-2075/"
    publisher: "Nepal Law Commission"
    accessed: "2026-10-09"
---

# Nepal

## Description

Nepal (ISO 3166-1 alpha-2: **`NP`**) is a **base country anchor**. It is here because the Atlas models Nepal's Privacy Act, 2075 (2018).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
