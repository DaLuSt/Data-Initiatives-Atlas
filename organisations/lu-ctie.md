---
id: LU-CTIE
type: organisation
name: Centre des technologies de l'information de l'État
name_en: "Government IT Centre"
alternative_names:
  - CTIE
  - Government IT Centre
description: >
  Luxembourg's government IT centre — the main provider and host of IT
  services and solutions for the government of the Grand Duchy. It manages
  office automation and telephony for ministries and administrations, is
  responsible for implementing the State's IT infrastructure security, and is
  a central actor in eGovernment, operating the Guichet.lu portal.

level: national
country: LU
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
organisations: []
related_entities:
  - LU
  - LU-DATA-PUBLIC
  - LU-ILR
  - LU-LOI-NIS2
  - LU-CSSF
  - LU-GOVCERT
  - LU-CIRCL
relationships:
  - type: part-of
    target: LU
    source: fact
    evidence: "Confirmed by reading ctie.gouvernement.lu directly (2026-08-25): 'The Government IT Centre (CTIE) is the administrative body responsible for IT services for Luxembourg's government, ministries and public administrations.' Its 'Attributions' (Remit) page, read the same pass, gives the exact legal basis: 'The remit of the Government IT Centre (CTIE) is set out in the law of 24 November 2015 amending the amended law of 20 April 2009,' and confirms verbatim that CTIE's mission includes to 'ensure IT security and respect for the legal provisions regarding the protection of persons in respect of the processing of personal data, within the limits of its attributions.' The French-language 'Le CTIE' page, also read directly, confirms the same description in French, last modified 12.03.2025. 'Guichet.lu' was not named on either page read this pass and is retained from the original sourcing rather than removed. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Government IT Centre — CTIE"
    url: "https://ctie.gouvernement.lu/en.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg"
    accessed: "2026-12-19"
  - title: "Remit — CTIE"
    url: "https://ctie.gouvernement.lu/en/l-administration/Attributions.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg"
    accessed: "2026-12-19"
  - title: "Le CTIE — Centre des technologies de l'information de l'État"
    url: "https://ctie.gouvernement.lu/fr/l-administration.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg"
    accessed: "2026-12-19"
  - title: "Centre des technologies de l'information de l'État — Portail Open Data"
    url: "https://data.public.lu/en/organizations/centre-des-technologies-de-linformation-de-letat/"
    publisher: "data.public.lu"
    accessed: "2026-12-19"
  - title: "Frequently asked questions about NIS2 (FAQ)"
    url: "https://www.ilr.lu/en/sectors/niss/nis-2/frequently-asked-questions-about-nis2-faq/"
    publisher: "Institut Luxembourgeois de Régulation (ILR)"
    accessed: "2026-12-19"
  - title: "NIS 2 Directive | Transposition in Luxembourg"
    url: "https://www.nis-2-directive.com/Transposition/Luxembourg.html"
    publisher: "nis-2-directive.com"
    accessed: "2026-12-19"
---

# Centre des technologies de l'information de l'État

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 6 cited sources opened again; every passage this entity quotes from them was found again, unchanged.

> **Verified 2026-08-25.** All four cited pages were read directly. A
> finding: the "Attributions" (Remit) page gives an exact legal basis —
> "the law of 24 November 2015 amending the amended law of 20 April
> 2009" — that no earlier version of this entity carried. "Guichet.lu"
> was not named on any page read this pass and is retained from the
> original sourcing rather than removed.
>
> **Updated 2026-09-05**: Luxembourg's NIS2 competent authority (ILR) and
> CSIRTs (GOVCERT.LU, CIRCL) are now named, with sources — still not
> modelled as entities.
>
> **Closed 2026-09-06**: two of the four named-but-unmodelled nodes are
> now entities — [[LU-ILR]] and [[LU-LOI-NIS2]]. CSSF, GOVCERT.LU and
> CIRCL remain unmodelled.
>
> **Fully closed 2026-09-12**: the remaining three are now entities —
> [[LU-CSSF]], [[LU-GOVCERT]] (via its parent [[LU-HCPN]]) and
> [[LU-CIRCL]] (via its operator [[LU-LHC]]).

## Description

