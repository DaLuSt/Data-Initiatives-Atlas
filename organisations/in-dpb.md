---
id: IN-DPB
type: organisation
name: "Data Protection Board of India"
alternative_names:
  - "DPB"
  - "Board"
description: >
  The independent body that the Digital Personal Data Protection Act 2023 creates to oversee compliance, inquire into
  breaches and ensure corrective measures. The DPDP Rules 2025 make it a fully digital Board of four members with an
  online complaint portal and mobile application; its decisions are appealed to the Telecom Disputes Settlement and
  Appellate Tribunal (TDSAT). The Government established it by notification G.S.R. 844(E) of 13 November 2025, with
  its head office in the National Capital Region.

level: national
country: IN
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: 2025-11-13
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - IN
  - IN-DPDP-ACT-2023
  - IN-DPDP-RULES-2025
relationships:
  - type: part-of
    target: IN
    source: fact
    evidence: "The Press Information Bureau's explainer of 17 November 2025 (read directly 2026-11-01) presents the Board as a body of the Government of India's data protection framework."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: IN-DPDP-ACT-2023
    source: fact
    evidence: "Section 18(1) of the Act (India Code, read directly 2026-12-04): 'With effect from such date as the Central Government may, by notification, appoint, there shall be established, for the purposes of this Act, a Board to be called the Data Protection Board of India.' G.S.R. 844(E) of 13 November 2025 (read directly 2026-12-04): 'In exercise of the powers conferred by sub-sections (1) and (3) of section 18 of the Digital Personal Data Protection Act, 2023 (22 of 2023), the Central Government hereby establishes, the Data Protection Board of India ... with effect from the date of publication of this notification in the Official Gazette.'"
    confidence: high
    valid_from: 2025-11-13
    valid_until: null
  - type: governed-by
    target: IN-DPDP-RULES-2025
    source: fact
    evidence: "The Press Information Bureau's explainer of 17 November 2025 (read directly 2026-11-01): 'The Rules establish a fully digital Data Protection Board of India, which will consist of four members.'"
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Notification G.S.R. 844(E) of 13 November 2025: Establishment of the Data Protection Board of India (Gazette of India, Extraordinary, No. 758)"
    url: "https://indiacode.gov.in/server/api/core/bitstreams/0302590e-c176-453d-96f1-e10b8eadc0c6/content"
    publisher: "India Code (text of the Gazette of India notification)"
    accessed: "2026-12-04"
    note: "Read directly (the text India Code extracts from the gazette PDF), in English and Hindi."
  - title: "DPDP Rules, 2025 Notified: A Citizen-Centric Framework for Privacy Protection and Responsible Data Use (17 November 2025)"
    url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf"
    publisher: "Press Information Bureau, Government of India"
    accessed: "2026-11-01"
---

# Data Protection Board of India

> **Created 2026-11-01** (roadmap #470) from the PIB's explainer. **Re-checked 2026-12-04:** the notification that
> establishes the Board and section 18 of the Act were read through India Code (below). Its members were not read.

## Establishment (read 2026-12-04)

Section 18(1) of [[IN-DPDP-ACT-2023]] provides for a Board "with effect from such date as the Central Government may,
by notification, appoint"; section 18(2) makes it "a body corporate". Notification G.S.R. 844(E), dated 13 November
2025 and published in the Gazette of India, Extraordinary, No. 758 of the same date, "hereby establishes, the Data
Protection Board of India ... with effect from the date of publication of this notification in the Official
Gazette", and says "The head office of the Data Protection Board of India shall be in the National Capital Region of
India". Hence `status: active` and `start_date` 13 November 2025 (the issue's e-gazette number,
CG-DL-E-14112025-267648, carries 14 November, probably the upload date).

## What is sourced

"The Board functions as an independent body that oversees compliance, inquires into breaches and ensures that corrective measures are taken. It plays a key role in enforcing the rights granted under the Act." Under the Rules it is "fully digital", has "four members", and complaints can be filed online and tracked "through a dedicated portal and mobile application". Appeals go to TDSAT, "the Appellate Tribunal".

## Relationships

`part-of` India (medium); `governed-by` [[IN-DPDP-ACT-2023]] and [[IN-DPDP-RULES-2025]].

## Sources

Listed in frontmatter, read directly.
