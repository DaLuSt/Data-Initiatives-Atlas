---
id: MY
type: country
name: "Malaysia"
description: >
  Country anchor entity for Malaysia. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: MY
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - MY-JPDP
  - MY-PDPA-2010
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "The 2016 Framework's preamble (read directly 2026-10-23) names Malaysia among the ten ASEAN Member States that participate."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Malaysia' with 'Date of Admission: 17-09-1957'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1957-09-17
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'MALAYSIA' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Malaysia with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Malaysia' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Malaysia' with 'Date of Admission: 17-09-1957'."
  - title: "Jabatan Perlindungan Data Peribadi (PDP), Malaysia — home page"
    url: "https://www.pdp.gov.my/"
    publisher: "Jabatan Perlindungan Data Peribadi (Malaysia)"
    accessed: "2026-10-16"
    note: "Read in Malay; the site's English pages returned the same page."
---

# Malaysia

## Description

Malaysia (ISO 3166-1 alpha-2: **`MY`**) is a **base country anchor**. It carries the Personal Data Protection Department ([[MY-JPDP]]) and the Personal Data Protection Act 2010 ([[MY-PDPA-2010]]), both from the Department's home page; the Act's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Act's text and its 2024 amendments, MyDIGITAL and the national digital strategies, and the Malaysian Communications and Multimedia Commission were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
