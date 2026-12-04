---
id: TL
type: country
name: "Timor-Leste"
alternative_names:
  - "East Timor"
  - "Democratic Republic of Timor-Leste"
description: >
  Country anchor entity for Timor-Leste. A base anchor: it exists because
  the Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: TL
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
  - TL-TIC
  - TL-PDHJ
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Timor-Leste' with 'Date of Admission: 27-09-2002'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 2002-09-27
    valid_until: null
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03), describing the ASEAN Secretariat as an APEC observer: 'ASEAN members include Brunei Darussalam, Cambodia, Indonesia, Laos, Malaysia, Myanmar, the Philippines, Singapore, Thailand, Timor-Leste, and Viet Nam.' Medium: APEC's page, not ASEAN's own (asean.org's search answers a firewall block); the date of admission is not given."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Timor-Leste' with year of membership 2002. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Timor-Leste' with 'Date of Admission: 27-09-2002'."
  - title: "TIC TIMOR news: seminar on digital transformation (20 March 2025)"
    url: "https://www.tic.gov.tl/en/tic/shownotisia/144/"
    publisher: "TIC TIMOR, IP"
    accessed: "2026-10-11"
  - title: "PDHJ calls for comprehensive digital laws and strong institutions to protect Timorese rights (15 January 2026)"
    url: "https://www.pdhj.tl/en/pdhj-calls-for-comprehensive-digital-laws-and-strong-institutions-to-protect-timorese-rights/"
    publisher: "Provedor de Direitos Humanos e Justiça (PDHJ)"
    accessed: "2026-10-11"
---

# Timor-Leste

## Description

Timor-Leste (ISO 3166-1 alpha-2: **`TL`**) is a **base country anchor**. It carries the government's ICT and e-government agency ([[TL-TIC]]) and the ombudsman ([[TL-PDHJ]]). **No data-protection act is recorded because none is in force on any source read**: the agency's page of 20 March 2025 lists a Data Protection and Privacy Law and a Cybercrime Legislation among the areas still to be formalised, and the ombudsman's page of 15 January 2026 calls for both.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