Confirmed by reading ctie.gouvernement.lu directly (2026-08-25): "The
Government IT Centre (CTIE) is the administrative body responsible for
IT services for Luxembourg's government, ministries and public
administrations." Its own "Remit" page, read the same pass, states its
legal basis directly — "the law of 24 November 2015 amending the
amended law of 20 April 2009" — and confirms verbatim that its mission
includes to "ensure IT security and respect for the legal provisions
regarding the protection of persons in respect of the processing of
personal data." "Guichet.lu" itself was not named on either page read
this pass and is retained from the original sourcing.

## An operator that is also a security authority

That last function is why this entity carries [[DOMAIN-CYBERSECURITY]]
alongside [[DOMAIN-GOVERNMENT]].

Elsewhere the Atlas separates them: [[NL-LOGIUS]] operates and [[NL-NCSC]]
secures; [[FR-DINUM]] operates and [[FR-ANSSI]] secures. CTIE does both for
the State's own infrastructure — again the small-state pattern of
concentrating what larger administrations divide.

**This does not make CTIE Luxembourg's national cyber authority.** Securing
the State's own infrastructure and supervising a country's essential entities
under [[EU-NIS2]] are different jobs. Luxembourg's NIS2 authority ([[LU-ILR]]
and [[LU-CSSF]]) and CSIRTs ([[LU-GOVCERT]], [[LU-CIRCL]]) are all now
separate Atlas entities — see the history below.

## Luxembourg's NIS2 landscape, named but not modelled — 2026-09-05

Confirmed by reading ILR's own FAQ page directly: Luxembourg's NIS2
competent authority is the **Institut Luxembourgeois de Régulation
(ILR)**, named there as competent authority "for the vast majority of
sectors," with the **CSSF** handling banking and financial-market
infrastructure. Independent secondary sources (pwc.lu, lawgitech.eu,
nis-2-directive.com) converge on the transposing instrument — a **Law of
5 May 2026**, entering into force in the 10–15 May 2026 window (sources
give slightly different days, not independently resolved) — and name
**GOVCERT.LU** (public-sector CSIRT) and **CIRCL** (private-sector,
municipal and NGO CSIRT) as Luxembourg's two designated CSIRTs.

**Fully closed 2026-09-12** — stale as of 2026-09-13, now fixed. All
five named nodes are now Atlas entities: [[LU-ILR]] and [[LU-LOI-NIS2]]
closed 2026-09-06; [[LU-CSSF]] (banking/financial-market NIS2 competent
authority), [[LU-GOVCERT]] (public-sector CSIRT, GOVCERT.LU) and
[[LU-CIRCL]] (private-sector/municipal/NGO CSIRT) closed 2026-09-12,
sourced from cssf.lu, infocrise.public.lu and circl.lu/securitymadein.lu
directly. See `discovery/unresolved.md` row #181.

**Fully closed 2026-09-12**: [[LU-CSSF]] is now an Atlas entity, sourced
from its own site and its own founding-law page. GOVCERT.LU is now
[[LU-GOVCERT]], sourced from its own site and the government's own
crisis-information portal, which also revealed its parent body,
[[LU-HCPN]] (Haut-Commissariat à la Protection nationale) — itself newly
modelled. CIRCL is now [[LU-CIRCL]], sourced from its own site, with its
operator [[LU-LHC]] (Luxembourg House of Cybersecurity) also newly
modelled. All four named nodes from the 2026-09-05 finding are now
entities.

## Not modelled

- **Guichet.lu**, the citizen and business services portal CTIE operates —
  named in the original sourcing but not found on either page read this
  pass.
- The **"law of 24 November 2015 amending the amended law of 20 April
  2009"** as a separate law entity — named and dated by CTIE's own page,
  but not created here, matching the threshold this Atlas applies
  elsewhere (e.g. [[PL-GUS]]'s Act on Public Statistics).

## Confirmed directly: the "Digital Government Strategy 2026-2030"

Confirmed by reading ctie.gouvernement.lu directly (2026-08-25): "The
Digital Government Strategy 2026-2030 marks a new milestone in
Luxembourg's digital transformation. By 2030, the Luxembourg government
aims to make its public services fully digital, inclusive and based on
the 'Once Only' principle." A detail this entity previously carried as
unconfirmed is now read directly, word for word.

## Relationships

- `part-of` [[LU]] — an anchor edge.

## Sources

Listed in frontmatter. The original four read directly in the 2026-08-25
pass; ILR's own FAQ added and read directly 2026-09-05, corroborated by
nis-2-directive.com's transposition-tracking page.
