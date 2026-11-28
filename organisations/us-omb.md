---
id: US-OMB
type: organisation
name: "Office of Management and Budget"
alternative_names:
  - "OMB"
description: >
  An office in the Executive Office of the President of the United States (31 U.S.C. § 501), which took that name
  when Reorganization Plan No. 2 of 1970 designated the Bureau of the Budget as the Office of Management and Budget,
  effective 1 July 1970. Its own page gives its mission as assisting the President in meeting policy, budget,
  management and regulatory objectives and fulfilling the agency's statutory responsibilities. The E-Government Act of
  2002 established an Office of Electronic Government within it, and the Evidence Act's Title II a Chief Data Officer
  Council.

level: national
country: US
region: null

status: active
confidence: high
coverage: low
verification: primary-source
organisation_role: executive

start_date: 1970-07-01
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - US
  - US-E-GOV-ACT-2002
  - US-EVIDENCE-ACT-2018
relationships:
  - type: part-of
    target: US
    source: fact
    evidence: "31 U.S.C. § 501 (United States Code, 2023 edition, on govinfo.gov), read directly 2026-11-28: 'The Office of Management and Budget is an office in the Executive Office of the President.' Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1970-07-01
    valid_until: null
  - type: governed-by
    target: US-E-GOV-ACT-2002
    source: fact
    evidence: "Public Law 107-347 on govinfo.gov, read directly 2026-11-28, new 44 U.S.C. § 3602: 'There is established in the Office of Management and Budget an Office of Electronic Government', headed by an Administrator appointed by the President who 'shall assist the Director in carrying out-- (1) all functions under this chapter'. The Act sets OMB's electronic-government functions (roadmap #770)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: US-EVIDENCE-ACT-2018
    source: fact
    evidence: "Public Law 115-435 on govinfo.gov, read directly 2026-11-28, new 44 U.S.C. § 3520A: 'There is established in the Office of Management and Budget a Chief Data Officer Council', which 'shall-- (1) establish Governmentwide best practices for the use, protection, dissemination, and generation of data; (2) promote and encourage data sharing agreements'. The Council sits in OMB; the edge is medium because the Act's duties fall on the Council and the agencies as well as on OMB itself (roadmap #770)."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "31 U.S.C. § 501 — Office of Management and Budget (United States Code, 2023 edition)"
    url: "https://www.govinfo.gov/content/pkg/USCODE-2023-title31/html/USCODE-2023-title31-subtitleI-chap5-subchapI-sec501.htm"
    publisher: "U.S. Government Publishing Office (govinfo)"
    accessed: "2026-11-28"
    note: "Read directly: the section, its source credits (Reorg. Plan No. 2 of 1970, eff. July 1, 1970, §102(a)) and the reorganization plan's text set out in the notes, whose repealed section 102 'designated the Bureau of the Budget as the Office of Management and Budget'."
  - title: "Public Law 107-347, E-Government Act of 2002"
    url: "https://www.govinfo.gov/content/pkg/PLAW-107publ347/html/PLAW-107publ347.htm"
    publisher: "U.S. Government Publishing Office (govinfo)"
    accessed: "2026-11-28"
    note: "Read directly: new 44 U.S.C. § 3602."
  - title: "Public Law 115-435, Foundations for Evidence-Based Policymaking Act of 2018"
    url: "https://www.govinfo.gov/content/pkg/PLAW-115publ435/html/PLAW-115publ435.htm"
    publisher: "U.S. Government Publishing Office (govinfo)"
    accessed: "2026-11-28"
    note: "Read directly: new 44 U.S.C. § 3520A."
  - title: "Office of Management and Budget — About"
    url: "https://www.whitehouse.gov/omb/"
    publisher: "The White House"
    accessed: "2026-11-28"
    note: "Read directly: 'OMB's mission is to assist the President in meeting his policy, budget, management and regulatory objectives and to fulfill the agency's statutory responsibilities.'"
---

# Office of Management and Budget (United States)

> **Created 2026-11-28** (roadmap #770), so that the E-Government Act of 2002 and the Evidence Act have the body
> their own texts name. The statute, both public laws and OMB's own page were read directly.

## Where it sits

An office in the Executive Office of the President (31 U.S.C. § 501). The name dates from Reorganization Plan No. 2
of 1970, effective 1 July 1970, which designated the Bureau of the Budget as the Office of Management and Budget.
That section of the plan was repealed when title 31 was codified in 1982 (Pub. L. 97-258), which restated the office
in § 501; the section's source credits go back to the Act of 10 June 1921. `start_date` is the 1970 date; the
Bureau of the Budget is not modelled as a predecessor entity.

## What the two Acts give it

- **E-Government Act of 2002:** an Office of Electronic Government in OMB, headed by an Administrator appointed by
  the President, assisting the Director with the chapter's functions (44 U.S.C. § 3602).
- **Evidence Act, Title II (OPEN Government Data Act):** a Chief Data Officer Council in OMB, to set government-wide
  best practices for data and promote data-sharing agreements (44 U.S.C. § 3520A).

## Relationships

Part of [[US]]; `governed-by` [[US-E-GOV-ACT-2002]] and [[US-EVIDENCE-ACT-2018]].
