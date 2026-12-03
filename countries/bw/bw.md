---
id: BW
type: country
name: "Botswana"
alternative_names:
  - "Republic of Botswana"
description: >
  Country anchor entity for Botswana. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: BW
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
  - BW-IDPC
  - BW-DPA-2024
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Botswana (Botswana) among the 55 Member States, with 'Date of joining the OAU or AU': 31 October 1966."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. Botswana is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Act 18 of 2024 — Data Protection Act (Botswana e-Laws, Attorney General's Chambers)"
    url: "https://e-laws.botswanalaws.com/?p=2905"
    publisher: "Attorney General's Chambers, Government of Botswana"
    accessed: "2026-10-11"
---

# Botswana

## Description

Botswana (ISO 3166-1 alpha-2: **`BW`**) is a **base country anchor**. It carries the Data Protection Act, 2024 ([[BW-DPA-2024]]) and the Commission it continues ([[BW-IDPC]]), both known from the Attorney General's Chambers' e-Laws listing; the Act's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
