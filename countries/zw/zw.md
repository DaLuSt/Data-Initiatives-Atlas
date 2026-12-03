---
id: ZW
type: country
name: "Zimbabwe"
description: >
  Country anchor entity for Zimbabwe. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: ZW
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
  - ZW-POTRAZ
  - ZW-CDPA-2021
  - ZW-SI-155-2024
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Zimbabwe (Zimbabwe) among the 55 Member States, with 'Date of joining the OAU or AU': 18 June 1980."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Zimbabwe is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. Zimbabwe is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Zimbabwe' with 'Date of Admission: 25-08-1980'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1980-08-25
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Zimbabwe' with 'Date of Admission: 25-08-1980'."
  - title: "Potraz in brief"
    url: "https://www.potraz.gov.zw/?page_id=365"
    publisher: "Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ)"
    accessed: "2026-10-16"
---

# Zimbabwe

## Description

Zimbabwe (ISO 3166-1 alpha-2: **`ZW`**) is a **base country anchor**. It carries the Cyber and Data Protection Act ([[ZW-CDPA-2021]]), read as text, the regulator that the Act designates as the Data Protection Authority ([[ZW-POTRAZ]]) and the Act's 2024 regulations ([[ZW-SI-155-2024]]), all from the regulator's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Postal and Telecommunications Act [Chapter 12:05], the Cyber Security Centre the Act provides for, the regulations' text and the regulator's implementation guidelines (licensing of data controllers, consent, breach notification, cross-border transfers) were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
