---
id: INTL-SADC
type: organisation
name: "Southern African Development Community (SADC)"
alternative_names:
  - "SADC"
description: >
  The Regional Economic Community of 16 Southern African Member States, successor of the Southern African Development
  Co-ordination Conference (SADCC, 1980), with a Secretariat and an ICT and telecommunications pillar. In the Atlas
  through its data protection model law of 2012 and its 2001 ICT declaration.

level: regional
country: null
region: null

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-03"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - INTL-SADC-DP-MODEL-LAW-2012
  - INTL-SADC-ICT-DECLARATION-2001
  - BW
  - MW
  - MU
  - SC
  - ZA
  - TZ
  - ZW
  - AO
  - KM
  - CD
  - SZ
  - LS
  - MG
  - MZ
  - NA
  - ZM
relationships:
  - type: related-to
    target: INTL-SADC-DP-MODEL-LAW-2012
    source: fact
    evidence: "The ITU's publication of the model law (read directly 2026-10-23) says it was 'adopted by the SADC Ministers responsible for Telecommunications, Postal and ICT at their meeting in Mauritius in November 2012'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: INTL-SADC-ICT-DECLARATION-2001
    source: fact
    evidence: "The ICT page (read directly 2026-10-23): 'SADC passed its Declaration on Information and Communication Technologies in 2001'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "SADC Member States"
    url: "https://www.sadc.int/member-states"
    publisher: "Southern African Development Community"
    accessed: "2026-10-23"
  - title: "SADC History and Treaty"
    url: "https://www.sadc.int/pages/history-and-treaty"
    publisher: "Southern African Development Community"
    accessed: "2026-10-23"
  - title: "SADC ICT & Telecommunications"
    url: "https://www.sadc.int/pillars/ict-telecommunications"
    publisher: "Southern African Development Community"
    accessed: "2026-10-23"
---

# Southern African Development Community (SADC)

> **Created 2026-10-23** (roadmap #552, Southern Africa's regional bodies). From SADC's own site (members, history and treaty, ICT pages) and the ITU's publication of the data protection model law, read directly. The SADC Treaty's text and the date SADC was founded in its present form were not read (the history page says Heads of Government agreed in 1992 to transform SADCC into SADC).

## What is sourced

Sixteen Member States, of which seven have a country anchor (Botswana, Malawi, Mauritius, Seychelles, South Africa, Tanzania, Zimbabwe); the other nine (Angola, Comoros, the Democratic Republic of the Congo, Eswatini, Lesotho, Madagascar, Mozambique, Namibia, Zambia) had none in October, so no edge then (2026-12-03: all sixteen now have an anchor and a `related-to` edge). The ICT page records the 2001 Declaration on Information and Communication Technologies and the 2012 Regional Infrastructure Development Master Plan (priorities through 2027); neither was read.

## Relationships

All sixteen Member States are `member-of` it (the nine without an anchor in October were added 2026-12-03, roadmap #539, from a re-read of the Member States page) It is `related-to` the model law and the 2001 declaration.

## Sources

Listed in frontmatter, read directly.
