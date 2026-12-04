---
id: MV
type: country
name: "Maldives"
description: >
  Country anchor entity for Maldives. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: MV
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
  - MV-CAM
  - MV-TELECOM-LAW-2015
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Maldives' with 'Date of Admission: 21-09-1965'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1965-09-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of MALDIVES' with 'Member since 1976' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Maldives' with year of membership 1978. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Maldives' with 'Date of Admission: 21-09-1965'."
  - title: "About Us — Communications Authority of Maldives"
    url: "https://www.cam.gov.mv/aboutus.htm"
    publisher: "Communications Authority of Maldives (CAM)"
    accessed: "2026-11-01"
---

# Maldives

## Description

Maldives (ISO 3166-1 alpha-2: **`MV`**) is a **base country anchor**. It carries the telecommunications regulator ([[MV-CAM]]) and the law the Maldives Telecommunications Law 2015 ([[MV-TELECOM-LAW-2015]]), from the regulator's own site; the law's text was not opened. No Maldivian data protection law was looked for on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
