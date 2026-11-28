---
id: NL-CBS
type: organisation
name: Centraal Bureau voor de Statistiek
name_en: "Statistics Netherlands"
alternative_names:
  - CBS
  - Statistics Netherlands
description: >
  The Dutch national statistical office. An independent administrative body
  (zelfstandig bestuursorgaan) since 3 January 2004, with its legal basis in
  the Wet op het Centraal bureau voor de statistiek (2003). Its task is to
  conduct statistical research for practice, policy and science and to
  publish the resulting statistics.

level: national
country: NL
region: null

status: active
confidence: medium
coverage: medium
verification: primary-source
organisation_role: executive

start_date: null
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - NL-EZK
related_entities:
  - NL-WET-CBS
  - NL-CCS
  - EU-EUROSTAT
  - EU-REG-223-2009
  - NL-MONITOR-BREDE-WELVAART-SDG
relationships:
  - type: governed-by
    target: NL-CCS
    source: fact
    evidence: "CLOSES A STALE CROSS-REFERENCE: this entity's own prose (added 2026-09-05) said 'The CCS is still not yet an entity,' but [[NL-CCS]] was created 2026-09-04 — the day before — and this file's own last_verified date (2026-09-13) postdated that creation by over a week without the cross-reference being fixed. Per NL-CCS's own file, read directly (Kamerstuk 34248, nr. 3, the 2015 abolition proposal, and eerstekamer.nl's bill page for the Wet op het CBS, both read directly 2026-08-27/2026-09-04): the Centrale Commissie voor de Statistiek independently approved the CBS's multi-year and annual work programmes, took part in setting its budget and annual accounts, and supervised its operations from the CBS's own 3 January 2004 ZBO start date until the CCS's abolition took effect 1 January 2017 — a governance relationship, not a lesser one."
    confidence: high
    valid_from: 2004-01-03
    valid_until: 2017-01-01
  - type: part-of
    target: EU-ESS
    source: fact
    evidence: "Confirmed by reading kst-28277-3.html directly (2026-08-27), the bill's own explanatory memorandum: it states the CBS 'executes EU statistical obligations and participates in European statistical governance frameworks.' The European Statistical System's composition rule (Eurostat plus each member state's NSI) was not itself re-read this pass; this edge rests on the CBS's role as the Dutch NSI, which the memorandum confirms in its own words."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: NL-WET-CBS
    source: fact
    evidence: "Confirmed by reading eerstekamer.nl's own bill page directly (2026-08-27): the bill 'regelt de verzelfstandiging van het Centraal bureau voor de Statistiek (CBS) tot zelfstandig bestuursorgaan (zbo)' (arranges the CBS's externalisation into an independent administrative body). kst-28277-3.html, also read directly, confirms the CBS becomes independent with its own legal personality, ending its status as part of the Ministry of Economic Affairs, governed by a Director-General (professional/statistical matters) and the independent Centrale Commissie voor de Statistiek (work programme approval and oversight)."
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
  - title: "Wet van 20 november 2003, houdende vaststelling van een wet op het Centraal bureau voor de statistiek (Staatsblad 2003, 516)"
    url: "https://archief.rijksbegroting.nl/algemeen/gerefereerd/8/1/5/stb8156.html"
    publisher: "Rijksbegroting.nl"
  - title: "Kamerstuk 28277, nr. 3"
    url: "https://zoek.officielebekendmakingen.nl/kst-28277-3.html"
    publisher: "Overheid.nl — Officiële bekendmakingen"
    accessed: "2026-08-27"
---

# Centraal Bureau voor de Statistiek (CBS)

