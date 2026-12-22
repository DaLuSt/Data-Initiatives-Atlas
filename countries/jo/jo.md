---
id: JO
type: country
name: "Jordan"
description: >
  Country anchor entity for Jordan. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: JO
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
  - JO-TRC
  - JO-TELECOM-LAW-13-1995
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Jordan' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Jordan'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Hashemite Kingdom of JORDAN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Jordan' with 'Date of Admission: 14-12-1955'."
  - title: "Telecommunications Regulatory Commission (TRC), home page"
    url: "https://trc.gov.jo"
    publisher: "Telecommunications Regulatory Commission, Jordan"
    accessed: "2026-11-01"
---

# Jordan

## Description

Jordan (ISO 3166-1 alpha-2: **`JO`**) is a **base country anchor**. It carries the telecommunications regulator ([[JO-TRC]]) and the law Telecommunications Law No. 13 of 1995 ([[JO-TELECOM-LAW-13-1995]]), from the regulator's own site; the law's text was not opened. The regulator's site and WIPO Lex's page for the Law were read through a fetch tool that returns a model's summary of the page; no text was opened directly. The Personal Data Protection Law of 2023 ([[JO-PDPL-24-2023]]) was read on 2026-12-22 in the Official Gazette copy on the Central Bank's site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
