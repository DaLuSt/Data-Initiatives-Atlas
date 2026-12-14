---
id: GB-UKSA
type: organisation
name: UK Statistics Authority
alternative_names:
  - UKSA
  - Statistics Authority
description: >
  Non-ministerial department of the United Kingdom, independent of
  government, which oversees the UK statistical system and reports directly
  to Parliament and the devolved legislatures rather than to ministers. The
  Office for National Statistics is its executive office. It carries the
  United Kingdom's multilateral statistical engagement, including membership
  of the Conference of European Statisticians and its Bureau.
  Established as the Statistics Board by section 1 of the Statistics and Registration Service Act 2007, in force on 1 December 2007; its statistical functions began on 1 April 2008.

level: national
country: GB
region: null

status: active
confidence: medium
coverage: low
verification: primary-source
organisation_role: regulatory
start_date: 2007-12-01
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - GB-SRSA-2007
  - GB-ONS
  - GB-OSR
  - UN-CES
  - INTL-OECD-CSSP
relationships:
  - type: governed-by
    target: GB-SRSA-2007
    source: fact
    evidence: "Statistics and Registration Service Act 2007, section 1 (as enacted), read 2026-12-14 on legislation.gov.uk: '(1) There is to be a body corporate to be known as the Statistics Board (in this Part called “the Board”).' The Board operates as the UK Statistics Authority."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: UN-CES
    source: fact
    evidence: "Re-read 2026-12-04 at the page's new address (uksa.statisticsauthority.gov.uk/about-the-authority/working-internationally/multilateral-engagement/), read directly: 'Some of the main bodies which we work with include: ... United Nations Economic Commission for Europe (UNECE) ... The Conference of European Statisticians (CES) and its Bureau, of which the UK is a member, drives statistical work within the region.' The page is the Authority's own and lists the CES among the bodies 'we work with', so the Authority's participation is sourced; it does not say whether the seat is held in the name of the Authority or of the ONS, its executive office. unece.org still answers 403."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Multilateral Engagement — UK Statistics Authority"
    url: "https://uksa.statisticsauthority.gov.uk/about-the-authority/working-internationally/multilateral-engagement/"
    publisher: "UK Statistics Authority"
    accessed: "2026-12-04"
  - title: "Statistics and Registration Service Act 2007, section 1"
    url: "https://www.legislation.gov.uk/ukpga/2007/18/section/1"
    publisher: "legislation.gov.uk (The National Archives)"
    accessed: "2026-11-23"
  - title: "About the UK Statistics Authority"
    url: "https://uksa.statisticsauthority.gov.uk/about-the-authority/"
    publisher: "UK Statistics Authority"
    accessed: "2026-11-23"
  - title: "Statistics and Registration Service Act 2007 (Commencement No. 2 and Transitional Provision) Order 2008 (S.I. 2008/839)"
    url: "https://www.legislation.gov.uk/uksi/2008/839/made"
    publisher: "legislation.gov.uk (The National Archives)"
    accessed: "2026-11-23"
  - title: "Working internationally — UK Statistics Authority"
    url: "https://uksa.statisticsauthority.gov.uk/about-the-authority/working-internationally/"
    publisher: "UK Statistics Authority"
    accessed: "2026-08-22"
  - title: "About us — Office for National Statistics"
    url: "https://www.ons.gov.uk/aboutus"
    publisher: "Office for National Statistics (UK)"
    accessed: "2026-08-22"
  - title: "Bureau of the Conference of European Statisticians (CES)"
    url: "https://unece.org/statistics/ces/bureau-conference-european-statisticians-ces"
    publisher: "United Nations Economic Commission for Europe (UNECE)"
---

# UK Statistics Authority

> **Verified 2026-08-22.** ons.gov.uk's own "About us" page and the UKSA's
> (moved) international-engagement page were read directly. The
> CES/Bureau membership claim could not be re-confirmed this pass — see
> that relationship's evidence — because `unece.org` is bot-walled and the
> UKSA page that originally supported it no longer states it. The claim is
> retained, not removed.

