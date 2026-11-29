---
id: SS-NCA
type: organisation
name: "National Communication Authority (South Sudan)"
alternative_names:
  - "NCA"
  - "National Communications Authority"
description: >
  South Sudan's regulator for electronic communications, established by the National Communication Act, 2012 as a
  body with corporate personality, answerable to the President and under the direct supervision of the competent
  minister. Its own site describes it as the statutory body mandated to license and regulate electronic communication
  activities and services, covering ICT, telecommunications, postal, courier and broadcasting.

level: national
country: SS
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
  - SS
  - SS-NATIONAL-COMMUNICATION-ACT-2012
relationships:
  - type: part-of
    target: SS
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The National Communication Act, 2012 (Act No. 24), section 7, read directly 2026-11-29 as the PDF the Authority publishes: '(1) There shall be established a body to be known as the National Communication Authority which shall have corporate personality ... (2) The Authority shall be answerable to the President of the Republic of South Sudan and shall be under the direct supervision of the Competent Minister.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: SS-NATIONAL-COMMUNICATION-ACT-2012
    source: fact
    evidence: "The same Act, section 7(1), establishes the Authority, and its chapters set its objectives, functions and powers (sections 8 and 9) and its board (section 10). The Authority's own About page, read directly 2026-11-29: 'The National Communication Authority (NCA), established by the National Communication Act 2012, is the government agency mandated to regulate ...'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "National Communication Act, 2012 (Act No. 24)"
    url: "https://www-nca-gov-ss.filesusr.com/ugd/95e4a1_c690cc725bf24802a5ced6ff0a44c275.pdf"
    publisher: "National Communication Authority (NCA), Republic of South Sudan"
    accessed: "2026-11-29"
    note: "Read directly (48 pages, text layer), linked from the Authority's Policies & Regulations page: section 1 (title and commencement), section 7 (establishment and supervision of the Authority) and the table of contents."
  - title: "About Us — National Communication Authority"
    url: "https://www.nca.gov.ss/about-us"
    publisher: "National Communication Authority (NCA), Republic of South Sudan"
    accessed: "2026-11-29"
  - title: "National Communication Authority — home page"
    url: "https://nca.gov.ss/"
    publisher: "National Communication Authority (NCA), Republic of South Sudan"
    accessed: "2026-11-29"
    note: "Read directly: 'The National Communication Authority (NCA) was established through the National Communication Act of 2012 as an independent government agency to regulate and develop the ICT, telecommunications, postal, courier, and broadcasting sectors in South Sudan', and the figure '2012 Established'."
---

# National Communication Authority (South Sudan)

> **Created 2026-11-29** (roadmap #482, South Sudan). From the Authority's own site and the Act's text it publishes, both
> read directly. `start_date` is empty: the Act comes into force "on the date of signature", which the text does not
> give, and the home page gives only the year 2012.

## What the Act says about it

- **Establishment and status (section 7):** a body with corporate personality, "answerable to the President of the
  Republic of South Sudan and ... under the direct supervision of the Competent Minister", headquartered in the
  national capital; the competent minister determines general policy.
- **Its own description:** "the statutory body mandated to license and regulate electronic communication activities
  and services in the country" (About page), covering ICT, telecommunications, postal, courier and broadcasting.
- **Regulations it publishes:** frequency, dispute resolution, postal services, licensing, interconnection, type
  approval and numbering regulations, all of 2016 (listed on its Policies & Regulations page, not modelled).

## Relationships

Part of [[SS]]; `governed-by` [[SS-NATIONAL-COMMUNICATION-ACT-2012]].
