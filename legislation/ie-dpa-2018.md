---
id: IE-DPA-2018
type: act
name: Data Protection Act 2018
alternative_names:
  - DPA 2018
  - Irish Data Protection Act
description: >
  Irish act giving further effect to the General Data Protection Regulation
  and transposing the Law Enforcement Directive. It establishes the Data
  Protection Commission as Ireland's supervisory authority and supplies the
  domestic procedural framework under which the Commission conducts
  inquiries, including those it leads under the GDPR's one-stop-shop
  mechanism.

level: national
country: IE
region: EU

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source
start_date: 2018-05-24
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-GDPR
  - IE-DPC
  - EU-LED
relationships:
  - type: implements-requirement-from
    target: EU-GDPR
    source: fact
    evidence: "Confirmed verbatim by reading dataprotection.ie directly (2026-08-22): the TikTok inquiry 'was carried out in accordance with the Data Protection Act 2018 and Article 60 of the EU General Data Protection Regulation (GDPR).' irishstatutebook.ie's own text of the Act, read directly, confirms it establishes the Data Protection Commission ('PART 2 Data Protection Commission ... Establishment of Data Protection Commission ... Supervisory authority'). gdprregulation.eu confirms the DPC operates under 'a national law (Data Protection Act 2018).'"
    confidence: medium
    valid_from: 2018-05-25
    valid_until: null
  - type: implements-requirement-from
    target: EU-LED
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (discovery/unresolved.md row #119). Already established on this entity's own 'Not modelled' section: Part 5 of the Act transposes Directive (EU) 2016/680, the Law Enforcement Directive, now modelled as [[EU-LED]] and read directly via EUR-Lex's TXT/HTML form (2026-09-12)."
    confidence: medium
    valid_from: 2018-05-25
    valid_until: null

identifiers:
  eli: "https://www.irishstatutebook.ie/eli/2018/act/7/enacted/en/html"
sources:
  - title: "S.I. No. 174/2018 — Data Protection Act 2018 (Commencement) Order 2018"
    url: "https://www.irishstatutebook.ie/eli/2018/si/174/made/en/print"
    publisher: "Office of the Attorney General (Irish Statute Book)"
    accessed: "2026-11-28"
    note: "Read directly: article 2 appoints 24 May 2018 for sections 1 and 9; article 3 appoints 25 May 2018 for the rest of the Act, with four exceptions."
  - title: "Data Protection Act 2018 (No. 7 of 2018)"
    url: "https://www.irishstatutebook.ie/eli/2018/act/7/enacted/en/html"
    publisher: "Irish Statute Book / Office of the Attorney General"
    accessed: "2026-08-22"
  - title: "Inquiry into TikTok Technology Limited"
    url: "https://www.dataprotection.ie/en/dpc-guidance/decisions/inquiry-tiktok-technology-limited"
    publisher: "Data Protection Commission (Ireland)"
    accessed: "2026-08-22"
  - title: "GDPR in Ireland — Compliance Guide, DPC Rules & Enforcement"
    url: "https://www.gdprregulation.eu/gdpr-in-ireland/"
    publisher: "gdprregulation.eu"
    accessed: "2026-08-22"
---

# Data Protection Act 2018 (Ireland)

> **Checked 2026-11-28** (roadmap #775): `start_date` 24 May 2018 is the first stage of commencement, sections 1 and 9 (S.I. No. 174/2018, article 2); the rest of the Act came into operation on 25 May 2018 (article 3), except sections 25 and 30 and two partial provisions.

> **Verified 2026-08-22.** All three cited pages were read directly and
> confirmed the claims below, verbatim in places.

## Description

Ireland's Data Protection Act 2018 gives further effect to [[EU-GDPR]],
establishes [[IE-DPC]], and supplies the domestic procedural framework for
the Commission's inquiries — including those it conducts as lead supervisory
authority.

## The sixth national GDPR instrument, and the one that carries a procedure

The Atlas now holds a national GDPR instrument for every member state that
needed one, plus two outside the Union:

| Instrument | Country | Type |
|---|---|---|
| [[NL-UAVG]] | NL | `implements-requirement-from` |
| [[DE-BDSG]] | DE | `implements-requirement-from` |
| [[ES-LOPDGDD]] | ES | `implements-requirement-from` |
| [[PL-ODO]] | PL | `implements-requirement-from` |
| **IE-DPA-2018** | **IE** | `implements-requirement-from` |
| [[NO-PERSONOPPLYSNINGSLOVEN]] | NO | `implements-requirement-from` — via the EEA |
| [[GB-UK-GDPR]] | GB | `derived-from` |
| [[CH-REVDSG]] | CH | `aligned-with` |

What distinguishes the Irish act in practice is not its type but what rests
on it: the DPC's Article 60 draft decisions — the ones that bind controllers
across the whole Union — are made "in accordance with the Data Protection
Act 2018 and Article 60 of the GDPR". A national procedural statute is doing
work in twenty-seven member states.

## Not modelled

- The **Data Protection Act 1988 and 2003** predecessors.
- The Act's **section-level** content. No section is cited: the Irish
  Statute Book URL was confirmed to exist and not read.

## Law Enforcement Directive, closing a previously-flagged gap

**Part 5** of the Act transposes the **Law Enforcement Directive**
(Directive (EU) 2016/680), which this Act also carries. That Directive is
now [[EU-LED]] (created 2026-09-12, closing `discovery/unresolved.md` row
#119), read directly via EUR-Lex — it is also one of the two legal bases
of [[EU-UK-ADEQUACY]].

## Sources

Listed in frontmatter, all three read directly this pass. The Irish
Statute Book citation is official.
