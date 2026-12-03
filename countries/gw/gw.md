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
  - UN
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
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Guinea Bissau' with 'Date of Admission: 17-09-1974'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1974-09-17
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of GUINEA-BISSAU' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Guinea Bissau' with 'Date of Admission: 17-09-1974'."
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
