---
id: ET
type: country
name: "Ethiopia"
alternative_names:
  - "Federal Democratic Republic of Ethiopia"
description: >
  Country anchor entity for Ethiopia. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: ET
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
  - ET-ECA
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Federal Democratic Republic of Ethiopia (Ethiopia) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Ethiopia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. Ethiopia is a founding member."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Ethiopia' with 'Date of Admission: 13-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-13
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Ethiopia' with 'Date of Admission: 13-11-1945'."
  - title: "Ethiopian Communications Authority — home"
    url: "https://eca.et/"
    publisher: "Ethiopian Communications Authority"
    accessed: "2026-10-11"
---

# Ethiopia

## Description

Ethiopia (ISO 3166-1 alpha-2: **`ET`**) is a **base country anchor**. It carries the communications regulator ([[ET-ECA]]), from its own site. **The Personal Data Protection Proclamation 1321/2024 is not recorded as an entity**: it, and the Authority's role under it, are known from secondary sources only.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
