---
id: KW
type: country
name: "Kuwait"
description: >
  Country anchor entity for Kuwait. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: KW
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
  - KW-CITRA
  - KW-CITRA-RES-42-2021
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Kuwait' with 'Date of Admission: 14-05-1963'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1963-05-14
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'State of KUWAIT' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Kuwait' with 'Date of Admission: 14-05-1963'."
  - title: "Who Are We — Communication and Information Technology Regulatory Authority"
    url: "https://citra.gov.kw/sites/en/Pages/AboutUs.aspx"
    publisher: "Communication and Information Technology Regulatory Authority (CITRA), Kuwait"
    accessed: "2026-11-01"
---

# Kuwait

## Description

Kuwait (ISO 3166-1 alpha-2: **`KW`**) is a **base country anchor**. It carries the Communication and Information Technology Regulatory Authority ([[KW-CITRA]]) and the Authority's Resolution No. 42 of 2021 on the Data Privacy Protection Regulation ([[KW-CITRA-RES-42-2021]]), both from the Authority's own site. Kuwait has no general data protection authority that was found; the Authority's regulation is the instrument the Atlas holds.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Authority's establishing Law No. 37 of 2014, the Electronic Transactions Law and the Cybercrime Law, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
