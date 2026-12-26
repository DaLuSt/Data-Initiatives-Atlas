---
id: VN
type: country
name: "Viet Nam"
description: >
  Country anchor entity for Viet Nam. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: VN
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-08"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - VN-LAW-91-2025
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Viet Nam is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Viet Nam' with 'Date of Admission: 20-09-1977'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1977-09-20
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Viet Nam with '14-15 Nov 1998' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Viet Nam' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Viet Nam' with 'Date of Admission: 20-09-1977'."
  - title: "Triển khai thi hành Luật Bảo vệ dữ liệu cá nhân (State Bank of Viet Nam)"
    url: "https://sbv.gov.vn/en/w/tri%E1%BB%83n-khai-thi-h%C3%A0nh-lu%E1%BA%ADt-b%E1%BA%A3o-v%E1%BB%87-d%E1%BB%AF-li%E1%BB%87u-c%C3%A1-nh%C3%A2n-1"
    publisher: "State Bank of Viet Nam"
    accessed: "2026-11-08"
---

# Viet Nam

## Description

Viet Nam (ISO 3166-1 alpha-2: **`VN`**) is a **base country anchor**. It carries the law Law on Personal Data Protection No. 91/2025/QH15 ([[VN-LAW-91-2025]]). The Law was read in the Official Gazette on 2026-12-26, as were the Law on Digital Transformation ([[VN-LAW-148-2025]]) and the Law on Cybersecurity ([[VN-LAW-116-2025]]). Since 2026-12-22 it also carries the implementing decree ([[VN-DECREE-356-2025]]), read in the Official Gazette, and the Ministry of Public Security ([[VN-MPS]]).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
