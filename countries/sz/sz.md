---
id: SZ
type: country
name: "Eswatini"
description: >
  Country anchor entity for Eswatini. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: SZ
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
  - SZ-ESCCOM
  - SZ-DPA-2022
  - SZ-ESCCOM-ACT-2013
  - SZ-SZCIRT
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Kingdom of Eswatini (Eswatini) among the 55 Member States, with 'Date of joining the OAU or AU': 24 September 1968."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Eswatini is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Eswatini is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Eswatini' with 'Date of Admission: 24-09-1968'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1968-09-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Eswatini' with 'Date of Admission: 24-09-1968'."
  - title: "Eswatini Data Protection Authority — home page"
    url: "https://www.edpa.org.sz/"
    publisher: "Eswatini Communications Commission (ESCCOM)"
    accessed: "2026-11-01"
---

# Eswatini

## Description

Eswatini (ISO 3166-1 alpha-2: **`SZ`**) is a **base country anchor**. It carries the telecommunications regulator ([[SZ-ESCCOM]]) and the law the Data Protection Act, 2022 ([[SZ-DPA-2022]]), from the regulator's own site; the law's text was not opened. The Commission also runs the national computer incident response team ([[SZ-SZCIRT]]).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
