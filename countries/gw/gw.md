---
id: GW
type: country
name: "Guinea-Bissau"
description: >
  Country anchor entity for Guinea-Bissau. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: GW
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-09"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - GW-ARN-TIC
  - GW-LEI-5-2010
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Guinea-Bissau (Guinea-Bissau) among the 55 Member States, with 'Date of joining the OAU or AU': 19 November 1973."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Guinea-Bissau is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "ARN-TIC (Autoridade Reguladora Nacional das Tecnologias de Informação e Comunicações da Guiné-Bissau), página inicial"
    url: "https://arn.gw"
    publisher: "ARN-TIC, Guinea-Bissau"
    accessed: "2026-11-09"
---

# Guinea-Bissau

## Description

Guinea-Bissau (ISO 3166-1 alpha-2: **`GW`**) is a **base country anchor**. It carries the telecommunications regulator ([[GW-ARN-TIC]]) and the law Lei n.º 5/2010 (Lei de Base das TIC) ([[GW-LEI-5-2010]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site, read through a fetch tool that returns a model's summary; none of the texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
