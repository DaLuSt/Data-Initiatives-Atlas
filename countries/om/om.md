---
id: OM
type: country
name: "Oman"
description: >
  Country anchor entity for Oman. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: OM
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
  - OM-TRA
  - OM-TELECOM-LAW-2002
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Oman' with 'Date of Admission: 07-10-1971'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1971-10-07
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Sultanate of OMAN' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Oman' with 'Date of Admission: 07-10-1971'."
  - title: "About the Authority (Arabic) — Telecommunications Regulatory Authority, Oman"
    url: "https://www.tra.gov.om/about"
    publisher: "Telecommunications Regulatory Authority (TRA), Oman"
    accessed: "2026-11-01"
---

# Oman

## Description

Oman (ISO 3166-1 alpha-2: **`OM`**) is a **base country anchor**. It carries the Telecommunications Regulatory Authority ([[OM-TRA]]) and the telecommunications regulation law that established it, Royal Decree 30/2002 ([[OM-TELECOM-LAW-2002]]), from the Authority's own Arabic pages (its English pages need JavaScript and show nothing to the agent); neither text was opened. The personal data protection law and the national cybersecurity bodies are not here.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the personal data protection law, the electronic transactions law and the ministry responsible for digital affairs, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
