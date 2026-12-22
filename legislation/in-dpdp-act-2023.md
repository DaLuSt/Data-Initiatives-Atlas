---
id: IN-DPDP-ACT-2023
type: act
name: "The Digital Personal Data Protection Act, 2023"
alternative_names:
  - "DPDP Act"
  - "DPDP Act, 2023"
  - "Digital Personal Data Protection Act"
description: >
  India's law on the protection of digital personal data, enacted by Parliament on 11 August 2023. It rests on seven
  principles (consent and transparency, purpose limitation, data minimisation, accuracy, storage limitation, security
  safeguards, accountability), calls those who decide the purpose and means of processing Data Fiduciaries and the
  individuals concerned Data Principals, creates the Data Protection Board of India, and sets penalties of up to
  250 crore rupees for failing to keep reasonable security safeguards. It came into force in stages from 13 November
  2025 (notification G.S.R. 843(E)): the definitions, the Board's provisions and the closing sections at once, two
  provisions a year later, and the main obligations eighteen months later.

level: national
country: IN
region: null

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: 2025-11-13
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - IN-DPB
related_entities:
  - IN
  - IN-DPB
  - IN-DPDP-RULES-2025
relationships:
  - type: applies-in
    target: IN
    source: fact
    evidence: "The Press Information Bureau's explainer of 17 November 2025 (read directly 2026-11-01): 'Parliament enacted the Digital Personal Data Protection Act on 11 August 2023. The law creates a full framework for the protection of digital personal data in India.' India Code's record of section 1 (read directly 2026-12-04), footnote: '13th November, 2025--- Ss. 2, 18 to 26, 35 to 43 and sub-section (1) and (3) of s. 44; One year from 13th November, 2025--- Sub-section (9) of s. 6 and clause (d) of sub-section (1) of s. 27; Eighteen Months from 13th November, 2025--- Ss. 3 to 5, sub-sections (1) to (8) and (10) of s. 6, ss. 7 to 17, s. 27 except clause (d) of sub-section (1) ..., ss. 28 to 34, 36, 37 and sub-section (2) of s. 44, vide notifn. No. G.S.R. 843(E), dated 13th November, 2025'."
    confidence: high
    valid_from: 2025-11-13
    valid_until: null
  - type: references
    target: IN-DPB
    source: fact
    evidence: "The Press Information Bureau's explainer of 17 November 2025 (read directly 2026-11-01): 'A central feature of the Act is the creation of the Data Protection Board of India. The Board functions as an independent body that oversees compliance, inquires into breaches and ensures that corrective measures are taken.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: references
    target: IN-MEITY
    source: fact
    evidence: "The Press Information Bureau's explainer of 17 November 2025 (read directly 2026-11-01) credits the Ministry of Electronics and Information Technology with the draft Rules; the Act itself was not read, so which body it names for each power was not confirmed."
    confidence: low
    valid_from: null
    valid_until: null

sources:
  - title: "The Digital Personal Data Protection Act, 2023 (No. 22 of 2023), Gazette of India Extraordinary, 11 August 2023, PDF"
    url: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf"
    publisher: "Ministry of Electronics and Information Technology, India"
    accessed: "2026-12-22"
  - title: "The Digital Personal Data Protection Act, 2023 — India Code record and section 1 (Short title and commencement)"
    url: "https://indiacode.gov.in/server/api/core/items/36286f63-f23d-42e0-abbc-096783609884"
    publisher: "India Code (Legislative Department, Ministry of Law and Justice), DSpace REST API"
    accessed: "2026-12-04"
    note: "Read directly: section 1(2) and its footnote giving the commencement dates under notification G.S.R. 843(E) of 13 November 2025; the Act's record gives Act No. 22 of 2023, enacted 11 August 2023, not repealed."
  - title: "DPDP Rules, 2025 Notified: A Citizen-Centric Framework for Privacy Protection and Responsible Data Use (17 November 2025)"
    url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf"
    publisher: "Press Information Bureau, Government of India"
    accessed: "2026-11-01"
---

# The Digital Personal Data Protection Act, 2023

> **Text read 2026-12-22** (roadmap #1095): selected sections of the Act as published in the Gazette of India, on the Ministry's site.

## What the law says

- **Scope (section 3):** digital personal data processed in India, and processing abroad "in connection with any activity
  related to offering of goods or services to Data Principals within the territory of India". Personal or domestic use, and data
  a person made public, are outside it.
- **Board (section 18):** the Data Protection Board of India ([[IN-DPB]]), established by the Central Government.
- **Transfers (section 16):** the Central Government may restrict transfers to countries it names.
- **Penalties (Schedule):** up to 250 crore rupees for failing to take security safeguards.

> **Created 2026-11-01** (roadmap #470, country group 1) from the Press Information Bureau's explainer. **Re-checked
> 2026-12-04 on India Code** (`indiacode.gov.in`, the Legislative Department's database, through its public REST API;
> the old `indiacode.nic.in` address now redirects there): section 1 and its commencement footnote and section 18
> were read. More sections were read on 2026-12-22, see below.

## Commencement (read 2026-12-04)

Section 1(2): the Act comes into force "on such date as the Central Government may, by notification in the Official
Gazette, appoint and different dates may be appointed for different provisions". India Code's footnote gives the
notification, G.S.R. 843(E) of 13 November 2025, and three stages:

| From | Provisions |
|---|---|
| 13 November 2025 | ss. 2 (definitions), 18 to 26 (the Board), 35 to 43, and s. 44(1) and (3) |
| one year later (13 November 2026) | s. 6(9) and s. 27(1)(d) |
| eighteen months later (13 May 2027) | ss. 3 to 5, s. 6(1) to (8) and (10), ss. 7 to 17, s. 27 (except (1)(d)), ss. 28 to 34, 36, 37 and s. 44(2) |

So `status: active` with `start_date` 13 November 2025, the first commencement; the obligations on Data Fiduciaries
and the rights of Data Principals (ss. 3 to 17) are not in force until the third stage, which this text says rather
than a status value (`metadata/relationship-types.md` §2.8). The dates in brackets are the stated periods counted
from 13 November 2025. India Code's editorial "legislative history" gives an "Enforcement Date" of 11 August 2023,
which is the date of assent; the footnote's notification is followed.

## What is sourced

"Parliament enacted the Digital Personal Data Protection Act on 11 August 2023." Key terms: Data Fiduciary, Data Principal (a parent or lawful guardian for a child, or the guardian of a person with a disability who cannot act independently), Data Processor, Consent Manager, and the Appellate Tribunal, the Telecom Disputes Settlement and Appellate Tribunal (TDSAT), which hears appeals against the Board's decisions. Penalties: up to ₹250 crore for failing to maintain reasonable security safeguards; up to ₹200 crore each for not notifying the Board or affected individuals of a breach and for violating obligations relating to children; up to ₹50 crore for any other violation. The Act "follows the SARAL approach" (Simple, Accessible, Rational and Actionable).

## Relationships

`applies-in` India (medium); `references` [[IN-DPB]] and [[IN-MEITY]]. The Rules made under it are [[IN-DPDP-RULES-2025]].

## Sources

Listed in frontmatter, read directly.
