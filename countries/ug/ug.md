---
id: UG
type: country
name: "Uganda"
alternative_names:
  - "Republic of Uganda"
description: >
  Country anchor entity for Uganda. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: UG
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
  - UG-NITA-U
  - UG-PDPO
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Uganda (Uganda) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Uganda is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. Uganda is one of them."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. Uganda is a founding member."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Uganda' with 'Date of Admission: 25-10-1962'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1962-10-25
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of UGANDA' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Uganda' with 'Date of Admission: 25-10-1962'."
  - title: "National Information Technology Authority – Uganda (NITA-U) — home"
    url: "https://www.nita.go.ug/"
    publisher: "NITA-U"
    accessed: "2026-10-11"
---

# Uganda

## Description

Uganda (ISO 3166-1 alpha-2: **`UG`**) is a **base country anchor**. It carries the national IT authority ([[UG-NITA-U]]) and the personal data protection office listed on its site ([[UG-PDPO]]). **The Data Protection and Privacy Act 2019 is not recorded as an entity**: it is known from secondary sources only (the Uganda Legal Information Institute returns a challenge page).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
