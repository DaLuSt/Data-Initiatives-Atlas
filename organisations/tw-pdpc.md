---
id: TW-PDPC
type: organisation
name: "Personal Data Protection Commission (Taiwan)"
alternative_names:
  - "個人資料保護委員會"
  - "PDPC (Taiwan)"
description: >
  Taiwan's Personal Data Protection Commission, named as the competent authority of the
  Personal Data Protection Act (Article 1-1). The Ministry of Justice's database lists
  its Preparatory Office as the agency responsible for the Act, so the Commission is
  recorded as planned.

level: national
country: "TW"
region: null

status: planned
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: governed-by
    target: TW-PDPA
    source: fact
    evidence: "Personal Data Protection Act, read 2026-12-19 in the Ministry of Justice's English database: Article 1-1, 'The competent authority of the PDPA is the Personal Data Protection Commission (the \"PDPC\")'; Article 55, 'The Enforcement Rules of the PDPA shall be prescribed by the competent authority.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: applies-in
    target: TW
    source: fact
    evidence: "Personal Data Protection Act, Article 1-1, read 2026-12-19: the Act's competent authority in Taiwan. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Personal Data Protection Act (English), Laws & Regulations Database of The Republic of China (Taiwan)"
    url: "https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=I0050021"
    publisher: "Ministry of Justice (Taiwan)"
    accessed: "2026-12-19"
---

# Personal Data Protection Commission (Taiwan)

> **Read 2026-12-19** in the Ministry of Justice's English database: Articles 1-1 and 55 of the PDPA and the database's title record. The Commission's (or its Preparatory Office's) own website and organisation act were not read.

## Notes

- **Status `planned`, confidence medium:** the Act names the Commission as competent authority, but the database's 'Category' field reads 'Preparatory Office of Personal Data Protection Commission（個人資料保護委員會籌備處）'. Whether the Commission itself has been set up was not read.
- Governed by [[TW-PDPA]].
