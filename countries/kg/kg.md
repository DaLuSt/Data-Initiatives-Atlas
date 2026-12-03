---
id: KG
type: country
name: "Kyrgyzstan"
alternative_names:
  - "Kyrgyz Republic"
description: >
  Country anchor entity for Kyrgyzstan. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: KG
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
  - KG-LAW-58-2008
  - KG-DPA
relationships:
  - type: member-of
    target: INTL-EAEU
    source: fact
    evidence: "eaeunion.org's home page, read directly (2026-10-14): 'The Member-States of the Eurasian Economic Union are the Republic of Armenia, the Republic of Belarus, the Republic of Kazakhstan, the Kyrgyz Republic and the Russian Federation.' Kyrgyzstan is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-10-23): on 15 June 2001 'the heads of the above six countries adopted a historical decision to establish the Shanghai Cooperation Organisation' (Kazakhstan, China, the Kyrgyz Republic, Russia, Tajikistan and, since 2000, Uzbekistan). Kyrgyzstan is one of the six founders; the page says there are now ten member states without naming them in the passage read."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Law of the Kyrgyz Republic No. 58 of April 14, 2008 'On personal data' (as amended by Laws No. 129 of 2017 and No. 142 of 2021) — register of normative acts"
    url: "https://reestr.dpa.gov.kg/en/npa/4"
    publisher: "State Agency for Personal Data Protection (Kyrgyz Republic), reestr.dpa.gov.kg"
    accessed: "2026-10-11"
---

# Kyrgyzstan

## Description

Kyrgyzstan (ISO 3166-1 alpha-2: **`KG`**) is a **base country anchor**. It carries the 2008 personal-data law ([[KG-LAW-58-2008]]) and the authorized body it defines ([[KG-DPA]]), read on the agency's register of normative acts.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
