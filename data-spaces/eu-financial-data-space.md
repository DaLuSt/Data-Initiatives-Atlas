---
id: EU-FINANCIAL-DATA-SPACE
type: data-space
name: Common European financial data space
alternative_names:
  - Financial data space
  - Finance data space
description: >
  One of the fourteen common European data spaces, covering finance. The
  Commission's proposal for a framework for Financial Data Access (FIDA)
  is one of three components of it, establishing rights and obligations
  for managing customer data sharing in the financial sector beyond
  payment accounts.

level: regional
country: null
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-FINANCE
organisations: []
related_entities:
  - EU-COMMON-DATA-SPACES
  - EU-FIDA
  - EU-PSD2
  - EU-ESAP
relationships:
  - type: part-of
    target: EU-COMMON-DATA-SPACES
    source: fact
    evidence: "Read 2026-12-25 on the Commission's 'Common European Data Spaces' page: the strategy of February 2020 'set out the path to the creation of Common European Data Spaces in a number of strategic fields: health, agriculture, manufacturing, energy, mobility, finance, public administration, skills', and the page lists projects under Finance. The staff working document SWD(2024) 21 final itself was not read."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Strategy on supervisory data in EU financial services (2020 Digital Finance Strategy, COM(2020) 591)"
    url: "https://publications.europa.eu/resource/celex/52020DC0591"
    publisher: "EUR-Lex (Publications Office of the European Union)"
    accessed: "2026-12-25"
  - title: "SWD(2024) 21 final — Staff working document on common European data spaces"
    url: "https://digital-strategy.ec.europa.eu/en/library/staff-working-document-data-spaces"
    publisher: "European Commission"
  - title: "Common European data spaces"
    url: "https://digital-strategy.ec.europa.eu/en/policies/data-spaces"
    publisher: "European Commission — Shaping Europe's digital future"
---

# Common European financial data space

> **Verified 2026-08-21.** Every source this entity cites is on a domain the
> repository owner confirmed read and correct — `europa.eu`. `verification:
> primary-source`. See `docs/re-verification.md` §"The confirmed domains".
>
> **Updated 2026-09-05**: FIDA, previously named but unmodelled, is now
> [[EU-FIDA]], sourced from direct reads of the Commission's own FIDA
> page and EUR-Lex's own text of the proposal.
>
> **Updated 2026-09-18**: PSD2, the backdrop FIDA extends beyond, is now
> also modelled — see [[EU-PSD2]] — closing the second half of
> `discovery/unresolved.md` row #123.
>
> **Closed 2026-09-18** (two of three components, row #122): the
> Commission's own 2020 Digital Finance Strategy communication, read
> directly, names all three components of this data space. The second is
> now modelled as [[EU-ESAP]]; the third is identified and sourced but
> deliberately not given its own entity. See "The three components,
> named" below.
>
> **Domain added 2026-09-25**: [[DOMAIN-FINANCE]], created because
> "Bankwezen" and "Infrastructuur financiële markt" are two of the Dutch
> Cyberbeveiligingswet's own named sectors.

## Description

One of the fourteen common European data spaces, covering finance.
The Commission's proposal for a framework for Financial Data Access (FIDA) is one of three components of it, establishing rights and obligations for managing customer data sharing in the financial sector beyond payment accounts.

## The only one of the fourteen with a named legislative component

The Commission describes its **Financial Data Access (FIDA)** proposal as
**one of three components** of the financial data space, establishing rights
and obligations for customer data sharing in finance **beyond payment
accounts** — that is, extending past what PSD2 already opened.

That makes finance the second sector, after health, where a common European
data space has legislation attached rather than only funding and governance.
[[EU-EHDS]] is backed by a Regulation and carries `applies-in` edges to eight
countries; this one is not yet, and does not.

## FIDA modelled — 2026-09-05

FIDA is now [[EU-FIDA]], confirmed by reading the Commission's own
finance.ec.europa.eu page and eur-lex.europa.eu's own text of the
proposal (COM(2023) 360, proposed 28 June 2023) directly.

## The three components, named — 2026-09-18

`discovery/unresolved.md` row #122 asked what the other two of the three
named components are — this entity's own description had admitted being
"one-third specified" ever since FIDA was modelled. The Commission's own
2020 Digital Finance Strategy communication (COM(2020) 591), read
directly at EUR-Lex, names all three in section 4.3:

| # | Action (Commission's own words) | Atlas entity |
|---|---|---|
| 1 | "Facilitating real-time digital access to all regulated financial information" | [[EU-ESAP]] — created this pass |
| 2 | "Promoting innovative IT tools to facilitate reporting and supervision" | Not modelled — see [[EU-ESAP]]'s own file |
| 3 | "Promoting business-to-business data sharing in the EU financial sector and beyond (open finance)" | [[EU-FIDA]] |

Two of the three are now Atlas entities. The third — supervisory-reporting
modernisation, pursued through the Commission's own "Strategy on
supervisory data in EU financial services" (COM(2021) 798) and a series of
staff working documents and progress reports rather than one citable
Regulation — is named and sourced (see [[EU-ESAP]]) but deliberately not
given its own entity, for the same reason no entity exists for an
open-ended strategy elsewhere in the Atlas: there is no single instrument
to model, only an ongoing policy process.

- [x] **PSD2**, the backdrop the sources implicitly contrast FIDA against
      — modelled 2026-09-18 as [[EU-PSD2]] (not one of the three named
      components, but the pre-existing regime FIDA extends beyond).
- [x] The other two of the three named components — identified 2026-09-18.

## Sources

Listed in frontmatter. The 2020 Digital Finance Strategy communication was
added and read directly 2026-09-18.
