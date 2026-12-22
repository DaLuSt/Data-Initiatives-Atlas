---
id: QA-NCSA
type: organisation
name: "National Cyber Security Agency"
name_en: "National Cyber Security Agency, Qatar"
alternative_names:
  - "National Cyber Security Agency, Qatar"
  - "NCSA"
description: >
  Qatar's cybersecurity agency, set up by an Amiri decree of 2021 under the direct supervision of the Prime Minister. It also handles personal data privacy: it publishes the guidelines under Law No. 13 of 2016 and receives complaints.

level: national
country: QA
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
relationships:
  - type: part-of
    target: QA
    source: fact
    evidence: "Read 2026-12-22. The Agency's home page: 'The National Cyber Security Agency was established by Amiri Decree No. (1) of 2021 and operates under the direct supervision of His Excellency, the Prime Minister.' An agency of the State of Qatar. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: QA-LAW-13-2016
    source: fact
    evidence: "Read 2026-12-22. The Agency's Personal Data Privacy Protection page: individuals may complain about 'any practice they believe to be in violation of the provisions of the Personal Data Privacy Protection Law', to the Agency. The law itself names a unit of the then Ministry of Transport and Communications."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "National Cyber Security Agency: home page"
    url: "https://ncsa.gov.qa/en"
    publisher: "National Cyber Security Agency, Qatar"
    accessed: "2026-12-22"
  - title: "Personal Data Privacy Protection"
    url: "https://ncsa.gov.qa/en/pages/personal-data-privacy-protection-department"
    publisher: "National Cyber Security Agency, Qatar"
    accessed: "2026-12-22"
---

# National Cyber Security Agency, Qatar

> **Read 2026-12-22** (roadmap #1095).

## What the source says

- **Origin:** Amiri Decree No. (1) of 2021, which was not read; the page gives no day, so `start_date` is empty.
- **Personal data privacy:** the Agency "has developed a set of guiding principles intended to inform individuals of their
  rights under Law No. (13) of 2016", and takes individual complaints and breach notifications.
- **Link to the law:** [[QA-LAW-13-2016]] itself names a unit of the then Ministry of Transport and Communications. The act
  that moved the task to the Agency was not read, so the link has medium confidence.

Read on the Agency's site in a headless browser.
