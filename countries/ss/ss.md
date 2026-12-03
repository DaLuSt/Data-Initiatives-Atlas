---
id: SS
type: country
name: "South Sudan"
description: >
  Country anchor entity for South Sudan. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: SS
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - SS-NCA
  - SS-NATIONAL-COMMUNICATION-ACT-2012
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of South Sudan (South Sudan) among the 55 Member States, with 'Date of joining the OAU or AU': 27 July 2011."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. South Sudan joined in 2011."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "National Communication Authority — home page"
    url: "https://nca.gov.ss/"
    publisher: "National Communication Authority (NCA), Republic of South Sudan"
    accessed: "2026-11-29"
---

# South Sudan

## Description

South Sudan (ISO 3166-1 alpha-2: **`SS`**) is a **base country anchor**. It carries the National Communication Authority
([[SS-NCA]]) and the Act that establishes it, the National Communication Act, 2012
([[SS-NATIONAL-COMMUNICATION-ACT-2012]]), both from the Authority's own site, where the Act's text was read directly.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's
data governance: the 2016 communications regulations the Authority publishes, any personal data protection or
cybersecurity law, and the ministry responsible for communications are not in the Atlas yet (see `countries/README.md`
on the participation model).
