---
id: SD
type: country
name: "Sudan"
description: >
  Country anchor entity for Sudan. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: SD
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
  - SD-TPRA
  - SD-TELECOM-POST-ACT-2018
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of the Sudan (Sudan) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Sudan is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. Sudan is a founding member."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Sudan' with 'Date of Admission: 12-11-1956'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1956-11-12
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of The SUDAN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Sudan' with 'Date of Admission: 12-11-1956'."
  - title: "Telecommunications and Post Regulatory Authority (TPRA) - Ministry of Telecommunications and Digital Transformation"
    url: "https://mtdt.gov.sd/en/node/7"
    publisher: "Ministry of Telecommunications and Digital Transformation, Sudan"
    accessed: "2026-11-01"
---

# Sudan

## Description

Sudan (ISO 3166-1 alpha-2: **`SD`**) is a **base country anchor**. It carries the telecommunications regulator ([[SD-TPRA]]) and the law Telecommunications and Post Act 2018 ([[SD-TELECOM-POST-ACT-2018]]), from the regulator's own site; the law's text was not opened. The ministry's page was read through a fetch tool that returns a model's summary of the page; the Act's text was not opened. tpra.gov.sd answered HTTP 503.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
