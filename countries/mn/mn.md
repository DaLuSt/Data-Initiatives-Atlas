---
id: MN
type: country
name: "Mongolia"
description: >
  Country anchor entity for Mongolia. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: MN
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - MN-CRC
  - MN-LAW-PERSONAL-INFORMATION-2021
  - MN-LAW-ELECTRONIC-SIGNATURES-2011
  - MN-LAW-COMMUNICATIONS-2001
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Mongolia' with 'Date of Admission: 27-10-1961'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1961-10-27
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Mongolia' with year of membership 1991. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Mongolia' with 'Date of Admission: 27-10-1961'."
  - title: "Laws of Mongolia — Communications Regulatory Commission (English)"
    url: "https://crc.gov.mn/en/documents/mongol-ulsyn-xuuliud"
    publisher: "Communications Regulatory Commission of Mongolia"
    accessed: "2026-11-01"
---

# Mongolia

## Description

Mongolia (ISO 3166-1 alpha-2: **`MN`**) is a **base country anchor**. It carries the Communications Regulatory Commission ([[MN-CRC]]) and three laws from the Commission's own list of the laws of Mongolia, with the English titles it gives: on the protection of personal information ([[MN-LAW-PERSONAL-INFORMATION-2021]]), on electronic signatures ([[MN-LAW-ELECTRONIC-SIGNATURES-2011]]) and on communications ([[MN-LAW-COMMUNICATIONS-2001]]). Since 2026-12-22 it also carries the National Human Rights Commission ([[MN-NHRCM]]), the data protection authority, read in the laws on `legalinfo.mn`, which now answers.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the cyber security law, the ministry responsible for digital development and the national statistics office, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
