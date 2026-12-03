---
id: TZ
type: country
name: "United Republic of Tanzania"
description: >
  Country anchor entity for United Republic of Tanzania. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: TZ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - TZ-PDPA-2022
  - TZ-PDPC
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists United Republic of Tanzania (Tanzania) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. Tanzania is one of them."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. Tanzania is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'United Republic of Tanzania' with 'Date of Admission: 14-12-1961'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1961-12-14
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'United Republic of Tanzania' with 'Date of Admission: 14-12-1961'."
  - title: "The Personal Data Protection Act, Chapter 44 (Act No. 11 of 2022), Official English Version, GN 395B of 13 June 2023"
    url: "https://media.tanzlii.org/media/legislation/376041/source_file/b6ac2610a78cbbe3/tz-act-gn-2023-395b-1-publication-document.pdf"
    publisher: "Government Printer, Dodoma, as published on TanzLII"
    accessed: "2026-10-16"
    note: "Read as text. It is the gazetted Official English Version; the Act was enacted in Kiswahili."
---

# United Republic of Tanzania

## Description

United Republic of Tanzania (ISO 3166-1 alpha-2: **`TZ`**) is a **base country anchor**. It carries the Personal Data Protection Act ([[TZ-PDPA-2022]]) and the Personal Data Protection Commission it establishes ([[TZ-PDPC]]), both read in the Act's gazetted official English version. The Commission's own site was not reached.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Commission's own pages, the Act's regulations, the e-Government Authority (ega.go.tz answers; its Act and role were not read), and Zanzibar's own laws were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
