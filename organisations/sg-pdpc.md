---
id: SG-PDPC
type: organisation
name: "Personal Data Protection Commission"
alternative_names:
  - "PDPC"
description: >
  Singapore's data-protection commission. Only its site's structure was read
  (sections on the legislation and the Do Not Call Registry); its mandate
  and founding date are from search summaries and are not asserted.

level: national
country: SG
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SG
relationships:
  - type: governed-by
    target: SG-PDPA-2012
    source: fact
    evidence: "Read 2026-12-22. The Commission's page on the Act gives the 'Establishment of the PDPC on 2 January' 2013 in the development of the PDPA. The Act's own text could not be read, so confidence is medium."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: SG
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. pdpc.gov.sg, read directly (2026-10-11), is the site of the 'Personal Data Protection Commission' (page 'About PDPC', published 1 April 2026), with sections 'The Legislation' and 'Do Not Call Registry'."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "About PDPC — Personal Data Protection Commission"
    url: "https://pdpc.gov.sg/Who-We-Are/About-Us"
    publisher: "Personal Data Protection Commission (Singapore)"
    accessed: "2026-10-11"
  - title: "PDPA Overview / Personal Data Protection Act"
    url: "https://www.pdpc.gov.sg/overview-of-pdpa/the-legislation/personal-data-protection-act"
    publisher: "Personal Data Protection Commission Singapore"
    accessed: "2026-12-22"
---

# Personal Data Protection Commission (PDPC), Singapore

> **Created 2026-10-11** (roadmap #475, Singapore). Deliberately thin: the About page loaded as a shell (the article text did not render for the agent or the runner), so only the page's title, date and navigation were read. Search summaries say the Commission was established on 2 January 2013 to administer and enforce the Personal Data Protection Act 2012 and that it runs the Do Not Call Registry; neither is asserted here as a read fact. The Singapore Statutes Online page for the Act returns a 403. On 2026-12-22 the Commission's own page on the Act rendered in a headless browser and was read; see [[SG-PDPA-2012]].

## Description

Singapore's data-protection commission. Its site, read directly, has sections on the legislation and the Do Not Call Registry and on organisations, individuals, media and events.

## Relationships

`part-of` [[SG]] (anchor edge); `governed-by` [[SG-PDPA-2012]].
