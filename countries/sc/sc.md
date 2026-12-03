---
id: SC
type: country
name: "Seychelles"
description: >
  Country anchor entity for Seychelles. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: SC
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
  - SC-INFOCOM
  - SC-DPA-2023
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Seychelles (Seychelles) among the 55 Member States, with 'Date of joining the OAU or AU': 29 June 1976."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Seychelles is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. Seychelles is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Seychelles' with 'Date of Admission: 21-09-1976'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1976-09-21
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Seychelles' with 'Date of Admission: 21-09-1976'."
  - title: "Data Protection — Information Commission (Seychelles)"
    url: "https://www.infocom.sc/data-protection/"
    publisher: "Information Commission of Seychelles"
    accessed: "2026-10-16"
---

# Seychelles

## Description

Seychelles (ISO 3166-1 alpha-2: **`SC`**) is a **base country anchor**. It carries the Data Protection Act, 2023 ([[SC-DPA-2023]]) and the Information Commission ([[SC-INFOCOM]]), both from the Commission's own data-protection page; the Act's text was not read (the Gazette site returned a 403).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
