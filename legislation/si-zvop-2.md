---
id: SI-ZVOP-2
type: act
name: "Zakon o varstvu osebnih podatkov (ZVOP-2)"
name_en: "Personal Data Protection Act (Slovenia, ZVOP-2)"
alternative_names:
  - "Personal Data Protection Act (Slovenia, ZVOP-2)"
  - "ZVOP-2"
description: >
  Slovenia's Personal Data Protection Act (Official Gazette No. 163/22), which regulates the substantive and procedural
  matters the GDPR leaves to the Member States and applies from 26 January 2023. Known from the Information
  Commissioner's page on it; the Act's text was not read (no English translation is available).

level: national
country: SI
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: 2023-01-26
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SI
  - SI-IP
  - EU-GDPR
relationships:
  - type: applies-in
    target: SI
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Information Commissioner's page 'Personal Data Protection Act' (ip-rs.si, read directly 2026-11-30): 'In Slovenia, these areas are regulated by the new Personal Data Protection Act (Official Gazette of the Republic of Slovenia No. 163/22; ZVOP-2), which applies from 26 January 2023.'"
    confidence: high
    valid_from: 2023-01-26
    valid_until: null
  - type: implements-requirement-from
    target: EU-GDPR
    source: fact
    evidence: "The same page: 'The General Data Protection Regulation (GDPR) sets out uniform rules for the protection of personal data in the EU, but some substantive and procedural issues may be specifically regulated by Member States. In Slovenia, these areas are regulated by the new Personal Data Protection Act'. Medium: the Commissioner's description, not the Act's text."
    confidence: medium
    valid_from: 2023-01-26
    valid_until: null

sources:
  - title: "Personal Data Protection Act — Information Commissioner of the Republic of Slovenia"
    url: "https://ip-rs.si/en/legislation/personal-data-protection-act/"
    publisher: "Information Commissioner of the Republic of Slovenia"
    accessed: "2026-11-30"
    note: "Read directly: the page states the gazette number, the date it applies from, and that no English translation is yet available."
---

# Personal Data Protection Act (Slovenia, ZVOP-2)

> **Created 2026-11-30** (deepening the authorities added that day). Known only from the Information Commissioner's
> page on it; the Act's Slovene text (pisrs.si, uradni-list.si) was not reached and no English translation exists yet.

## What is sourced

The Commissioner's page: the GDPR leaves some substantive and procedural issues to the Member States, and in Slovenia
"these areas are regulated by the new Personal Data Protection Act (Official Gazette of the Republic of Slovenia No.
163/22; ZVOP-2), which applies from 26 January 2023". It replaced ZVOP-1, which the [[SI-ZINFP]] amended in 2005.

## Relationships

Applies in [[SI]]; `implements-requirement-from` [[EU-GDPR]]. The supervisory authority, [[SI-IP]], is set up by the
[[SI-ZINFP]]; ZVOP-2's provisions on it were not read, so no edge is drawn to it from here.
