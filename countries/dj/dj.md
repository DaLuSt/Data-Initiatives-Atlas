---
id: DJ
type: country
name: "Djibouti"
alternative_names:
  - "Republic of Djibouti"
description: >
  Country anchor entity for Djibouti. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: DJ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - DJ-INSTAD
  - DJ-LOI-124-AN-11
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Djibouti' with 'Date of Admission: 20-09-1977'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1977-09-20
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Djibouti (Djibouti) among the 55 Member States, with 'Date of joining the OAU or AU': 27 June 1977."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Djibouti is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-IGAD
    source: fact
    evidence: "IGAD's About page, The History (read directly 2026-12-03): the founders 'Djibouti, Ethiopia, Kenya, Somalia, Sudan and Uganda' set up the body through the United Nations; 'Eritrea became the seventh member after attaining independence in 1993 and in 2011 South Sudan joined IGAD as the eighth'. Djibouti is a founding member."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of DJIBOUTI' with 'Member since 1978' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Djibouti' with 'Date of Admission: 20-09-1977'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Djibouti', M49 code 262, ISO-alpha2 code DJ, ISO-alpha3 code DJI."
  - title: "Djibouti — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Djibouti"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of Djibouti' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Djibouti

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `DJ` and the date of UN admission (1977-09-20) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of Djibouti" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Djibouti (ISO 3166-1 alpha-2: **`DJ`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Djibouti have somewhere to attach. Since 2026-11-30 it carries the national
statistics office ([[DJ-INSTAD]]), from the office's own site.
