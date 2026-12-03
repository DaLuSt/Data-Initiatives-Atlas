---
id: INTL-AU
type: organisation
name: "African Union (AU)"
alternative_names:
  - "AU"
  - "African Union Commission"
description: >
  The continental organisation of African States whose Assembly adopted the Malabo Convention on cyber security and
  personal data protection and whose Executive Council endorsed the Digital Transformation Strategy for Africa and the
  Data Policy Framework. Known here only through those instruments and its treaty status list of 55 countries.

level: regional
country: null
region: null

status: active
organisation_role: executive
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-03"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - INTL-AU-MALABO-CONVENTION
  - INTL-AU-DPF
  - INTL-AU-DTS
  - BI
  - CM
  - CF
  - TD
  - CG
  - CD
  - GQ
  - GA
  - ST
  - KM
  - DJ
  - ER
  - ET
  - KE
  - MG
  - MU
  - RW
  - SC
  - SO
  - SS
  - SD
  - TZ
  - UG
  - DZ
  - EG
  - LY
  - MR
  - MA
  - TN
  - AO
  - BW
  - SZ
  - LS
  - MW
  - MZ
  - NA
  - ZA
  - ZM
  - ZW
  - BJ
  - BF
  - CV
  - CI
  - GM
  - GH
  - GN
  - GW
  - LR
  - ML
  - NE
  - NG
  - SN
  - SL
  - TG
relationships:
  - type: related-to
    target: INTL-AU-MALABO-CONVENTION
    source: fact
    evidence: "The treaty page and status list (read directly 2026-10-23) are the African Union's: the convention was adopted by the AU Assembly at Malabo on 27 June 2014."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: INTL-AU-DPF
    source: fact
    evidence: "The AU Data Policy Framework (read directly 2026-10-23) was developed by the AU Commission and 'endorsed by the AU Executive Council in February 2022'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: INTL-AU-DTS
    source: fact
    evidence: "The framework (read directly 2026-10-23) says the Executive Council endorsed the Digital Transformation Strategy for Africa in February 2020."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "African Union Convention on Cyber Security and Personal Data Protection (treaty page)"
    url: "https://au.int/en/treaties/african-union-convention-cyber-security-and-personal-data-protection"
    publisher: "African Union"
    accessed: "2026-10-23"
  - title: "AU Data Policy Framework (document page)"
    url: "https://au.int/en/documents/20220728/au-data-policy-framework"
    publisher: "African Union"
    accessed: "2026-10-23"
  - title: "Member States — African Union (country profiles)"
    url: "https://au.int/en/member_states/countryprofiles2"
    publisher: "African Union"
    accessed: "2026-12-03"
---

# African Union (AU)

> **Created 2026-10-23** (roadmap #548 and the other African sub-regions: a body that spans them is added once). **Known only through its data instruments**: the Malabo Convention's treaty page and status list and the Data Policy Framework, read directly. The AU's constitutive act, membership and organs were not read; no country edges are drawn (the 55 countries on the status list are those of the treaty, not a membership list).

## What is sourced

An Assembly (which adopted the Malabo Convention in 2014), an Executive Council (which endorsed the Digital Transformation Strategy in February 2020 and the Data Policy Framework in February 2022), a Commission with an Infrastructure and Energy Department that publishes the framework, and a Specialized Technical Committee on Communication and ICT.

## Relationships

`related-to` [[INTL-AU-MALABO-CONVENTION]], [[INTL-AU-DPF]] and [[INTL-AU-DTS]].

**2026-12-03** (roadmap #539). The Member States page (country profiles), read directly, lists 55 Member States by region with the date each joined the OAU or the AU (most on 25 May 1963; Morocco "1963/31 January 2017"; South Sudan 27 July 2011). Fifty-four were linked first (since the same day as `member-of` edges on the countries' files, metadata/relationship-types.md §2.7), with the joining date in the evidence rather than in `valid_from`, because the date is of joining the OAU, the AU's predecessor. The Sahrawi Arab Democratic Republic (joined 22 February 1982), which has no ISO or UN M49 code, was linked the same day through an anchor of its own, [[XS]] (owner decision; `metadata/ontology.md` §2.1), so all 55 are linked.

## Sources

Listed in frontmatter, read directly.
