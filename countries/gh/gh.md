---
id: GH
type: country
name: "Ghana"
description: >
  Country anchor entity for Ghana. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: GH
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
  - GH-NITA
  - GH-ACT-771
  - GH-DPI
  - GH-GOVCERT
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Ghana (Ghana) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Ghana is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Ghana' with 'Date of Admission: 08-03-1957'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1957-03-08
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Ghana' with 'Date of Admission: 08-03-1957'."
  - title: "About NITA"
    url: "https://www.nita.gov.gh/about"
    publisher: "National Information Technology Agency (Ghana)"
    accessed: "2026-10-16"
---

# Ghana

## Description

Ghana (ISO 3166-1 alpha-2: **`GH`**) is a **base country anchor**. It carries the National Information Technology Agency ([[GH-NITA]]), the Act that established it ([[GH-ACT-771]]), its Digital Public Infrastructure initiative ([[GH-DPI]]) and its Government CERT ([[GH-GOVCERT]]), all from the Agency's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). Ghana's data protection law (reported as Act 843 of 2012) and the Data Protection Commission were not read: the Commission's sites did not answer. The Act 771 text, the Ghana Card law and the cybersecurity law were not read either. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
