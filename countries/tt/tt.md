---
id: TT
type: country
name: "Trinidad and Tobago"
description: >
  Country anchor entity for Trinidad and Tobago. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: TT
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
  - TT-DPA-2011
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Trinidad and Tobago is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Trinidad and Tobago' with 'Date of Admission: 18-09-1962'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1962-09-18
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Trinidad and Tobago' with 'Date of Admission: 18-09-1962'."
  - title: "Data Protection Act, No. 13 of 2011 (copy hosted by the Central Bank of Trinidad and Tobago)"
    url: "https://www.central-bank.org.tt/cbtt_storage/pdf/Data-Protection-Act-No-13-2011.pdf"
    publisher: "Parliament of Trinidad and Tobago, copy hosted by the Central Bank of Trinidad and Tobago"
    accessed: "2026-10-16"
    note: "Read as text. The copy's assent line is blank ('Assented to , 2011'), so it may be the passed Bill rather than the gazetted Act."
---

# Trinidad and Tobago

## Description

Trinidad and Tobago (ISO 3166-1 alpha-2: **`TT`**) is a **base country anchor**. It carries the Data Protection Act, No. 13 of 2011 ([[TT-DPA-2011]]), read as text from a copy hosted by the Central Bank and in force in part since 2012, according to Parliament's record.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). Which sections of the Act have been proclaimed, whether an Information Commissioner has been appointed, and any ministry or agency working on digital government or open data were not read from a primary source. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
