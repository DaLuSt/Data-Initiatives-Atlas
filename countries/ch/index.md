# Switzerland — Index

Curated navigation hub for all Switzerland-scoped (`country: CH`) entities
in the Atlas. This is a human-maintained page, not a generated one — add a
wikilink here whenever a new CH-scoped entity is judged important enough to
belong on the country's front page (`CONTRIBUTING.md`).

Anchor entity: [[CH]]

> **Re-verified 2026-08-22.** Every Swiss entity below now carries
> `verification: primary-source`, and [[CH]] itself does too. **A Fedlex
> citation now exists** for both [[CH-REVDSG]] and [[CH-EMBAG]] — found
> via outbound links on official government pages — though Fedlex renders
> client-side in JavaScript, so neither could be read past retrieval. A
> genuinely new connection was found and sourced this pass:
> [[CH-OPENDATA-SWISS]] `governed-by` [[CH-EMBAG]], via the OGD office's
> own statement that it operates the portal pursuant to the Act.
>
> **Updated 2026-09-06**: this page's own "Not modelled" list was stale —
> [[EU-CH-ADEQUACY]] was added 2026-08-28 but never linked here. Fixed
> below; see "The EU adequacy decision."
>
> **Updated 2026-10-01**: the Swiss e-ID is now an entity —
> [[CH-BGEID]], the Act, and [[CH-E-ID]], the infrastructure — and this
> page's "Not modelled" list was stale in a second place:
> [[CH-ISG]] has existed for some time but was still listed as unmodelled.
> Both fixed below.

## Organisations

- [[CH-DVS]] — Digitale Verwaltung Schweiz _(the Atlas's first body
  constituted jointly across **three** levels of government — and the
  clearest illustration of the missing `level: local`)_
- [[CH-EDOEB]] — federal data protection **and** information commissioner
  _(both mandates, like [[DE-BFDI]] and [[GB-ICO]])_
- [[CH-BACS]] — Bundesamt für Cybersicherheit _(a **24-hour** incident
  reporting duty since 1 April 2025, reached **without** NIS2)_
- [[CH-BFS]] — Bundesamt für Statistik _(also **operates the national open
  data portal** — unique in the Atlas)_
- [[CH-SWISSTOPO]] — federal office of topography

## Legislation

- [[CH-BSTATG]] — Bundesstatistikgesetz (SR 431.01; Federal Statistics Act; in force 1 August 1993) _(added 2026-12-14)_
- [[CH-BGOE]] — Öffentlichkeitsgesetz (SR 152.3) _(freedom of information in the federal administration; in force 1 July 2006; the FDPIC mediates; added 2026-12-14)_
- [[CH-REVDSG]] — revised Federal Act on Data Protection, in force
  1 September 2023 _(`aligned-with` [[EU-GDPR]] — **not**
  `implements-requirement-from`)_
- [[CH-EMBAG]] — the «Digitalisierungsgesetz» _(the Atlas's **first
  statutory open-source mandate**: "Public Money – Public Code")_
- [[CH-ISG]] — the Informationssicherheitsgesetz _(the statutory basis
  of [[CH-BACS]]'s reporting duty)_
- [[CH-BGEID]] — the e-ID Act, adopted by Parliament 20 December 2024 and
  by voters on 28 September 2025 _(50.39% yes)_; **not yet in force**, and
  its `amends` edges reach [[CH-ISG]] and [[CH-EMBAG]]

## Platforms

- [[CH-OPENDATA-SWISS]] — the federal open data portal
- [[CH-AGOV]] — passwordless government login spanning federal,
  cantonal and municipal authorities, added 2026-09-13, `maintained-by`
  [[CH-DVS]]
- [[CH-E-ID]] — the planned state e-ID and the swiyu trust infrastructure,
  `status: planned`; its introduction was **postponed** on 30 June 2026

---

## EU instruments that apply in Switzerland

**One** — [[EU-CH-ADEQUACY]], added 2026-08-28, carries `applies-in` →
[[CH]]. Unlike [[NO]] there is no mechanism by which ordinary EU
legislation could reach Switzerland; this is the one exception, and it is
an exception of judgement rather than incorporation — the Commission
assessing Swiss law, not Swiss law receiving EU law. See "The EU adequacy
decision" below.

Switzerland is neither an EU member state nor a party to the EEA Agreement.
Its relationship with the Union runs through **bilateral agreements**. There
is no Joint Committee incorporation route and no body of assimilated Union
law as in [[GB]].

The Atlas now holds all four possible positions:

| Position | Country | How EU law reaches it |
|---|---|---|
| Member state | [[NL]], [[DE]], [[BE]], [[FR]], [[ES]], [[PL]], [[IE]] | Directly applicable, or transposed |
| Former member state | [[GB]] | Assimilated law, adequacy, extraterritorial scope |
| EEA EFTA state | [[NO]] | Incorporation by Joint Committee decision, then national implementation |
| **Neither** | **Switzerland** | **Autonomous law, plus adequacy and bilateral agreements** |

## Autonomous is not independent

[[CH-REVDSG]] replaced a 1992 act that no longer met the Union's level of
data protection. The revision was driven by the need to keep Switzerland's
**adequacy** under [[EU-GDPR]] Article 45 and to avoid competitive
disadvantage for Swiss companies exchanging data with EU ones.

So Switzerland legislates for itself, aiming at a standard it is measured
against. The pressure is commercial and diplomatic; it is not legal. That is
why the relationship type is **`aligned-with`** — a fourth answer, alongside
`implements-requirement-from`, `derived-from`, and direct applicability.

[[EU-GDPR]] still reaches Swiss businesses through **Article 3
extraterritorial scope**, but that is the Regulation applying to a
*controller*, not applying *in a country*, and the Atlas has no type that
says so.

## The EU adequacy decision

[[EU-CH-ADEQUACY]] — Commission Decision 2000/518/EC, in force
continuously since **26 July 2000**, longer than any other Atlas country's
adequacy finding. Unlike [[EU-UK-ADEQUACY]] it carries no sunset clause and
was never replaced: it survives under **Article 45(9) GDPR**, which keeps
pre-GDPR adequacy decisions in force until amended, replaced or repealed.
The only change since 2000 is a **review**, not a new decision — the
Commission's 15 January 2024 report reconfirming adequacy, assessed against
[[CH-REVDSG]] rather than the 1992 act in force when the original decision
was made. Filed as an **EU** entity, for the same reason as
[[EU-UK-ADEQUACY]]: it is a Commission act, not Swiss law.

## Not modelled

- The **bilateral agreements** and the framework agreement negotiations.
- The **twenty-six cantons** — each with its own data protection authority
  and its own administration. [[CH-EDOEB]] covers federal bodies and private
  persons only, so a single `country: CH` supervisory authority understates
  the picture by twenty-six. Swiss federalism devolves further than German.
- The **Geoinformationsgesetz**, [[CH-SWISSTOPO]]'s statutory basis.
  (The **Informationssicherheitsgesetz** used to be listed here as well; it
  is [[CH-ISG]], modelled, and was a stale entry.)
- The **first, rejected Swiss e-ID law** and the e-ID **ordinance**; see
  [[CH-BGEID]].
- **SNV**, the Swiss national standards body.