> **Dated 2026-11-23** (roadmap #775). legislation.gov.uk, read directly. Statistics and Registration Service Act 2007, section 1(1): 'There is to be a body corporate to be known as the Statistics Board'; its commencement annotation reads 'S. 1 in force at 1.12.2007 by S.I. 2007/3388, art. 2(a)'. The Commencement No. 2 Order (S.I. 2008/839) brought the rest of the Act into force on 1 April 2008, including the Board's functions on official and national statistics (sections 8, 9 and 12 to 23). The Authority's own pages say it 'was established under the Statistics and Registration Service Act 2007' and, on its home page, 'established in 2008'. `start_date` is the legal creation, 1 December 2007, as for [[NL-TIB]]; the 2008 date is when it took up its functions.

## Description

Confirmed by reading ons.gov.uk's "About us" page (2026-08-22): "We are
independent of ministers and instead report through the UK Statistics
Authority to Parliament and the devolved governments of Scotland, Wales
and Northern Ireland." The UK Statistics Authority oversees
the UK statistical system and reports **to Parliament and the devolved
legislatures rather than to ministers**. [[GB-ONS]] is its executive office.

## Why this entity exists: to resolve a caveat, honestly, by not resolving it

[[GB-ONS]] asserts `participates-in` [[UN-CES]], and its evidence string
carries an explicit warning: *the sources establish that **the UK** is a CES
and Bureau member; whether the seat belongs to the ONS or to the UK
Statistics Authority is not distinguished.* `progress/backlog.md` listed the
Authority as the thing that would settle it.

**It does not settle it.** The sources found describe the Authority's
multilateral engagement and the UK's CES membership without saying which body
holds the seat, so this batch does the only defensible thing: records the
participation on **both**, at `confidence: low` here, with the ambiguity
stated in both evidence strings.

That is worse than a clean answer and better than a confident guess. A reader
following either edge is told the same thing: the UK is a member, and the
Atlas does not know through which body.

## What the structure does say

`part-of` runs from [[GB-ONS]] to here, and that edge **is** well founded —
the ONS's own pages describe it as the Authority's executive office. It is
the first `part-of` edge in the UK batch, and it gives the statistical layer
the two-tier shape the other countries' offices do not have in the Atlas:

| Country | Office | Parent modelled? |
|---|---|---|
| Netherlands | [[NL-CBS]] | no |
| Germany | [[DE-DESTATIS]] | no |
| Belgium | [[BE-STATBEL]] | no |
| Spain | [[ES-INE]] | no |
| Poland | [[PL-GUS]] | no |
| **United Kingdom** | [[GB-ONS]] | **yes — this entity** |

Whether the other five have an equivalent oversight body that the Atlas
simply has not researched is unknown, and is a fair question for a later
pass.

## `coverage: low`

The Authority's founding statute is now read (2026-11-22, see the dated note
above): section 1 of the Statistics and Registration Service Act 2007 creates
the Statistics Board, and the Authority's own "About the Authority" page says
it "was established under the Statistics and Registration Service Act 2007".
Its board is unrecorded. The Office for Statistics Regulation, the Authority's
regulatory arm, was added as [[GB-OSR]] on 2026-10-09 (it carries the `part-of`
edge pointing here).

## Relationships

- `participates-in` [[UN-CES]] at `confidence: medium` (raised 2026-12-04, when the
  Authority's own "Multilateral Engagement" page was found again at its new address and
  read: it lists the CES among the bodies "we work with" and says the UK is a member of
  the CES and its Bureau). No source names the seat-holder; by the owner's decision of
  2026-12-04 the UK's participation is recorded here only, and [[GB-ONS]]'s edge was removed.

[[GB-ONS]] carries the `part-of` edge pointing here.

## Sources

Listed in frontmatter.
