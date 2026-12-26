---
id: EE-RSTS
type: act
name: "Riikliku statistika seadus"
name_en: "Official Statistics Act (Estonia)"
alternative_names:
  - "Official Statistics Act (Estonia)"
  - "RStS"
description: >
  Estonia's Official Statistics Act, in force since 1 August 2010. Besides official statistics, it makes Statistics Estonia responsible for coordinating data governance in the state and lets it offer data sharing services.

level: national
country: EE
region: EU

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: 2010-08-01
end_date: null
last_verified: "2026-12-26"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: applies-in
    target: EE
    source: fact
    evidence: "Read 2026-12-26. Official Statistics Act (Estonia), section 9(2): 'to coordinate data governance and lead the system of classifications'. The text gives 'Entry into force 01.08.2010'. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2010-08-01
    valid_until: null
  - type: governed-by
    target: EE-STATISTIKAAMET
    source: fact
    evidence: "Read 2026-12-26. Official Statistics Act (Estonia), section 9(1): 'Statistics Estonia is a governmental authority operating in the area of government of the Ministry of Finance which produces official statistics, provides data sharing services'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Official Statistics Act (English translation, version in force from 1 April 2019; PDF)"
    url: "https://faolex.fao.org/docs/pdf/est191566ENG.pdf"
    publisher: "FAOLEX (Food and Agriculture Organization of the United Nations)"
    accessed: "2026-12-26"
  - title: "Riikliku statistika seadus, Riigi Teataja API record"
    url: "https://www.riigiteataja.ee/api/v1/akt/104122019013"
    publisher: "Riigi Teataja (Estonian State Gazette)"
    accessed: "2026-12-26"
---

# Official Statistics Act (Estonia)

> **Read 2026-12-26** (roadmap #1094).

## What the source says

- **Producers (section 8):** Statistics Estonia ([[EE-STATISTIKAAMET]]) and, for part of it, the central bank, Eesti Pank.
- **Data governance (section 9):** since 1 April 2019 Statistics Estonia also coordinates data governance and provides data sharing services.
- **Independence (section 9(3)):** professionally independent as Regulation (EC) No 223/2009 describes.
- **Respondents (section 28):** must send true and complete data on time and are not paid; for people this is voluntary unless a law says otherwise.
- **Confidential data (section 34):** may be used only for statistics or science.

The version read applied from April to December 2019. The gazette's record shows a later version that ended in March 2022; the current text is shown only by a script the Atlas does not run, so later changes were not read.
