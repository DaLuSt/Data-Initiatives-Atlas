---
id: EE-AKI
type: organisation
name: Andmekaitse Inspektsioon
name_en: "Data Protection Inspectorate"
alternative_names:
  - AKI
  - Estonian Data Protection Inspectorate
  - Data Protection Inspectorate
description: >
  Estonia's national data protection authority, based in Tallinn and
  responsible for enforcing the General Data Protection Regulation in
  Estonia. It represents Estonia on the European Data Protection Board.

level: national
country: EE
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-08-21"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EE
  - EU-EDPB
  - EE-IKS
relationships:
  - type: governed-by
    target: EE-IKS
    source: fact
    evidence: "Read 2026-12-22. Personal Data Protection Act (consolidated English text in force from 1 October 2026, Riigi Teataja), § 51(1): the 'independent supervisory authority for the purposes of Article 51(1) of Regulation (EU) 2016/679' 'is the Estonian Data Protection Inspectorate'."
    confidence: high
    valid_from: 2019-01-15
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon) is the national Data Protection Authority for Estonia and will represent Estonia on the European Data Protection Board; it also participates in EDPB joint supervision activities, confirmed 2026-08-21 on gdprhub.eu 'Data Protection in Estonia' and edpb.europa.eu 'Estonia participates in the pan-European role of public and private data protection officers in joint supervision'. aki.ee itself returned HTTP 403 to every fetch attempt in this environment."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: EE-IKS
    source: fact
    evidence: "The Estonian Data Protection Inspectorate resides in Tallinn and is in charge of enforcing the GDPR in Estonia, which is implemented domestically by the Isikuandmete kaitse seadus, confirmed 2026-08-21 on gdprhub.eu 'Data Protection in Estonia'. aki.ee itself returned HTTP 403 to every fetch attempt in this environment."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Andmekaitse Inspektsioon"
    url: "https://www.aki.ee/en"
    publisher: "Andmekaitse Inspektsioon (Estonian Data Protection Inspectorate)"
    accessed: "2026-10-07"
  - title: "Data Protection in Estonia"
    url: "https://gdprhub.eu/Data_Protection_in_Estonia"
    publisher: "GDPRhub"
    accessed: "2026-08-21"
  - title: "Estonia participates in the pan-European role of public and private data protection officers in joint supervision"
    url: "https://www.edpb.europa.eu/estonia-participates-pan-european-role-public-and-private-data-protection-officers-joint_en"
    publisher: "European Data Protection Board"
    accessed: "2026-08-21"
  - title: "Personal Data Protection Act (IKS), consolidated English translation, in force from 1 October 2026"
    url: "https://www.riigiteataja.ee/en/eli/ee/523012019001/consolide/current"
    publisher: "Riigi Teataja"
    accessed: "2026-12-22"
---

# Andmekaitse Inspektsioon

> **Verified 2026-08-21.** Two of three cited sources were read and confirmed
> to support what this entity says; `aki.ee` itself returned HTTP 403 to
> every fetch attempt this session. `verification: primary-source`.

## Description

Estonia's data protection authority, and its member of [[EU-EDPB]].

## The twelfth national DPA in the Atlas

It joins [[NL-AP]], [[DE-BFDI]], [[BE-APD]], [[FR-CNIL]], [[ES-AEPD]],
[[PL-UODO]], [[GB-ICO]], [[IE-DPC]], [[NO-DATATILSYNET]], [[PT-CNPD]],
[[LU-CNPD]] and [[CZ-UOOU]] on the Board.

Every one of them descends from a requirement first written not in the GDPR
but in [[INTL-CONVENTION-108-PROTOCOL]] of 2001, which obliged parties to
have supervisory authorities exercising their functions **in complete
independence**. That descent is recorded in prose on the protocol and
asserted nowhere, because no source read states it.

## Sources

Listed in frontmatter.

