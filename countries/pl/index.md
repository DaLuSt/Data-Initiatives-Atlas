# Poland — Index

Curated navigation hub for all Poland-scoped (`country: PL`) entities in the
Atlas. This is a human-maintained page, not a generated one — add a wikilink
here whenever a new PL-scoped entity is judged important enough to belong on
the country's front page (`CONTRIBUTING.md`).

Anchor entity: [[PL]]

> **Re-verified 2026-08-26, completed 2026-08-27.** All eighteen
> `search-only` entities are now `verification: primary-source`.
> [[PL-DANE-GOV-PL]] was the last: its own portal remains a JavaScript
> application with no static content to fetch, but a second gov.pl page
> — the Ministry of Digitisation's own page about the portal, not
> previously cited — closed the "operator not identified" gap.
> `isap.sejm.gov.pl` and `sejm.gov.pl` are both genuinely CAPTCHA-blocked
> domain-wide, confirmed on many separate attempts across both passes —
> not a one-off failure. [[PL-PESEL]] and [[PL-EWIDENCJA-LUDNOSCI]],
> added 2026-08-22, were already `verification: primary-source` before
> either pass.

## Organisations

- [[PL-MC]] — Ministerstwo Cyfryzacji _(sets direction; confirmed as
  [[PL-MOBYWATEL]]'s legal operator this pass, and as [[PL-NASK]]'s
  supervising ministry too)_
  - [[PL-COI]] — Centralny Ośrodek Informatyki _(runs the systems; a
    draft law would convert it into an Agencja Informatyzacji; founded
    2010 by the then Ministry of Internal Affairs and Administration —
    `start_date` corrected to `null`, the source gives only the bare year)_
  - [[PL-NASK]] — CSIRT NASK operator and .pl registry _(`governed-by`
    [[PL-MC]], confirmed this pass — previously unestablished)_
- [[PL-UODO]] — data protection authority _(since 25 May 2018; its own
  annual report calls it GIODO's legal successor, stronger language than
  this entity previously carried)_
- [[PL-GUS]] — national statistical office _(`part-of` [[EU-ESS]])_
- [[PL-PKN]] — standards body _(CEN/CENELEC member since 1 January 2004,
  now dated precisely)_
- Intelligence and security services — see below.
- [[PL-CEZ]] — Centrum e-Zdrowia

## Legislation

- [[PL-ODO]] — Ustawa o ochronie danych osobowych, 2018 _(implements
  [[EU-GDPR]]; official Dz.U. 2018 poz. 1000 citation confirmed
  2026-08-30 via `eli.gov.pl` — ISAP itself remains CAPTCHA-blocked)_
- [[PL-KSC]] — Ustawa o krajowym systemie cyberbezpieczeństwa _(NIS2
  amendment in force 3 Apr 2026; **corrected 2026-08-26**: Poland
  received a Commission letter of formal notice, not a CJEU referral as
  previously stated)_
- [[PL-OTWARTE-DANE]] — Ustawa o otwartych danych, 2021 _(transposes
  [[EU-OPEN-DATA-DIRECTIVE]]; repeals the 2016 act)_
- [[PL-EWIDENCJA-LUDNOSCI]] — Ustawa o ewidencji ludności, 2010 _(legal
  basis for [[PL-PESEL]] since 1 March 2015; ⚠ ISAP unreadable, so only
  the consolidated-text Dz.U. citation is asserted)_
- [[PL-USTAWA-DIP-2001]] — Ustawa o dostępie do informacji publicznej, 2001 _(access to public information; in
  force 1 January 2002; added 2026-12-14)_
- [[PL-USTAWA-STATYSTYCE-1995]] — Ustawa o statystyce publicznej, 1995
  _(legal basis for [[PL-GUS]]; added 2026-09-04)_
- [[PL-USTAWA-SIOZ-2011]] — Ustawa o systemie informacji w ochronie zdrowia, 2011
  _(legal basis for the platform behind [[PL-E-ZDROWIE-P1]]; added 2026-12-04)_
- [[PL-PRAWO-ENERGETYCZNE-2021]] — Act of 20 May 2021 amending the Energy Law (central energy market information system) _(in force 3 July 2021; added 2026-12-21)_
- [[PL-USTAWA-ZARZADZANIE-DANYMI]] — Act of 27 March 2026 on Data Management (Poland)

## Platforms

