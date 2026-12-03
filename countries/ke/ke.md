---
id: KE
type: country
name: "Kenya"
alternative_names:
  - "Republic of Kenya"
description: >
  Country anchor entity for Kenya. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: KE
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-09"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - KE-DPA
  - KE-ODPC
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Kenya (Kenya) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Kenya is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. Kenya is one of them."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. Kenya is a founding member."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Kenya' with 'Date of Admission: 16-12-1963'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1963-12-16
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Kenya' with 'Date of Admission: 16-12-1963'."
  - title: "Data Protection Act, Cap. 411C (Act No. 24 of 2019), revised to 31 December 2022"
    url: "https://new.kenyalaw.org/akn/ke/act/2019/24/eng@2022-12-31"
    publisher: "Kenya Law (National Council for Law Reporting)"
    accessed: "2026-10-09"
  - title: "Office of the Data Protection Commissioner — home page"
    url: "https://www.odpc.go.ke/"
    publisher: "Office of the Data Protection Commissioner (Kenya)"
    accessed: "2026-10-09"
---

# Kenya

## Description

Kenya (ISO 3166-1 alpha-2: **`KE`**) is a **base country anchor**. It is here because the Atlas models Kenya's Data Protection Act and the Office of the Data Protection Commissioner that it establishes.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
