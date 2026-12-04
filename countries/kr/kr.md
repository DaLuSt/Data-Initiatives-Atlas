---
id: KR
type: country
name: "Republic of Korea"
alternative_names:
  - "South Korea"
  - "Korea, Republic of"
description: >
  Country anchor entity for Republic of Korea. A base anchor: it exists
  because the Atlas models the sourced national entities listed in its
  index, and it carries no more than that.

level: national
country: KR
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
  - KR-PIPC
  - UN
relationships:
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists the Republic of Korea as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Republic of Korea' with 'Date of Admission: 17-09-1991'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1991-09-17
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Republic of Korea with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Republic of Korea' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Republic of Korea' with 'Date of Admission: 17-09-1991'."
  - title: "Personal Information Protection Commission — English home"
    url: "https://www.pipc.go.kr/eng/index.do"
    publisher: "Personal Information Protection Commission (Republic of Korea)"
    accessed: "2026-10-11"
---

# Republic of Korea

## Description

Republic of Korea (ISO 3166-1 alpha-2: **`KR`**) is a **base country anchor**. It carries the privacy regulator ([[KR-PIPC]]), from its English site. **The Personal Information Protection Act is not recorded as an entity**: its text was not read (the law page is a 404 at the address tried).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
