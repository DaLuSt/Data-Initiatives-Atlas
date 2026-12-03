---
id: KM
type: country
name: "Comoros"
alternative_names:
  - "Union of the Comoros"
description: >
  Country anchor entity for Comoros. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: KM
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
  - UN
  - KM-ANRTIC
  - KM-LOI-23-024
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Comoros' with 'Date of Admission: 12-11-1975'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1975-11-12
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Union of the Comoros (Comoros) among the 55 Member States, with 'Date of joining the OAU or AU': 18 July 1975."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Comoros is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Comoros is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Union of The COMOROS' with 'Member since 1976' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Comoros' with 'Date of Admission: 12-11-1975'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Comoros', M49 code 174, ISO-alpha2 code KM, ISO-alpha3 code COM."
  - title: "Comoros — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Comoros"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Union of the Comoros' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Comoros

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `KM` and the date of UN admission (1975-11-12) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Union of the Comoros" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Comoros (ISO 3166-1 alpha-2: **`KM`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Comoros have somewhere to attach. Since 2026-11-29 it carries the ICT regulator ([[KM-ANRTIC]]) and
the electronic-communications law ([[KM-LOI-23-024]]), both read on the regulator's own site.
