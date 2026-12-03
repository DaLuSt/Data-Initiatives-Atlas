---
id: GY
type: country
name: "Guyana"
alternative_names:
  - "Co-operative Republic of Guyana"
description: >
  Country anchor entity for Guyana. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: GY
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
  - GY-DPA
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Guyana is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Guyana' with 'Date of Admission: 20-09-1966'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1966-09-20
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Cooperative Republic of GUYANA' with 'Member since 1998' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Guyana' with 'Date of Admission: 20-09-1966'."
  - title: "Data Protection Bill 2023 (Guyana), Ministry of Legal Affairs"
    url: "https://mola.gov.gy/bills/DATA%20PROTECTION%20BILL%2020231694715430.pdf"
    publisher: "Ministry of Legal Affairs, Guyana"
    accessed: "2026-10-11"
---

# Guyana

## Description

Guyana (ISO 3166-1 alpha-2: **`GY`**) is a **base country anchor**. It carries the Data Protection Act 2023 ([[GY-DPA]]), known from the Ministry of Legal Affairs' published Bill; whether the Act is in force, and who the Commissioner is, were not established from a primary source.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
