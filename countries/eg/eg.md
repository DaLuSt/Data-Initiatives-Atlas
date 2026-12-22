---
id: EG
type: country
name: "Egypt"
alternative_names:
  - "Arab Republic of Egypt"
  - "Misr"
description: >
  Country anchor entity for Egypt. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: EG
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
  - EG-MCIT
  - EG-ITIDA
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Arab Republic of Egypt (Egypt) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Egypt is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Egypt' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Egypt'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Arab Republic of EGYPT' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Egypt' with 'Date of Admission: 24-10-1945'."
  - title: "Information Technology Industry Development Agency (ITIDA)"
    url: "https://itida.gov.eg/English/Pages/default.aspx"
    publisher: "ITIDA"
    accessed: "2026-10-11"
  - title: "Ministry of Communications and Information Technology — home"
    url: "https://www.mcit.gov.eg/en"
    publisher: "Ministry of Communications and Information Technology (MCIT), Egypt"
    accessed: "2026-10-11"
---

# Egypt

## Description

Egypt (ISO 3166-1 alpha-2: **`EG`**) is a **base country anchor**. It carries the ICT ministry ([[EG-MCIT]]) and the IT industry agency ([[EG-ITIDA]]), both from their own English pages. Since 2026-12-22 it also carries the Personal Data Protection Law ([[EG-PDPL-151-2020]]) and the Personal Data Protection Center ([[EG-PDPC]]), from the Center's own site; the law's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
