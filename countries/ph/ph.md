---
id: PH
type: country
name: "Philippines"
alternative_names:
  - "Republic of the Philippines"
description: >
  Country anchor entity for Philippines. A base anchor: it exists because
  the Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: PH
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
  - PH-DPA
  - PH-NPC
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "The ASEAN Framework on Personal Data Protection's preamble (2016, read directly 2026-10-23) names the Philippines among the ten ASEAN Member States that participate."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists the Philippines as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Philippines' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists The Philippines with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Philippines' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Philippines' with 'Date of Admission: 24-10-1945'."
  - title: "Republic Act No. 10173, the Data Privacy Act of 2012"
    url: "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html"
    publisher: "The Lawphil Project (Arellano Law Foundation)"
    accessed: "2026-10-09"
---

# Philippines

## Description

Philippines (ISO 3166-1 alpha-2: **`PH`**) is a **base country anchor**. It is here because the Atlas models the Data Privacy Act of 2012 and the National Privacy Commission it creates.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
