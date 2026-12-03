---
id: GM
type: country
name: "The Gambia"
alternative_names:
  - "Gambia"
  - "Republic of The Gambia"
description: >
  Country anchor entity for The Gambia. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: GM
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
  - GM-PDPP-BILL-2024
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of the Gambia (Gambia) among the 55 Member States, with 'Date of joining the OAU or AU': 9 March 1965."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. The Gambia is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Data Protection and Privacy Bill, 2024 (Personal Data Protection and Privacy Bill, 2024) — National Assembly of The Gambia"
    url: "https://assembly.gm/documents/364/download"
    publisher: "National Assembly of The Gambia"
    accessed: "2026-10-11"
---

# The Gambia

## Description

The Gambia (ISO 3166-1 alpha-2: **`GM`**) is a **base country anchor**. It carries one instrument, the 2024 personal-data bill ([[GM-PDPP-BILL-2024]]), read on the National Assembly's site; whether it became law was not established.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
