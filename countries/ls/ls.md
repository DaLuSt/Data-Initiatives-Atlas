---
id: LS
type: country
name: "Lesotho"
description: >
  Country anchor entity for Lesotho. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: LS
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-06"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - LS-LCA
  - LS-COMMUNICATIONS-ACT-2012
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Kingdom of Lesotho (Lesotho) among the 55 Member States, with 'Date of joining the OAU or AU': 31 October 1966."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Lesotho is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Lesotho' with 'Date of Admission: 17-10-1966'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1966-10-17
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Lesotho' with 'Date of Admission: 17-10-1966'."
  - title: "Lesotho Communications Authority, home page"
    url: "https://www.lca.org.ls"
    publisher: "Lesotho Communications Authority"
    accessed: "2026-11-06"
---

# Lesotho

## Description

Lesotho (ISO 3166-1 alpha-2: **`LS`**) is a **base country anchor**. It carries the telecommunications regulator ([[LS-LCA]]) and the law Communications Act 2012 ([[LS-COMMUNICATIONS-ACT-2012]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of the Act's text was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
