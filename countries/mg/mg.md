---
id: MG
type: country
name: "Madagascar"
description: >
  Country anchor entity for Madagascar. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: MG
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - MG-ARTEC
  - MG-LAW-2005-023
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Madagascar (Madagascar) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Madagascar is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Madagascar is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Madagascar' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Madagascar' with 'Date of Admission: 20-09-1960'."
  - title: "Loi n° 2005-023 du 17 octobre 2005 portant refonte de la loi n°96-034 (text, as hosted by ICT Policy Africa)"
    url: "https://ictpolicyafrica.org/fr/entity/txijxug0jg"
    publisher: "ICT Policy Africa (copy of the Law of the National Assembly of Madagascar; the Assembly's own PDF answers HTTP 403)"
    accessed: "2026-11-01"
---

# Madagascar

## Description

Madagascar (ISO 3166-1 alpha-2: **`MG`**) is a **base country anchor**. It carries the telecommunications regulator ([[MG-ARTEC]]) and the law Telecommunications Law 2005-023 ([[MG-LAW-2005-023]]), from the regulator's own site; the law's text was not opened. The Law was read in full as French text on a mirror, because the National Assembly's own copy answers HTTP 403; the regulator's site (artec.mg) answered HTTP 503, so the name ARTEC comes from press reports in search results.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
