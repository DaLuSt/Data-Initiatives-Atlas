---
id: NE
type: country
name: "Niger"
description: >
  Country anchor entity for Niger. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: NE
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
  - NE-ARCEP
  - NE-LOI-2018-47
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Niger (Niger) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "ECOWAS release 'Burkina Faso, Mali And Niger’s Withdrawal from ECOWAS is now a reality' (30 January 2025, read directly 2026-12-03): 'Burkina Faso, Mali and Niger will no longer be members of the Economic Community of West African States (ECOWAS) as of Wednesday January 29, 2025.' Niger was a member until then; the date it joined was not read."
    confidence: high
    valid_from: null
    valid_until: 2025-01-29
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Niger' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of NIGER' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Niger' with 'Date of Admission: 20-09-1960'."
  - title: "Présentation — ARCEP Niger"
    url: "https://arcep.ne/presentation/"
    publisher: "Autorité de Régulation des Communications Électroniques et de la Poste (ARCEP), Niger"
    accessed: "2026-11-01"
---

# Niger

## Description

Niger (ISO 3166-1 alpha-2: **`NE`**) is a **base country anchor**. It carries the telecommunications regulator ([[NE-ARCEP]]) and the law Law No. 2018-47 of 12 July 2018 that created the Authority ([[NE-LOI-2018-47]]), from the regulator's own site; the law's text was not opened. Since 2026-12-22 it also carries the data protection law of 2017 ([[NE-LOI-2017-28]]) and the authority it created ([[NE-HAPDP]]), from a speech of the Minister of Justice; a newer law of 2022 is reported but was not readable.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
