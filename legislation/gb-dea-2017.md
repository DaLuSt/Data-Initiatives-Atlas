---
id: GB-DEA-2017
type: act
rank: ordinary
name: "Digital Economy Act 2017"
alternative_names:
  - "2017 c. 30"
description: >
  UK Act of 27 April 2017. Its Part 5 (Digital government) creates powers for public authorities to share information:
  for improving public service delivery, on civil registration, for debt owed to and fraud against the public sector,
  and for research. Under Chapter 5, information held by a public authority may be disclosed for research only after
  it has been processed so that no person can reasonably be identified, under a code of practice issued by the
  Statistics Board (the UK Statistics Authority). Chapter 7 widens the sharing of HMRC and other data with the Board
  by amending the Statistics and Registration Service Act 2007.

level: national
country: GB
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2017-04-27
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-RESEARCH
related_entities:
  - GB-UKSA
  - GB-SRSA-2007
relationships:
  - type: applies-in
    target: GB
    source: fact
    evidence: "Read 2026-12-21 on legislation.gov.uk (the Act as enacted): long title ending '[27th April 2017]'; section 118(1), 'The following come into force on the day on which this Act is passed', listing among others sections 88 and 112. An Act of the UK Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2017-04-27
    valid_until: null
  - type: amends
    target: GB-SRSA-2007
    source: fact
    evidence: "Digital Economy Act 2017, section 78(1), read 2026-12-21: 'Section 45 of the Statistics and Registration Service Act 2007 (disclosure of HMRC information to the Statistics Board) is amended as follows.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: references
    target: GB-UKSA
    source: fact
    evidence: "Digital Economy Act 2017, section 70(1), read 2026-12-21: 'The Statistics Board must issue a code of practice about— a the disclosure of personal information under section 64, b the processing of information under that section, and c the holding or use of personal information disclosed under that section.' The Statistics Board is the body known as the UK Statistics Authority."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Digital Economy Act 2017 (as enacted)"
    url: "https://www.legislation.gov.uk/ukpga/2017/30/enacted"
    publisher: "legislation.gov.uk (The National Archives)"
    accessed: "2026-12-21"
  - title: "Digital Economy Act 2017 (revised text, up to date to December 2026)"
    url: "https://www.legislation.gov.uk/ukpga/2017/30"
    publisher: "The National Archives (legislation.gov.uk)"
    accessed: "2026-12-22"
---

# Digital Economy Act 2017

> **Read 2026-12-21** on legislation.gov.uk, the Act as enacted (its XML): the long title, Part 5 Chapters 1, 5 and 7,
> and section 118. Re-read on 2026-12-22 in the revised text (up to date to December 2026): the passages quoted are unchanged
> except where noted.

## What the source says

- **Part 5, Chapter 1, section 35(1):** 'A specified person may disclose information held by the person in connection
  with any of the person’s functions to another specified person for the purposes of an objective which is a specified
  objective in relation to each of those persons.'
- **Chapter 5, section 64(1):** 'Information held by a public authority in connection with the authority’s functions
  may be disclosed to another person for the purposes of research which is being or is to be carried out.' Personal
  information must first be processed so that 'the person’s identity is not specified in the information' and is not
  reasonably likely to be deduced.
- **Section 70:** the Statistics Board ([[GB-UKSA]]) issues the code of practice for these research disclosures.
- **Chapter 7, section 78:** amends section 45 of [[GB-SRSA-2007]] on disclosure of HMRC information to the Board.
- **Section 35(8), current text:** nothing in sections 35 to 39 authorises a disclosure that 'contravenes the data
  protection legislation'; as enacted, it named the Data Protection Act 1998. Section 70(2) ties the research code of
  practice to the data-sharing code under section 121 of the [[GB-DPA-2018]].

## Not read

- Schedule 4's list of specified persons; the codes of practice themselves; the
  commencement regulations for the Part 5 provisions not commenced on passing.
