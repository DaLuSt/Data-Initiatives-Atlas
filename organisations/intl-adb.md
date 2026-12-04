---
id: INTL-ADB
type: organisation
name: "Asian Development Bank (ADB)"
alternative_names:
  - "ADB"
description: >
  A multilateral development bank for Asia and the Pacific, founded in 1966 and owned by 69 members, 50 of them from the
  region. In the Atlas for its data programme: its Data and Statistics work publishes the annual Key Indicators for Asia
  and the Pacific and Basic Statistics (data on 47 economies, tracking development and SDG indicators), and runs the ADB
  Data Library.

level: international
country: null
region: null

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: 1966-12-19
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-FINANCE
organisations: []
related_entities:
  - INTL-ADB-KEY-INDICATORS
  - INTL-WBG
relationships:
  - type: related-to
    target: INTL-ADB-KEY-INDICATORS
    source: fact
    evidence: "ADB's Data and Statistics page and its 'Key Indicators (KI) for Asia and the Pacific Series' page (read directly 2026-12-04) list the series among ADB's publications, the 2026 edition published 31 August 2026."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "About ADB"
    url: "https://www.adb.org/who-we-are/about"
    publisher: "Asian Development Bank"
    accessed: "2026-12-04"
  - title: "Data and Statistics — ADB"
    url: "https://www.adb.org/what-we-do/data/main"
    publisher: "Asian Development Bank"
    accessed: "2026-12-04"
---

# Asian Development Bank (ADB)

> **Created 2026-12-04** (roadmap #511; under `metadata/ontology.md`'s default of 2026-11-01, a regional development bank is added once a data programme of its own is read, as an `organisation` at `level: international`). Read directly on `adb.org`: the About page and the Data and Statistics page. The ADB Data Library (`data.adb.org`) answers 403.

**Updated the same day.** The About page's history says ADB "opened on 19 December 1966, with 31 members", which is now `start_date`. Its Members section says ADB "has grown to encompass 69 members—of which 50 are from within Asia and the Pacific and 19 outside", and lists them with their year of membership; the table read lists 68 (50 regional, 18 non-regional), one fewer than the text, which is recorded rather than resolved. Sixty-six are `member-of` it; Hong Kong, China and Taipei,China have no anchor.

## What is sourced

"ADB is a leading multilateral development bank supporting sustainable, inclusive, and resilient growth across Asia and the Pacific ... Founded in 1966, ADB is owned by 69 members—50 from the region." Its Data and Statistics page lists the Key Indicators for Asia and the Pacific 2026 (August 2026) and Basic Statistics 2026 (April 2026), which "presents data for 47 economies in Asia and the Pacific on development indicators tracking progress toward the Sustainable Development Goals".

## Relationships

`related-to` [[INTL-ADB-KEY-INDICATORS]], its statistical series; 66 members are `member-of` it. [[INTL-WBG]] is the other development bank in the Atlas; no relationship between them is asserted.

## Sources

Listed in frontmatter, read directly.
