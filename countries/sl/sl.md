---
id: SL
type: country
name: "Sierra Leone"
description: >
  Country anchor entity for Sierra Leone. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: SL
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
  - SL-NATCA
  - SL-NATCA-ACT-2022
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Sierra Leone (Sierra Leone) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Sierra Leone is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Sierra Leone' with 'Date of Admission: 27-09-1961'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1961-09-27
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of SIERRA LEONE' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Sierra Leone' with 'Date of Admission: 27-09-1961'."
  - title: "Our Mandate — NatCA"
    url: "https://natca.gov.sl/mandate/"
    publisher: "National Communications Authority (NatCA), Sierra Leone"
    accessed: "2026-11-01"
---

# Sierra Leone

## Description

Sierra Leone (ISO 3166-1 alpha-2: **`SL`**) is a **base country anchor**. It carries the telecommunications regulator ([[SL-NATCA]]) and the law the National Communications Authority Act 2022 ([[SL-NATCA-ACT-2022]]), from the regulator's own site; the law's text was not opened. The Authority refers to a National Cybersecurity Strategy (2021-2025) that is not modelled; no Sierra Leonean data protection law was looked for on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
