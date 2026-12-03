---
id: CD
type: country
name: "Democratic Republic of the Congo"
alternative_names:
  - "DR Congo"
description: >
  Country anchor entity for Democratic Republic of the Congo. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Since 2026-12-01 it carries the Digital Code of 2023.

level: national
country: CD
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - CD-ORDONNANCE-LOI-23-010
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Democratic Republic of the Congo' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Democratic Republic of Congo (DR Congo) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. D.R Congo is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. The Democratic Republic of Congo is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' The Democratic Republic of Congo is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. DR Congo is one of them. Medium: a model's summary of eac.int (which answers 403 to the agent); the African Union's EAC page, read 2026-12-03, is out of date and names only the first five Partner States. The accession date was not read."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Democratic Republic of the Congo' with 'Date of Admission: 20-09-1960'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Democratic Republic of the Congo', M49 code 180, ISO-alpha2 code CD, ISO-alpha3 code COD."
  - title: "Democratic Republic of the Congo — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'DR Congo' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Democratic Republic of the Congo

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `CD` and the date of UN admission (1960-09-20) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "DR Congo" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Democratic Republic of the Congo (ISO 3166-1 alpha-2: **`CD`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Democratic Republic of the Congo have somewhere to attach. Since 2026-12-01 it carries the Digital Code, Ordinance-Law No. 23/010 of 13 March 2023
([[CD-ORDONNANCE-LOI-23-010]]), read on the Journal officiel de la RDC.
