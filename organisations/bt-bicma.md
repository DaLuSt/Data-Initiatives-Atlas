---
id: BT-BICMA
type: organisation
name: "Bhutan InfoComm and Media Authority"
alternative_names:
  - "BICMA"
description: >
  Bhutan's converged regulator for information and communications technology, telecommunications, media and film,
  established as an autonomous regulatory authority by the Information, Communications and Media Act of Bhutan 2018.
  Its board is chaired by the Secretary of the Ministry of Information and Communication. Its own site lists its
  mandates: ICT and telecom services, radio spectrum, universal service projects, licensing of telecom services, cable
  television, broadcast media, printing presses and publications, and technical standards.

level: national
country: BT
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - BT
  - BT-ICM-ACT-2018
relationships:
  - type: part-of
    target: BT
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Authority's own Background page (bicma.gov.bt, read directly 2026-11-29): 'The Bhutan InfoComm and Media Authority (BICMA) is an government agency established as per the provisions of the Information, Communications and Media Act of Bhutan 2018.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: BT-ICM-ACT-2018
    source: fact
    evidence: "The Information, Communications and Media Act of Bhutan 2018, read directly 2026-11-29 as the PDF on the Authority's site, section 28: 'There shall be an autonomous regulatory authority called the Bhutan InfoComm and Media Authority to carry out responsibilities entrusted under this Act'; section 29 sets its membership, chaired by the Secretary of the Ministry of Information and Communication."
    confidence: high
    valid_from: 2018-01-08
    valid_until: null

sources:
  - title: "Background — Bhutan InfoComm and Media Authority"
    url: "https://www.bicma.gov.bt/?page_id=53"
    publisher: "Bhutan InfoComm and Media Authority (BICMA)"
    accessed: "2026-11-29"
  - title: "Information, Communications and Media Act of Bhutan 2018 (English and Dzongkha)"
    url: "https://www.bicma.gov.bt/data/publications/act/BICM_Act_2018_English.pdf"
    publisher: "Bhutan InfoComm and Media Authority (BICMA)"
    accessed: "2026-11-29"
    note: "Read directly (348 pages, text layer): sections 1 to 6, 28 and 29."
---

# Bhutan InfoComm and Media Authority

> **Created 2026-11-29** (roadmap #479, Bhutan). From the Authority's own Background page and the 2018 Act it publishes,
> both read directly. `start_date` is empty: the Act establishing the Authority in its present form came into force on
> 8 January 2018, but the Authority existed before it under the 2006 Act, and its original founding date was not read.

## What the sources say

- **Establishment (Act, section 28):** "an autonomous regulatory authority called the Bhutan InfoComm and Media Authority
  to carry out responsibilities entrusted under this Act". Section 29: the Authority, assisted by a Secretariat, is
  chaired by the Secretary of the Ministry of Information and Communication, with members from two other ministries,
  the media or film industry and the ICT industry.
- **Mandates (Background page):** secure, reliable and affordable ICT and telecom services; managing access to the
  radio-frequency spectrum; universal service projects; licensing and enforcement for telecom services, cable TV,
  broadcast media, printing presses, publications and ICT facilities and services; and technical standards for
  interoperability, spectrum and telephone numbers.

## Relationships

Part of [[BT]]; `governed-by` [[BT-ICM-ACT-2018]].
