---
id: ST
type: country
name: "São Tomé and Príncipe"
description: >
  Country anchor entity for São Tomé and Príncipe. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: ST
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
  - ST-AGER
  - ST-LEI-3-2004
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Democratic Republic of São Tomé and Príncipe (São Tomé and Príncipe) among the 55 Member States, with 'Date of joining the OAU or AU': 18 July 1975."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "AGER (Autoridade Geral de Regulação), São Tomé e Príncipe, página inicial"
    url: "https://www.ager.st"
    publisher: "AGER, São Tomé e Príncipe"
    accessed: "2026-11-06"
---

# São Tomé and Príncipe

## Description

São Tomé and Príncipe (ISO 3166-1 alpha-2: **`ST`**) is a **base country anchor**. It carries the telecommunications regulator ([[ST-AGER]]) and the law Lei n.º 3/2004 (Lei Base das Telecomunicações) ([[ST-LEI-3-2004]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of the texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
