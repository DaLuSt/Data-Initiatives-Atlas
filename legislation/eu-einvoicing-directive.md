---
id: EU-EINVOICING-DIRECTIVE
type: directive
name: Directive 2014/55/EU on electronic invoicing in public procurement
alternative_names:
  - eInvoicing Directive
  - Directive 2014/55/EU
  - E-invoicing Directive
description: >
  European Union directive of 2014 on electronic invoicing in public
  procurement, which mandated the development of a common European standard
  for electronic invoices at the semantic level for use in
  business-to-government invoicing. CEN developed EN 16931 in response,
  through its technical committee CEN/TC 434.

level: regional
country: null
region: EU

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source

start_date: 2014-05-26
end_date: null
last_verified: "2026-12-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-EN-16931
  - EU-CEN
relationships:
  - type: applies-in
    target: EU
    source: fact
    evidence: "Directive 2014/55/EU, read directly 2026-11-22 from the Official Journal text (Publications Office, CELEX 32014L0055): Article 7, 'Member States shall ensure that contracting authorities and contracting entities receive and process electronic invoices which comply with the European standard on electronic invoicing'; Article 11(1), transposition 'at the latest by 27 November 2018'; Article 14, 'This Directive is addressed to the Member States.' ec.europa.eu's Digital Building Blocks page, read directly earlier, states the same obligation. Replaces the earlier encyclopedia citation (roadmap #767)."
    confidence: high
    valid_from: null
    valid_until: null

identifiers:
  celex: "32014L0055"
  eli: "http://data.europa.eu/eli/dir/2014/55/oj"
sources:
  - title: "Commission Implementing Decision (EU) 2026/2692 of 8 December 2026 (reference of EN 16931-1:2026)"
    url: "https://publications.europa.eu/resource/celex/32026D2692"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-28"
  - title: "Directive 2014/55/EU on electronic invoicing in public procurement"
    url: "https://eur-lex.europa.eu/eli/dir/2014/55/oj"
    publisher: "EUR-Lex / Publications Office of the European Union"
  - title: "EN 16931 compliance"
    url: "https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108950/EN+16931+compliance"
    publisher: "European Commission — Digital Building Blocks"
    accessed: "2026-08-28"
  - title: "CEN/TC 434"
    url: "https://en.wikipedia.org/wiki/CEN/TC_434"
    publisher: "Wikipedia"
    accessed: "2026-08-28"
  - title: "Official Journal text (CELEX 32014L0055)"
    url: "https://publications.europa.eu/resource/celex/32014L0055"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-17"
---

# eInvoicing Directive (2014/55/EU)

> **Re-verified 2026-08-28.** Two of three cited sources were read
> directly. Wikipedia's CEN/TC 434 article confirms the committee's 2014
> establishment and its production of EN 16931-1, published 28 June 2017;
> the Commission's Digital Building Blocks page confirms the operative
> obligation on public entities. `eur-lex.europa.eu` returned empty
> content, consistent with every other EUR-Lex attempt made across this
> batch, and was not read. `verification` moves from `search-only` to
> `primary-source`.

## Description

The 2014 directive on **electronic invoicing in public procurement**. Its
distinguishing feature is what it did *not* do: rather than specify a format,
it **mandated the development of a common European standard** at the semantic
level for business-to-government invoicing.

[[EU-CEN]] answered by establishing **CEN/TC 434** in 2014, which produced
[[EU-EN-16931]].

## A directive that commissions a standard

The Atlas holds many directives that require member states to do something.
This one requires a **standards body** to produce something, and then
requires member states to accept invoices conforming to it.

That makes it the hinge of the only complete **EU legislation → European
standard → national specification** chain the Atlas holds:

```
EU-EINVOICING-DIRECTIVE  →  EU-EN-16931  →  DE-XRECHNUNG
      (directive)          (CEN standard)   (German CIUS)
                                 ↑
                              EU-CEN
```

`discovery/research-queue.md` has carried this since the Germany batch as
the **highest-value German item**, for exactly this reason: it gives the
Atlas a standards-body EU→national chain, which nothing else did.

**The standard was revised in 2026.** Implementing Decision (EU) 2026/2692 publishes the reference of EN 16931-1:2026; public
buyers accept either edition from 1 October 2027 to 30 September 2028. See [[EU-EN-16931]].

## Not modelled

- **CEN/TC 434**, the technical committee. It is a committee of [[EU-CEN]]
  rather than a body, the same reasoning that keeps the Czech NCKB out of the
  graph as a section of [[CZ-NUKIB]].
- The directive's **transposition** in any member state.
- **Peppol** and the transport layer, which the directive does not specify.

## Date, read directly 2026-11-17

`start_date` was 2014-01-01, a placeholder for the year. The Directive's Official Journal text (Publications Office, CELEX 32014L0055), read directly, gives the real date: Article 13, it enters into force on the twentieth day following its publication, which was on 6 May 2014 (OJ L 133), so 26 May 2014. Member States had to apply the measures by 27 November 2018 (Article 11(1)).

## Sources

Listed in frontmatter, two of three read directly this pass (Wikipedia's
CEN/TC 434 article, the Commission's Digital Building Blocks page).
`eur-lex.europa.eu` returned empty content and was not read.
