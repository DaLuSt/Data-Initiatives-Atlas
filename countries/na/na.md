---
id: NA
type: country
name: "Namibia"
description: >
  Country anchor entity for Namibia. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: NA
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
  - NA-CRAN
  - NA-COMMUNICATIONS-ACT-2009
  - NA-COMMUNICATIONS-AMENDMENT-ACT-2020
  - NA-CRAN-DATA-PORTAL
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Namibia (Namibia) among the 55 Member States, with 'Date of joining the OAU or AU': June 1990."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Namibia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Namibia' with 'Date of Admission: 23-04-1990'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1990-04-23
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Namibia' with 'Date of Admission: 23-04-1990'."
  - title: "About Us — Communications Regulatory Authority of Namibia (CRAN)"
    url: "https://www.cran.na/about-us/"
    publisher: "Communications Regulatory Authority of Namibia (CRAN)"
    accessed: "2026-11-01"
---

# Namibia

## Description

Namibia (ISO 3166-1 alpha-2: **`NA`**) is a **base country anchor**. It carries the Communications Regulatory Authority ([[NA-CRAN]]), the Communications Act (No. 8 of 2009) that created it ([[NA-COMMUNICATIONS-ACT-2009]]), the Communications Amendment Act (No. 6 of 2020) ([[NA-COMMUNICATIONS-AMENDMENT-ACT-2020]]) and its ICT data portal ([[NA-CRAN-DATA-PORTAL]]), all from the Authority's own site; no Act's text was opened. No Namibian data protection law is in the Atlas: none was found on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the data protection bill, the cyber security bill and the NAM-CSIRT, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