> **Corrected 2026-11-28** (roadmap #775): the Wet op het CBS entered into force on **3 January 2004**, not
> 1 January. The commencement decree itself (Stb. 2003, 551, read directly on zoek.officielebekendmakingen.nl):
> "De artikelen van de Wet op het Centraal bureau voor de statistiek treden in werking met ingang van 3 januari 2004."
> The BWB's technical record for the act (BWBR0015926) gives the same date. Dates below that said 1 January 2004
> are changed to 3 January.

> **Verified 2026-08-27.** Two of three cited pages were read directly.
> The third — rijksbegroting.nl's archived Staatsblad text — returned a
> 503 both times it was fetched; a targeted search corroborated its date
> (Staatsblad 2003, 516) without substituting for a direct read. `coverage`
> stays `medium`; `verification` moves from `search-only` to
> `primary-source` on the strength of the two direct reads.
>
> **Closed 2026-09-30**: a stale cross-reference, "the CCS is still not
> yet an entity," is fixed below — [[NL-CCS]] has existed since
> 2026-09-04, and now carries the typed `governed-by` edge this entity
> was missing.

## Description

The CBS is the national statistical office of the Netherlands. Confirmed by
reading kst-28277-3.html (the bill's own explanatory memorandum) directly:
its statutory task is to conduct statistical research for practice, policy
and science, and to publish the resulting statistics — expressed there as
addressing "the dual tension between professional statistical independence
and administrative dependence" that existed before the reform.

Its legal basis is the *Wet op het Centraal bureau voor de statistiek*,
dated **20 November 2003** (Staatsblad 2003, 516 — confirmed by the act's
own title and corroborated by search of official sources; the archived
Staatsblad text itself could not be fetched this pass). Under that act the
CBS became a zelfstandig bestuursorgaan on **3 January 2004**, ending its
status as part of the Ministry of Economic Affairs. Confirmed directly: the
act sets rules on the acquisition, use and provision of data for statistical
information services, expands the supervisory powers of the Centrale
Commissie voor de Statistiek (CCS), and clarifies the relationship between
the responsible minister, the CCS and the CBS — read directly as guaranteeing
the CBS's independent position relative to government and other public
institutions.

Batch 3 added the act itself as [[NL-WET-CBS]], closing the relationship
this entity carried as a gap in Batch 2.

**Which ministry today, closed 2026-09-04.** `discovery/research-queue.md`
had flagged Dutch ministry naming as volatile and asked which ministry
currently holds this oversight relationship. Confirmed by reading
`organisaties.overheid.nl`'s own organisation profile for CBS directly:
its "Relatie met ministerie" field names **Economische Zaken en
Klimaat** — the current name of the ministry the 2003 act ended CBS's
status as part of. No separate Atlas entity is created for the
ministry itself, consistent with how the Atlas treats ministries
without a direct digital-government role.

**Closed 2026-09-05.** [[NL-EZK]] is now an Atlas entity, and `organisations`
above points to it. The responsible ministry was Economic Affairs at the
time of the 2003 act (per kst-28277-3.html); today's Economische Zaken en
Klimaat is that same ministry's current, renamed form (confirmed on
[[NL-EZK]]'s own page).

**Closed 2026-09-30.** The CCS — the Centrale Commissie voor de
Statistiek, CBS's own statutory supervisor from 2004 until its 2017
abolition — is now [[NL-CCS]], created 2026-09-04, but this entity's own
prose had not been updated to reflect it. This entity now carries the
typed `governed-by` [[NL-CCS]] edge that relationship implies, sourced
from NL-CCS's own file (in turn sourced from Kamerstuk 34248, nr. 3 and
eerstekamer.nl's bill page, both read directly).

## Relationships

- Governed by [[NL-WET-CBS]], under which it became a ZBO on
  3 January 2004, the date set by the commencement decree (Stb. 2003, 551).
  eerstekamer.nl and the bill's explanatory memorandum, read earlier, had
  given 1 January 2004.
- Governed by [[NL-CCS]] from 3 January 2004 until its abolition on
  1 January 2017 — the independent supervisory body the Wet op het CBS
  created alongside the Director-General of Statistics, which approved
  CBS's work programme and budget and supervised its operations.
- Participates in the European Statistical System with [[EU-EUROSTAT]].
  The explanatory memorandum, read directly this pass, confirms the CBS
  "executes EU statistical obligations and participates in European
  statistical governance frameworks" in its own words — a stronger basis
  than the composition-rule inference this edge previously rested on.
  **Stale as of 2026-09-13, now fixed**: Regulation (EC) No 223/2009, the
  ESS's legal basis, is an Atlas entity, [[EU-REG-223-2009]], which
  already carries the `governed-by` edge to [[EU-ESS]] itself, closing
  the chain from CBS through the ESS to its statutory basis.
- The relationship to [[NL-BASISREGISTRATIES]] is still not established.

## Sources

Listed in frontmatter, two of three read directly this pass. The archived
Staatsblad page (rijksbegroting.nl) returned HTTP 503 on both attempts —
genuinely unreachable this pass, not silently dropped.
