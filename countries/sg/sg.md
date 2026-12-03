---
id: SG
type: country
name: "Singapore"
alternative_names:
  - "Republic of Singapore"
description: >
  Country anchor entity for Singapore. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: SG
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
  - SG-PDPC
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "The ASEAN Framework on Personal Data Protection's preamble (2016, read directly 2026-10-23) names Singapore among the ten ASEAN Member States that participate."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Singapore as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "About PDPC — Personal Data Protection Commission"
    url: "https://pdpc.gov.sg/Who-We-Are/About-Us"
    publisher: "Personal Data Protection Commission (Singapore)"
    accessed: "2026-10-11"
---

# Singapore

## Description

Singapore (ISO 3166-1 alpha-2: **`SG`**) is a **base country anchor**. It carries the data-protection commission ([[SG-PDPC]]) from its own site's structure. **The Personal Data Protection Act 2012 is not recorded as an entity**: Singapore Statutes Online returns a 403.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
