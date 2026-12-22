---
id: SG
type: country
name: "Singapore"
alternative_names:
  - "Republic of Singapore"
description: >
  Country anchor entity for Singapore. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: SG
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
  - SG-PDPC
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "The ASEAN Framework on Personal Data Protection's preamble (2016, read directly 2026-10-23) names Singapore among the ten ASEAN Member States that participate."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Singapore as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Singapore' with 'Date of Admission: 21-09-1965'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1965-09-21
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Singapore with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Singapore' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Singapore' with 'Date of Admission: 21-09-1965'."
  - title: "About PDPC — Personal Data Protection Commission"
    url: "https://pdpc.gov.sg/Who-We-Are/About-Us"
    publisher: "Personal Data Protection Commission (Singapore)"
    accessed: "2026-10-11"
---

# Singapore

## Description

Singapore (ISO 3166-1 alpha-2: **`SG`**) is a **base country anchor**. It carries the data-protection commission ([[SG-PDPC]]) from its own site's structure. It also carries the Personal Data Protection Act 2012 ([[SG-PDPA-2012]]), from the Commission's page on the Act: Singapore Statutes Online returns a 403, so the Act's own text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
