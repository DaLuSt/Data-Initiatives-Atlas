---
id: ML
type: country
name: "Mali"
description: >
  Country anchor entity for Mali. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: ML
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
  - ML-AMRTP
  - ML-ORD-2011-024
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Mali (Mali) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "ECOWAS release 'Burkina Faso, Mali And Niger’s Withdrawal from ECOWAS is now a reality' (30 January 2025, read directly 2026-12-03): 'Burkina Faso, Mali and Niger will no longer be members of the Economic Community of West African States (ECOWAS) as of Wednesday January 29, 2025.' Mali was a member until then; the date it joined was not read."
    confidence: high
    valid_from: null
    valid_until: 2025-01-29

sources:
  - title: "Création et statut — AMRTP"
    url: "https://amrtp.ml/creation-et-statut/"
    publisher: "Autorité Malienne de Régulation des Télécommunications/TIC et Postes (AMRTP)"
    accessed: "2026-11-01"
---

# Mali

## Description

Mali (ISO 3166-1 alpha-2: **`ML`**) is a **base country anchor**. It carries the telecommunications regulator ([[ML-AMRTP]]) and the law Ordonnance n°2011-024/P-RM of 28 September 2011 on the regulation of the telecommunications and postal sector ([[ML-ORD-2011-024]]), from the regulator's own site; the law's text was not opened. No Malian data protection law or authority was found on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
