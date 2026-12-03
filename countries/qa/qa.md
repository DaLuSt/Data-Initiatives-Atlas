---
id: QA
type: country
name: "Qatar"
description: >
  Country anchor entity for Qatar. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: QA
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
  - QA-CRA
  - QA-CSP-REGULATION
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Qatar' with 'Date of Admission: 21-09-1971'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1971-09-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'State of QATAR' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Qatar' with 'Date of Admission: 21-09-1971'."
  - title: "About CRA — Communications Regulatory Authority, State of Qatar"
    url: "https://cra.gov.qa/en/about-us"
    publisher: "Communications Regulatory Authority (CRA), State of Qatar"
    accessed: "2026-11-01"
---

# Qatar

## Description

Qatar (ISO 3166-1 alpha-2: **`QA`**) is a **base country anchor**. It carries the Communications Regulatory Authority ([[QA-CRA]]) and the Regulation for Certification Service Providers ([[QA-CSP-REGULATION]]) that makes the Authority the national supervisory body for trust services, from the Authority's own English site; neither document's text was opened. The personal data privacy law and the national cybersecurity bodies are not here: the Ministry of Communications and Information Technology's site (`mcit.gov.qa`) answers 403 and the cybersecurity agency's site is a JavaScript shell.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the personal data privacy protection law, the Ministry and the National Cyber Security Agency, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
