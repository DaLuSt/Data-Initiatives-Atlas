---
id: TW
type: country
name: "Taiwan"
alternative_names:
  - "Chinese Taipei"
description: >
  Country anchor entity for Taiwan, created on 2026-12-19 under the owner's rule that a place outside the UN gets an
  anchor when it has its own data protection law in force, readable at an official source (countries/README.md). Its
  Ministry of Justice publishes the Personal Data Protection Act in English. APEC lists it among its 21 member
  economies as "Chinese Taipei", and the Global CBPR Forum lists it as a member. The code is ISO 3166-1 alpha-2 TW; it
  is not in the UN M49 table. The entity records what these sources say and takes no position on its status.

level: national
country: TW
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains: []
organisations:
  - TW-PDPC
related_entities:
  - TW-PDPA
relationships:
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-19): the table 'APEC Members / Date of Joining' lists 'Chinese Taipei 12-14 Nov 1991' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Global CBPR Forum's Members & Associates page (read directly 2026-12-19) lists Chinese Taipei among its Members; its About page says the Forum 'was established in 2022, by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei, and the United States of America'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Personal Data Protection Act (English), Laws & Regulations Database of The Republic of China (Taiwan)"
    url: "https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=I0050021"
    publisher: "Ministry of Justice (Taiwan)"
    accessed: "2026-12-19"
  - title: "Our members"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "Asia-Pacific Economic Cooperation"
    accessed: "2026-12-19"
  - title: "Members & Associates"
    url: "https://www.globalcbpr.org/about/membership/"
    publisher: "Global CBPR Forum"
    accessed: "2026-12-19"
---

# Taiwan

> **Created 2026-12-19** under the owner's own-law rule for places outside the UN (roadmap #1091, candidate C15).
> APEC and the Global CBPR Forum call it "Chinese Taipei", kept as an alternative name. Not in the UN M49 table, so the
> site's Country filter does not place it in a UN region.

## Relationships

`member-of` [[INTL-APEC]] and [[INTL-GLOBAL-CBPR-FORUM]]. [[TW-PDPA]] `applies-in` this anchor.

## Sources

Listed in frontmatter.
