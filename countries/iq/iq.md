---
id: IQ
type: country
name: "Iraq"
alternative_names:
  - "Republic of Iraq"
description: >
  Country anchor entity for Iraq. A base anchor: it exists because the Atlas
  models the sourced national entities listed in its index, and it carries
  no more than that.

level: national
country: IQ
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
  - IQ-ESIGN-LAW-78-2012
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Iraq' with 'Date of Admission: 21-12-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-12-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of IRAQ' with 'Member since 1975' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Iraq' with 'Date of Admission: 21-12-1945'."
  - title: "Law of Electronic Signatures and Transactions No. (78) of 2012 — English translation, Ministry of Justice, Iraqi Gazette Office (2019)"
    url: "https://moj.gov.iq/upload/pdf/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%A7%D9%84%D8%AA%D9%88%D9%82%D9%8A%D8%B9%20%D9%88%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D9%85%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9.pdf"
    publisher: "Ministry of Justice of Iraq, Iraqi Gazette Office"
    accessed: "2026-10-11"
---

# Iraq

## Description

Iraq (ISO 3166-1 alpha-2: **`IQ`**) is a **base country anchor**. It carries one instrument, the electronic signature and transactions law ([[IQ-ESIGN-LAW-78-2012]]), read in the Ministry of Justice's English translation. **No data-protection law or authority is recorded**: none was found in a primary source.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
