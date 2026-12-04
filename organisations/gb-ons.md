---
id: GB-ONS
type: organisation
name: Office for National Statistics
alternative_names:
  - ONS
description: >
  The United Kingdom's largest independent producer of official statistics
  and the recognised national statistical institute of the UK, responsible
  for collecting, analysing and disseminating statistics about the UK
  economy, society and population, and for conducting the census in England
  and Wales. It is the executive office of the UK Statistics Authority,
  reporting through the Authority to Parliament and the devolved
  governments rather than to ministers, and its outputs are regulated by the
  Office for Statistics Regulation. The UK is a member of the Conference of
  European Statisticians and of its Bureau, a participation the Atlas records
  on the UK Statistics Authority, not on the ONS.

level: national
country: GB
region: null

status: active
confidence: medium
coverage: medium
verification: primary-source
organisation_role: executive
start_date: null
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - GB-UKSA
  - UN-UNECE
  - NL-CBS
  - DE-DESTATIS
  - BE-STATBEL
  - ES-INE
  - PL-GUS
relationships:
  - type: part-of
    target: GB-UKSA
    source: fact
    evidence: "Confirmed verbatim by reading ons.gov.uk's own 'About us' page (2026-08-22): 'We are independent of ministers and instead report through the UK Statistics Authority to Parliament and the devolved governments of Scotland, Wales and Northern Ireland. We are the executive office of the UK Statistics Authority.'"
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Multilateral Engagement — UK Statistics Authority"
    url: "https://uksa.statisticsauthority.gov.uk/about-the-authority/working-internationally/multilateral-engagement/"
    publisher: "UK Statistics Authority"
    accessed: "2026-12-04"
  - title: "About us — Office for National Statistics"
    url: "https://www.ons.gov.uk/aboutus"
    publisher: "Office for National Statistics (UK)"
    accessed: "2026-08-22"
  - title: "What we do — Office for National Statistics"
    url: "https://www.ons.gov.uk/aboutus/whatwedo"
    publisher: "Office for National Statistics (UK)"
    accessed: "2026-08-22"
  - title: "Working internationally — UK Statistics Authority"
    url: "https://uksa.statisticsauthority.gov.uk/about-the-authority/working-internationally/"
    publisher: "UK Statistics Authority"
    accessed: "2026-08-22"
  - title: "Bureau of the Conference of European Statisticians (CES)"
    url: "https://unece.org/statistics/ces/bureau-conference-european-statisticians-ces"
    publisher: "United Nations Economic Commission for Europe (UNECE)"
  - title: "About the Conference of European Statisticians (CES)"
    url: "https://unece.org/statistics/ces/about-conference-european-statisticians-ces"
    publisher: "United Nations Economic Commission for Europe (UNECE)"
---

# Office for National Statistics

> **Verified 2026-08-22.** ons.gov.uk's own "About us" page was read
> directly and confirmed the claims below verbatim. **Changed 2026-12-04
> (owner's decision):** the `participates-in` [[UN-CES]] edge was removed from
> this entity. The UK Statistics Authority's "Multilateral Engagement" page,
> read that day, says the UK is a member of the CES and its Bureau but names no
> body; no source read names the ONS, so the participation is recorded only on
> [[GB-UKSA]], whose own page lists the CES among the bodies "we work with".

## Description

Confirmed verbatim on ons.gov.uk's "About us" page (2026-08-22): "We are
the UK's largest independent producer of official statistics and its
recognised national statistical institute." The ONS is the UK's recognised **national statistical institute** and its
largest independent producer of official statistics. It runs the census in
England and Wales and publishes over 600 statistical releases a year.

Structurally it is the **executive office of the UK Statistics Authority**,
reporting through the Authority to Parliament and the devolved governments
**rather than to ministers** — an independence arrangement none of the other
six statistical offices in the Atlas is recorded as having.

## The sixth statistical office, and the first that joins through the UN

This is the finding the UK batch exists to produce.

| Country | Office | Attaches upward via |
|---|---|---|
| Netherlands | [[NL-CBS]] | [[EU-ESS]] |
| Germany | [[DE-DESTATIS]] | [[EU-ESS]] |
| Belgium | [[BE-STATBEL]] | [[EU-ESS]] |
| Spain | [[ES-INE]] | [[EU-ESS]] |
| Poland | [[PL-GUS]] | [[EU-ESS]] |
| **United Kingdom** | **this entity** | **[[UN-CES]], through [[GB-UKSA]] (this office is `part-of` it)** |
| France | — | *no statistical office modelled* |

Five member states reach the international statistical system **through**
the European Statistical System. The UK cannot: the ESS comprises Eurostat
and the statistical authorities of the member states, and the UK is not one.

It reaches it **directly instead**, through the Conference of European
Statisticians — a UNECE body whose ~65 members are not limited to the EU,
and on whose **Bureau the UK sits**. Since 2026-12-04 that participation is
recorded on [[GB-UKSA]], the Authority whose executive office this is, because
the Authority's own page is the only source read that states it.

## What is refused

**No `participates-in` [[EU-ESS]] edge.** The UK is not a member of the
European Statistical System and none is asserted. This is the first time the
Atlas has had a national statistical office that *cannot* join the structure
the previous five share, and the absence is the informative part.

**The Office for Statistics Regulation is modelled as [[GB-OSR]]** (added
2026-10-09) — the regulator that sets the code of practice for UK official
statistics, and the Authority's regulatory arm alongside this office.

**Which body holds the CES seat (settled 2026-12-04 by the owner's decision).**
The sources establish that **the UK** is a CES and Bureau member and do not say
whether the seat belongs to the ONS or to the Authority. Until 2026-12-04 the
participation was recorded on both entities; the ONS edge was then removed,
because no source read names the ONS, and the Authority's edge kept, because
its own page lists the CES among the bodies it works with.

## Relationships

- `part-of` [[GB-UKSA]] — the ONS is the Authority's executive office. This
  is the best-founded edge on this entity.
- No `participates-in` [[UN-CES]]: removed 2026-12-04; see [[GB-UKSA]].

## Sources

Listed in frontmatter — two ONS pages, one UK Statistics Authority page and
two UNECE pages. The two ONS pages and the (updated) UKSA page were read
directly; the two UNECE pages remain unread, blocked by a bot-defense
challenge.
