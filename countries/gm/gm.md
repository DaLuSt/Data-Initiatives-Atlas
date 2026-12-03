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
  - UN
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
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Gambia (Republic of The)' with 'Date of Admission: 21-09-1965'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1965-09-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of The Gambia' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Gambia (Republic of The)' with 'Date of Admission: 21-09-1965'."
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
