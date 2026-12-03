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
  - UN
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
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'South Sudan' with 'Date of Admission: 14-07-2011'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 2011-07-14
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. South Sudan is one of them. Medium: a model's summary of eac.int (which answers 403 to the agent); the African Union's EAC page, read 2026-12-03, is out of date and names only the first five Partner States. The accession date was not read."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'South Sudan' with 'Date of Admission: 14-07-2011'."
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
