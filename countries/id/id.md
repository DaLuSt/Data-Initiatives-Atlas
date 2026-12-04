---
id: ID
type: country
name: "Indonesia"
description: >
  Country anchor entity for Indonesia. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: ID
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
  - ID-KOMDIGI
  - ID-PERMEN-KOMINFO-20-2016
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Indonesia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Indonesia' with 'Date of Admission: 28-09-1950'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1950-09-28
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of INDONESIA' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Indonesia with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Indonesia' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Indonesia' with 'Date of Admission: 28-09-1950'."
  - title: "Peraturan Menteri Komunikasi dan Informatika Nomor 20 Tahun 2016 — JDIH Kementerian Komunikasi dan Digital"
    url: "https://jdih.komdigi.go.id/produk_hukum/view/id/553/t/peraturan+menteri+komunikasi+dan+informatika+nomor+20+tahun+2016"
    publisher: "Kementerian Komunikasi dan Digital (Komdigi), Indonesia"
    accessed: "2026-11-01"
---

# Indonesia

## Description

Indonesia (ISO 3166-1 alpha-2: **`ID`**) is a **base country anchor**. It carries the Ministry of Communication and Digital ([[ID-KOMDIGI]]) and its 2016 Regulation on Personal Data Protection in Electronic Systems ([[ID-PERMEN-KOMINFO-20-2016]]), both from the ministry's legal documentation site (JDIH), which publishes the regulation's record and text. Law No. 27 of 2022 on Personal Data Protection and any authority it provides for are not here: the ministry's list does not carry it and no readable official page for it was found.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: Law No. 27 of 2022, the Electronic Information and Transactions Law and the national cyber and crypto agency, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
