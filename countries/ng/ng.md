---
id: NG
type: country
name: "Nigeria"
description: >
  Country anchor entity for Nigeria. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: NG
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
  - NG-NDPC
  - NG-NDPA-2023
  - NG-NDPA-GAID-2025
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Federal Republic of Nigeria (Nigeria) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Nigeria is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Nigeria' with 'Date of Admission: 07-10-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-10-07
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Federal Republic of NIGERIA' with 'Member since 1986' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Nigeria' with 'Date of Admission: 07-10-1960'."
  - title: "About Us — Nigeria Data Protection Commission"
    url: "https://ndpc.gov.ng/about-us/"
    publisher: "Nigeria Data Protection Commission"
    accessed: "2026-10-16"
---

# Nigeria

## Description

Nigeria (ISO 3166-1 alpha-2: **`NG`**) is a **base country anchor**. It carries the Nigeria Data Protection Act 2023 ([[NG-NDPA-2023]]), the Nigeria Data Protection Commission ([[NG-NDPC]]) and the Commission's General Application and Implementation Directive of 2025 ([[NG-NDPA-GAID-2025]]), all from the Commission's own site; the Act's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
