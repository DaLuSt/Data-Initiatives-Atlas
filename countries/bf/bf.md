---
id: BF
type: country
name: "Burkina Faso"
description: >
  Country anchor entity for Burkina Faso. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: BF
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
  - BF-CIL
  - BF-LOI-001-2021
  - BF-LOI-037-2026
  - BF-LOI-ORG-038-2026
  - BF-ARCOD
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Burkina Faso (Burkina Faso) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "ECOWAS release 'Burkina Faso, Mali And Niger’s Withdrawal from ECOWAS is now a reality' (30 January 2025, read directly 2026-12-03): 'Burkina Faso, Mali and Niger will no longer be members of the Economic Community of West African States (ECOWAS) as of Wednesday January 29, 2025.' Burkina Faso was a member until then; the date it joined was not read."
    confidence: high
    valid_from: null
    valid_until: 2025-01-29
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Burkina Faso' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Burkina Faso' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Burkina Faso' with 'Date of Admission: 20-09-1960'."
  - title: "Lois — CIL Burkina Faso"
    url: "https://cil.bf/?page_id=1017"
    publisher: "Commission de l'Informatique et des Libertés (Burkina Faso)"
    accessed: "2026-10-16"
    note: "A list of laws and decrees to download. The two 2026 decrees are scanned images with no extractable text; the 2021 law was read as text."
---

# Burkina Faso

## Description

Burkina Faso (ISO 3166-1 alpha-2: **`BF`**) is a **base country anchor**. It carries the data protection authority ([[BF-CIL]]), the 2021 data protection law ([[BF-LOI-001-2021]], read as text) and two laws of August 2026 known only by their titles on the authority's own list ([[BF-LOI-037-2026]], [[BF-LOI-ORG-038-2026]]).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The two 2026 laws' texts (the promulgation decrees on the authority's site are scanned images), whether they replace the 2021 law and the authority, the digital government and electronic communications laws, and the regulator of communications were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
