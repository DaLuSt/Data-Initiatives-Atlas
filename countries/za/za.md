---
id: ZA
type: country
name: "South Africa"
alternative_names:
  - "Republic of South Africa"
description: >
  Country anchor entity for South Africa. A base anchor: it exists because
  the Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: ZA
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
  - ZA-POPIA
  - ZA-INFO-REGULATOR
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of South Africa (South Africa) among the 55 Member States, with 'Date of joining the OAU or AU': 6 June 1994."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. South Africa is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'South Africa' with 'Date of Admission: 07-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-07
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'South Africa' with 'Date of Admission: 07-11-1945'."
  - title: "Protection of Personal Information Act 4 of 2013 — South African Government"
    url: "https://www.gov.za/documents/protection-personal-information-act"
    publisher: "Government of South Africa (gov.za)"
    accessed: "2026-10-11"
  - title: "Information Regulator (South Africa) — home"
    url: "https://inforegulator.org.za/"
    publisher: "Information Regulator (South Africa)"
    accessed: "2026-10-11"
---

# South Africa

## Description

South Africa (ISO 3166-1 alpha-2: **`ZA`**) is a **base country anchor**. It carries POPIA ([[ZA-POPIA]]) and the Information Regulator ([[ZA-INFO-REGULATOR]]), both from official pages. The Promotion of Access to Information Act, 2000 is named by the Regulator but not recorded as an entity.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
