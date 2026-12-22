---
id: LR
type: country
name: "Liberia"
description: >
  Country anchor entity for Liberia. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: LR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-09"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - LR-LTA
  - LR-TELECOM-ACT-2007
  - LR-LTA-CYBERSECURITY-REGS-2026
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Liberia (Liberia) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Liberia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Liberia' with 'Date of Admission: 02-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-02
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Liberia' with 'Date of Admission: 02-11-1945'."
  - title: "Telecommunications Act 2007 (Liberia), copy in the WTO accession documents"
    url: "https://www.wto.org/english/thewto_e/acc_e/lbr_e/wtacclbr15_leg_38.pdf"
    publisher: "World Trade Organization (accession documents; copy of the Act of the Republic of Liberia)"
    accessed: "2026-11-09"
---

# Liberia

## Description

Liberia (ISO 3166-1 alpha-2: **`LR`**) is a **base country anchor**. It carries the telecommunications regulator ([[LR-LTA]]) and the law Telecommunications Act 2007 ([[LR-TELECOM-ACT-2007]]), from the regulator's own site; the law's text was not opened. The Act was read as text (a WTO copy of the Act, extracted locally); the 2026 regulation was read on LiberLaw through a fetch tool that returns a model's summary. The Authority's own site was not reached. Since 2026-12-22 it also carries the Personal Data Protection and Privacy Act ([[LR-PDPP-ACT-2024]]), the Independent Information Commissioner ([[LR-IIC]]) and the Cybercrime Act ([[LR-CYBERCRIME-ACT-2025]]), read in the handbills on the Executive Mansion's site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