- [[PL-MOBYWATEL]] — citizen application and mDowód _(⚠ cannot itself
  serve as an EUDI Wallet; a separate parallel app is planned for end
  2026, per the Ministry's own statement (2026-09-04); `maintained-by`
  [[PL-MC]], confirmed via the Act's own Article 19)_
- [[PL-PSIE]] — Publiczny System Identyfikacji Elektronicznej, added
  2026-09-13 _(the actual eIDAS-notified scheme — profil zaufany plus
  profil osobisty — `implements-requirement-from` [[EU-EIDAS]] since
  19 April 2023; **distinct from** [[PL-MOBYWATEL]], which is not itself
  notified)_
- [[PL-DANE-GOV-PL]] — national open data portal _(`maintained-by`
  [[PL-MC]], confirmed 2026-08-27)_
- [[PL-PESEL]] — population register and identification number
  _(`maintained-by` [[PL-COI]] since 1 March 2015)_
- [[PL-E-ZDROWIE-P1]] — e-zdrowie (P1)

## Frameworks and standards

- [[PL-KRI]] — Krajowe Ramy Interoperacyjności, the national
  interoperability framework _(`maintained-by` [[PL-MC]]; no sourced
  EU-EIF descent, the sixth national NIF to reach that result; added
  2026-09-04)_
- [[PL-DCAT-AP-PL]] — Polish DCAT application profile _(`based-on`
  [[EU-DCAT-AP]]; added 2026-09-04)_

---

## EU instruments that apply in Poland

**No Polish copy of any EU instrument exists**, and none should be created
(README §"Country-Neutral Architecture"). Each instrument below is a single
Atlas entity now carrying `applies-in` → [[PL]] alongside the other five
countries:

[[EU-GDPR]] · [[EU-NIS2]] · [[EU-CER]] · [[EU-DATA-ACT]] · [[EU-DGA]] ·
[[EU-OPEN-DATA-DIRECTIVE]] · [[EU-AI-ACT]] · [[EU-CYBERSECURITY-ACT]] ·
[[EU-EIDAS2]] · [[EU-SDG]] · [[EU-INTEROPERABLE-EUROPE-ACT]] ·
[[EU-ITS-DIRECTIVE]] · [[EU-INSPIRE]] · [[EU-EHDS]] · [[EU-EIF]] ·
[[EU-DIGITAL-DECADE]] · [[EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE]]

...and one **UN** instrument: [[UN-AARHUS]].

### The six-country picture

| Instrument | Poland | Spain | France | Belgium | Germany | Netherlands |
|---|---|---|---|---|---|---|
| [[EU-GDPR]] | [[PL-ODO]] | [[ES-LOPDGDD]] | [[FR-LIL]] | [[BE-GDPR-WET]] | [[DE-BDSG]] | [[NL-UAVG]] |
| [[EU-NIS2]] | [[PL-KSC]] ⚠ late, formal notice | [[ES-LCGC]] ⚠ draft | [[FR-NIS2-LOI]] ⚠ late, CJEU referral | [[BE-NIS2-WET]] | [[DE-NIS2UMSUCG]] | [[NL-CBW]] |
| [[EU-OPEN-DATA-DIRECTIVE]] | **[[PL-OTWARTE-DANE]]** | [[ES-LEY-37-2007]] | _(not identified)_ | _(not identified)_ | [[DE-DNG]] | [[NL-WHO]] |
| [[EU-EIDAS2]] | **[[PL-MOBYWATEL]]** — parallel wallet app planned end 2026 | _(none)_ | _(none)_ | _(none)_ | _(none)_ | _(none)_ |
| [[EU-DCAT-AP]] | [[PL-DCAT-AP-PL]] | [[ES-NTI-RISP]] | _(none found)_ | [[BE-DCAT-AP-BE]] | [[DE-DCAT-AP-DE]] | [[NL-DCAT-AP-NL]] |
| [[EU-ESS]] | **[[PL-GUS]]** | [[ES-INE]] | _(INSEE not modelled)_ | [[BE-STATBEL]] | [[DE-DESTATIS]] | [[NL-CBS]] |

## What Poland added to the Atlas's understanding

- **The model is not western-European-shaped either.** A 2004 accession
  state attached with no ontology change, which tests the two assumptions
  five western EU members could not. See [[PL]].
- **The first sourced eIDAS2 link in the Atlas.** [[PL-MOBYWATEL]] cannot
  itself serve as an EUDI Wallet, but the Ministry of Digital Affairs'
  own statement (2026-09-04) confirms a separate, purpose-built wallet
  app is being built to run alongside it, not as its replacement — four
  batches had recorded that no country was linked to [[EU-EIDAS2]] at all.
- **A sixth NIS2 state, off the done/not-done axis.** In force, after
  missing the deadline and drawing a Commission letter of formal notice —
  **not** a CJEU referral, corrected 2026-08-26. See [[PL-KSC]].
- **The 2016-act trap now has a documented answer.** [[PL-OTWARTE-DANE]]
  explicitly repeals Poland's 2016 act — showing what Belgium's and France's
  missing transpositions should look like.
- **The best-sourced [[EU-ESS]] membership so far.** [[PL-GUS]] describes
  the ESS on its own pages rather than being attached by the composition
  rule.

## Intelligence and security services

Added with the intelligence-services batch. Poland has the **most
symmetrical** structure in the Atlas — four services, two acts, one axis
repeated twice:

```
            civilian              military
internal    PL-ABW      2002      PL-SKW      2006
external    PL-AW       2002      PL-SWW      2006
```

- [[PL-ABW]] — internal security _(head reports **directly** to the Prime
  Minister)_
- [[PL-AW]] — foreign intelligence
- [[PL-SKW]] — military counter-intelligence _(⚠ `coverage: low`)_
- [[PL-SWW]] — military intelligence _(⚠ `coverage: low`)_
- [[PL-CBA]] — anti-corruption, added 2026-09-06 to complete the
  five-service picture [[PL-KSS]] always described
- [[PL-KSS]] — the Sejm's oversight committee

Legislation:

- [[PL-UABWAW-2002]] — names **both** civilian agencies in its own title.
  The best-sourced statute in the batch: the ABW's BIP and the AW's own
  *Ramy prawne* page were both read directly in the 2026-08-26
  re-verification pass; ISAP itself remains genuinely CAPTCHA-blocked.
- [[PL-USKWSWW-2006]] — the military pair. ⚠ **No official Polish
  government URL could be found for it**, in contrast to its civilian
  counterpart.
- [[PL-USTAWA-CBA-2006]] — CBA's founding act, read directly via CBA's own
  hosted PDF (ISAP's copy is CAPTCHA-blocked, as usual).

**[[PL-ABW]] `implements` [[PL-KSC]]**: CSIRT GOV, one of the three
national-level CSIRTs under the national cybersecurity system act, is led by
the Head of the ABW. The other two are [[PL-NASK]]'s CSIRT NASK and, added
2026-09-06, [[PL-CSIRT-MON]] — operated by the Ministry of National
Defence, which is itself not an Atlas entity.

⚠ [[PL-KSS]] carries **no `governed-by` edge**, and that is the finding.
Every other oversight body in the batch is created by statute; the KSS comes
from **Chapter 12 of the Sejm's Regulamin** — the chamber's own standing
orders, which the chamber can change.

## Not modelled

- ~~**CSIRT NASK, CSIRT GOV, CSIRT MON** — none modelled~~ — closed
  2026-09-06. [[PL-ABW]] `implements` [[PL-KSC]] for CSIRT GOV,
  [[PL-NASK]] `implements` it for CSIRT NASK, and [[PL-CSIRT-MON]]
  (added 2026-09-06, sourced from gov.pl rather than the CAPTCHA-walled
  mil.pl domain) `implements` it for CSIRT MON. Its parent, the Ministry
  of National Defence, remains unmodelled.
- ~~**PESEL**, the population register~~ — now [[PL-PESEL]] and
  [[PL-EWIDENCJA-LUDNOSCI]].
- **The Agencja Informatyzacji** that would replace [[PL-COI]]. It does not
  exist yet.
- **GIODO**, the predecessor data protection authority. **Narrower as of
  2026-08-26**: UODO's own annual report, read directly, calls the
  President of UODO GIODO's "następcą prawnym" (legal successor) —
  stronger language than the "took over only part of its competencies"
  this index previously carried. Still no GIODO entity exists: GIODO's
  own site no longer resolves (DNS failure), so nothing in its own words
  could be checked.
- ~~**Krajowe Ramy Interoperacyjności**, a Polish DCAT profile, and the
  Act on Public Statistics~~ — now [[PL-KRI]], [[PL-DCAT-AP-PL]] and
  [[PL-USTAWA-STATYSTYCE-1995]] (added 2026-09-04).
- **GIODO** remains unmodelled — see above.
