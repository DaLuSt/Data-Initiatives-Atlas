---
id: NL-WET-CBS
type: act
name: Wet op het Centraal bureau voor de statistiek
alternative_names:
  - Wet op het CBS
  - CBS-wet
description: >
  Dutch act of 20 November 2003 establishing the legal basis of the Centraal
  Bureau voor de Statistiek. It made the CBS an independent administrative
  body from 3 January 2004, set rules on the acquisition, use and provision
  of data for statistical purposes, and guarantees the CBS's independent
  position.

level: national
country: NL
region: null

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source

start_date: 2004-01-03
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - NL-CBS
related_entities:
  - NL-CCS
relationships:
  - type: applies-to
    target: NL-CBS
    source: fact
    evidence: "Confirmed by reading eerstekamer.nl's own bill page directly (2026-08-27): the bill 'regelt de verzelfstandiging van het Centraal bureau voor de Statistiek (CBS) tot zelfstandig bestuursorgaan (zbo)'. kst-28277-3.html, the bill's own explanatory memorandum, also read directly, confirms the CBS becomes an independent legal entity, ending its status as part of the Ministry of Economic Affairs, governed by a Director-General for professional/statistical matters and the independent Centrale Commissie voor de Statistiek for the work programme. The archived Staatsblad text (rijksbegroting.nl) returned HTTP 503 on both fetch attempts this pass — genuinely unreachable, not silently dropped; its date (Staatsblad 2003, 516) was corroborated by a targeted search of official sources rather than a direct read."
    confidence: high
    valid_from: 2004-01-03
    valid_until: null

sources:
  - title: "Besluit van 10 december 2003 houdende vaststelling van het tijdstip van inwerkingtreding van de Wet op het Centraal bureau voor de statistiek (Stb. 2003, 551)"
    url: "https://zoek.officielebekendmakingen.nl/stb-2003-551.html"
    publisher: "Staatsblad van het Koninkrijk der Nederlanden (officielebekendmakingen.nl)"
    accessed: "2026-11-28"
    note: "Read directly: 'Enig artikel De artikelen van de Wet op het Centraal bureau voor de statistiek treden in werking met ingang van 3 januari 2004.'"
  - title: "Wet op het Centraal bureau voor de statistiek (28.277)"
    url: "https://www.eerstekamer.nl/wetsvoorstel/28277_wet_op_het_centraal_bureau"
    publisher: "Eerste Kamer der Staten-Generaal"
    accessed: "2026-08-27"
  - title: "Wet van 20 november 2003, houdende vaststelling van een wet op het Centraal bureau voor de statistiek (Staatsblad 2003, 516) — confirmed genuinely unreachable (HTTP 503)"
    url: "https://archief.rijksbegroting.nl/algemeen/gerefereerd/8/1/5/stb8156.html"
    publisher: "Rijksbegroting.nl"
  - title: "Kamerstuk 28277, nr. 3"
    url: "https://zoek.officielebekendmakingen.nl/kst-28277-3.html"
    publisher: "Overheid.nl — Officiële bekendmakingen"
    accessed: "2026-08-27"
  - title: "Wet op het Centraal bureau voor de statistiek — BWBR0015926"
    url: "https://wetten.overheid.nl/BWBR0015926/"
    publisher: "Overheid.nl (wetten.overheid.nl)"
    accessed: "2026-09-05"
---

# Wet op het Centraal bureau voor de statistiek

> **Corrected 2026-11-28** (roadmap #775): the Wet op het CBS entered into force on **3 January 2004**, not
> 1 January. The commencement decree itself (Stb. 2003, 551, read directly on zoek.officielebekendmakingen.nl):
> "De artikelen van de Wet op het Centraal bureau voor de statistiek treden in werking met ingang van 3 januari 2004."
> The BWB's technical record for the act (BWBR0015926) gives the same date. Dates below that said 1 January 2004
> are changed to 3 January.

> **Verified 2026-08-27.** Two of three cited pages were read directly; the
> archived Staatsblad text returned HTTP 503 on both attempts this pass —
> genuinely unreachable, not silently dropped. `verification` moves from
> `search-only` to `primary-source` on the strength of the two direct reads.

## Description

Dated 20 November 2003 by its own title (Staatsblad 2003, 516 — confirmed
by search of official sources; the archived text itself could not be
fetched this pass), this act lays down the legal basis of [[NL-CBS]].
Confirmed by reading eerstekamer.nl and the bill's own explanatory
memorandum (kst-28277-3.html) directly: it effected the CBS's
externalisation into a zelfstandig bestuursorgaan, which it became on
3 January 2004 (the commencement decree's date; these two sources had given
1 January), ending the CBS's status as part of the Ministry of Economic
Affairs and replacing it with governance split between a Director-General
(professional/statistical independence) and the Centrale Commissie voor de
Statistiek (work-programme approval and oversight).

The memorandum, read directly, also confirms the act establishes rules on
the acquisition, use and provision of data for statistical information
services; improves the CBS's business operations through an accrual
accounting system; expands the CCS's supervisory powers; and — per its own
stated aim — reduces administrative burden on businesses by giving the CBS
access to government registrations in place of separate surveys, subject to
strict confidentiality protections. It is described there as guaranteeing
the CBS's independent position relative to government and other public
institutions, and as charging the CBS with executing EU statistical
obligations and participating in European statistical governance.

`start_date` records 3 January 2004, when the CBS became a ZBO under the
act, rather than the act's own date of enactment (20 November 2003) or
commencement — the act's commencement clause allows different provisions to
take effect on different royal-decree-set dates, per eerstekamer.nl, so the
two dates are not necessarily the same.

## Relationships

- Applies to [[NL-CBS]], establishing its legal form and independence —
  confirmed this pass by reading both the bill's dossier page and its
  explanatory memorandum directly.
- The CCS, whose supervisory powers this act expands, is now
  [[NL-CCS]] (added 2026-09-04, `status: superseded` — abolished 1
  January 2017), carrying the `governed-by` edge back to this act.

## A refused link, checked and closed — 2026-09-05

`discovery/unresolved.md` asked whether this act aligns with the UN's
**Fundamental Principles of Official Statistics** ([[UN-FPOS]]). Reading
the act's own consolidated text on `wetten.overheid.nl` directly (identifier
BWBR0015926) — both the considerans and the articles — finds **no mention
of the United Nations, the Fundamental Principles, or any international
statistical principles by name**. The act references European statistical
frameworks (EU regulations, Eurostat) extensively but nothing UN-level. No
`related-to`/`aligned-with` edge to [[UN-FPOS]] is asserted: this is a
checked-and-negative finding, not an unresearched gap — the same
distinction the Atlas draws elsewhere between "refused for want of a
source" and "genuinely not there."

## Sources

Listed in frontmatter, two of three read directly this pass. The archived
Staatsblad page (rijksbegroting.nl) is confirmed genuinely unreachable
(HTTP 503 on both attempts). A fourth source, the act's own consolidated
text on `wetten.overheid.nl`, was read directly in a later pass
(2026-09-05) specifically to check the UN-FPOS question above.
