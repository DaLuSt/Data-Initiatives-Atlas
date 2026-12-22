---
id: LB
type: country
name: "Lebanon"
description: >
  Country anchor entity for Lebanon. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: LB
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
  - LB-TRA
  - LB-LAW-431-2002
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Lebanon' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Lebanon'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of LEBANON' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Lebanon' with 'Date of Admission: 24-10-1945'."
  - title: "Duties & regulatory principles — Telecommunications Regulatory Authority, Lebanon"
    url: "https://www.tra.gov.lb/Duties-and-regulatory-principles"
    publisher: "Telecommunications Regulatory Authority (TRA), Lebanon"
    accessed: "2026-11-01"
---

# Lebanon

## Description

Lebanon (ISO 3166-1 alpha-2: **`LB`**) is a **base country anchor**. It carries the Telecommunications Regulatory Authority ([[LB-TRA]]) and the Telecommunications Law 431 of 2002 ([[LB-LAW-431-2002]]) that established it, from the Authority's own site, which publishes the Law's courtesy English translation. Since 2026-12-22 it also carries the law on electronic transactions and personal data ([[LB-LAW-81-2018]]), known only from a circular of the central bank; no data protection authority was found on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
