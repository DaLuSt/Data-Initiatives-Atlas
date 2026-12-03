---
id: INTL-COMESA
type: organisation
name: "Common Market for Eastern and Southern Africa (COMESA)"
alternative_names:
  - "COMESA"
description: >
  The regional economic community of 21 Member States formed in December 1994 to replace the Preferential Trade Area
  of 1981, lead Regional Economic Community of the EU-funded EGEE-ICT programme for Eastern Africa, Southern Africa
  and the Indian Ocean. Known here only through its own EGEE-ICT and overview pages and the draft data protection model
  law on its site. Its 21 Member States, from its Member States page: Burundi, Comoros, DR Congo, Djibouti, Egypt,
  Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan,
  Tunisia, Uganda, Zambia and Zimbabwe.

level: regional
country: null
region: null

status: active
organisation_role: executive
confidence: medium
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
  - INTL-EGEE-ICT
  - INTL-SADC
  - BI
  - KM
  - CD
  - DJ
  - EG
  - ER
  - SZ
  - ET
  - KE
  - LY
  - MG
  - MW
  - MU
  - RW
  - SC
  - SO
  - SD
  - TN
  - UG
  - ZM
  - ZW
relationships:
  - type: related-to
    target: INTL-EGEE-ICT
    source: fact
    evidence: "The EGEE-ICT page (read directly 2026-10-23): 'COMESA as the lead REC will implement the programme on behalf of other Partner RECs'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: INTL-SADC
    source: fact
    evidence: "The EGEE-ICT page names SADC among the five Regional Economic Communities that implement the programme with COMESA (read directly 2026-10-23); SADC is its own entity here, so this is only a link between the two bodies."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "What is COMESA"
    url: "https://www.comesa.int/what-is-comesa/"
    publisher: "Common Market for Eastern and Southern Africa (COMESA)"
    accessed: "2026-10-23"
  - title: "EGEE-ICT Programme"
    url: "https://www.comesa.int/egee-ict-programme/"
    publisher: "Common Market for Eastern and Southern Africa (COMESA)"
    accessed: "2026-10-23"
  - title: "Member States — COMESA"
    url: "https://www.comesa.int/members/"
    publisher: "COMESA Secretariat"
    accessed: "2026-12-03"
---

# Common Market for Eastern and Southern Africa (COMESA)

> **Created 2026-10-23** (roadmap #550, Eastern Africa's regional bodies). From COMESA's own overview and EGEE-ICT pages, read directly. The COMESA Treaty, the member list (the Member States page's text did not extract) and the Council of Ministers' decisions were not read, so there are no country edges. `start_date` is empty: the page gives "December 1994" only.

## What is sourced

"The history of COMESA began in December 1994 when it was formed to replace the former Preferential Trade Area which had existed from the earlier days of 1981." Established by its Treaty "as an organisation of free independent sovereign states"; "21 Member States, population of over 640 million". Its strategy is "economic prosperity through regional integration".

## Relationships

`related-to` [[INTL-EGEE-ICT]] and, at medium confidence, [[INTL-SADC]], the partner REC. Its 21 Member States, all of which have a country anchor, are `member-of` it (added 2026-12-03, roadmap #539, first as `related-to` and the same day converted, metadata/relationship-types.md §2.7); no COMESA instrument is linked to them by `applies-in`.

## Sources

Listed in frontmatter, read directly.
