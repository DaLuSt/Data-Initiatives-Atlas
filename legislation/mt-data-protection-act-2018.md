---
id: MT-DATA-PROTECTION-ACT-2018
type: act
name: "Data Protection Act (Cap. 586), Malta"
alternative_names:
  - "Data Protection Act, Cap. 586"
  - "Act XX of 2018"
description: >
  Malta's Data Protection Act (Chapter 586; Act XX of 2018, as amended by Act XII of 2021 and Legal Notice 212 of 2023),
  which implements and further specifies the General Data Protection Regulation, repeals and replaces the earlier
  Data Protection Act (Cap. 440), and establishes the Information and Data Protection Commissioner as the supervisory
  authority (Part V, articles 11 to 19).

level: national
country: MT
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2018-05-28
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - MT-IDPC
related_entities:
  - MT
  - MT-IDPC
  - EU-GDPR
relationships:
  - type: applies-in
    target: MT
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The consolidated text on Legislation Malta (legislation.mt, read directly 2026-11-30): 'CHAPTER 586 DATA PROTECTION ACT — AN ACT to repeal and to replace the Data Protection Act, Cap. 440. 28th May, 2018. ACT XX of 2018, as amended by Act XII of 2021 and Legal Notice 212 of 2023.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: implements-requirement-from
    target: EU-GDPR
    source: fact
    evidence: "Article 2: 'This Act implements and further specifies the relevant provisions of Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 ... (General Data Protection Regulation).'"
    confidence: high
    valid_from: 2018-05-28
    valid_until: null

sources:
  - title: "Data Protection Act, Chapter 586 (consolidated PDF)"
    url: "https://legislation.mt/getpdf/651a79f58a3ed60ca89ae68f"
    publisher: "Legislation Malta (Office of the State Advocate / Government of Malta)"
    accessed: "2026-11-30"
    note: "Read directly (21 pages, text layer): the long title and date, the arrangement of the Act, articles 1 to 3, 11 to 13 and 34. Reached from https://legislation.mt/eli/cap/586/eng."
---

# Data Protection Act (Cap. 586), Malta

> **Created 2026-11-30** (deepening the authorities added that day). Read directly as the consolidated text on
> Legislation Malta; only the articles cited were read.

## What the text says

- **Long title and date:** "AN ACT to repeal and to replace the Data Protection Act, Cap. 440", dated 28 May 2018; Act
  XX of 2018, as amended by Act XII of 2021 and Legal Notice 212 of 2023.
- **Purpose (article 2):** it "implements and further specifies the relevant provisions" of the GDPR ([[EU-GDPR]]).
- **The Commissioner (article 11):** "There shall be an Information and Data Protection Commissioner, who shall be
  appointed by the Prime Minister acting on the advice of the Cabinet of Ministers after consulting the Leader of the
  Opposition, to perform the duties of supervisory authority for the purposes of Chapter VI of the Regulation", and is
  responsible for "monitoring and enforcing the application of the provisions of this Act and the Regulation".
- **Independence (article 12):** the Commissioner "shall act with complete independence and shall be free from
  external influence"; **legal personality (article 13):** "a separate and distinct legal personality".
- **Other Parts (arrangement):** restrictions, consultation and prior authorisation (articles 5 to 9), transborder data
  transfers (10), administrative fines and penalties (20 to 23), appeals (24 to 31).
- **Repeal (article 34):** the Data Protection Act, Cap. 440, is repealed.
- **Entry into force:** the text read has no commencement article, so `start_date` is the date the consolidated text
  gives under the long title, 28 May 2018 (roadmap #775; discovery/unresolved.md row #291).

## Which body (roadmap #770)

[[MT-IDPC]], which article 11 establishes, is `governed-by` this Act.

## Relationships

Applies in [[MT]]; `implements-requirement-from` [[EU-GDPR]]; [[MT-IDPC]] is `governed-by` it.
