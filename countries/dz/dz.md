---
id: DZ
type: country
name: "Algeria"
description: >
  Country anchor entity for Algeria. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: DZ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-06"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - DZ-ARPCE
  - DZ-LOI-18-04
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists People’s Democratic Republic of Algeria (Algeria) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "ARPCE (Autorité de Régulation de la Poste et des Communications Électroniques), site"
    url: "https://www.arpce.dz/fr"
    publisher: "ARPCE, Algeria"
    accessed: "2026-11-06"
---

# Algeria

## Description

Algeria (ISO 3166-1 alpha-2: **`DZ`**) is a **base country anchor**. It carries the telecommunications regulator ([[DZ-ARPCE]]) and the law Loi n° 18-04 of 10 May 2018 ([[DZ-LOI-18-04]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. The law's text was not opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
