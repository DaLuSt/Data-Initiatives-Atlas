---
id: BN
type: country
name: "Brunei Darussalam"
description: >
  Country anchor entity for Brunei Darussalam. A base anchor: it exists because the Atlas models the sourced national
  entities listed in its index, and it carries no more than that.

level: national
country: BN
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
  - BN-AITI
  - BN-PDPO-2025
  - BN-AI-GOVERNANCE-GUIDE
  - BN-AITI-2030
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Brunei Darussalam is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Brunei Darussalam' with 'Date of Admission: 21-09-1984'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1984-09-21
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'BRUNEI-DARUSSALAM' with 'Member since 1984' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Brunei Darussalam with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Brunei Darussalam' with year of membership 2006. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Brunei Darussalam' with 'Date of Admission: 21-09-1984'."
  - title: "Who We Are — Authority for Info-communications Technology Industry of Brunei Darussalam (AITI)"
    url: "https://www.aiti.gov.bn/about-us/who-we-are/"
    publisher: "Authority for Info-communications Technology Industry of Brunei Darussalam (AITI)"
    accessed: "2026-11-01"
---

# Brunei Darussalam

## Description

Brunei Darussalam (ISO 3166-1 alpha-2: **`BN`**) is a **base country anchor**. It carries the Authority for Info-communications Technology Industry ([[BN-AITI]]), the Personal Data Protection Order, 2025 that AITI administers ([[BN-PDPO-2025]]), the Guide on AI Governance and Ethics ([[BN-AI-GOVERNANCE-GUIDE]]) and AITI's strategic plan 2026-2030 ([[BN-AITI-2030]]), all from AITI's own sites; no document's text was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Telecommunications Order 2001, Digital Brunei 2030 and the national cybersecurity bodies, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
