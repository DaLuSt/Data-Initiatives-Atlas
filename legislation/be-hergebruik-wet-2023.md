---
id: BE-HERGEBRUIK-WET-2023
type: act
name: Wet van 25 december 2023 tot wijziging van de wet van 4 mei 2016 inzake het hergebruik van overheidsinformatie
name_en: "Belgian federal Open Data Directive transposition"
alternative_names:
  - Wet van 25 december 2023
  - Loi du 25 décembre 2023 modifiant la loi du 4 mai 2016 relative à la réutilisation des informations du secteur public
  - Belgian federal Open Data Directive transposition
description: >
  Belgian federal act amending the act of 4 May 2016 on the re-use of public
  sector information, transposing Directive (EU) 2019/1024 on open data and
  the re-use of public sector information into Belgian federal law. Adopted
  by the Chamber of Representatives on 20-21 December 2023, dated 25
  December 2023 — twenty-nine months after the Directive's transposition
  deadline of 17 July 2021 — and published in the Belgisch Staatsblad /
  Moniteur belge on 23 January 2024, roughly thirty months after the
  deadline and eleven months after the Commission referred Belgium to the
  Court of Justice for failing to transpose it.

level: national
country: BE
region: EU

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source

start_date: 2024-01-23
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-OPEN-DATA-DIRECTIVE
  - BE-HERGEBRUIK-WET
  - BE
  - BE-DATA-GOV-BE
  - BE-VL-BESTUURSDECREET-2021
  - BE-BRU-ORDONNANCE-2021
  - BE-WAL-DECRET-2022
  - EU-CJEU
relationships:
  - type: implements-requirement-from
    target: EU-OPEN-DATA-DIRECTIVE
    source: fact
    evidence: "Confirmed by reading the act's own text at etaamb.openjustice.be directly (2026-08-26): 'Loi modifiant la loi du 4 mai 2016 relative à la réutilisation des informations du secteur public', which transposes Directive (EU) 2019/1024. The act was adopted by the Chamber of Representatives on 20-21 December 2023, dated (promulgated) 25 December 2023, and — corrected this pass — published in the Moniteur belge on **23 January 2024**, not 25 December 2023 as previously recorded; the European Commission's own EUR-Lex register of national implementing measures for the Directive independently lists Belgium's federal measure as the '23 January 2024 law modifying the 4 May 2016 law'. news.belgium.be, cited originally, is bot-walled (403) and was not read this pass."
    confidence: high
    valid_from: 2024-01-23
    valid_until: null
  - type: amends
    target: BE-HERGEBRUIK-WET
    source: fact
    evidence: "Confirmed by reading the act's own text directly (2026-08-26): its title is 'Loi modifiant la loi du 4 mai 2016 relative à la réutilisation des informations du secteur public' / 'Wet tot wijziging van de wet van 4 mei 2016 inzake het hergebruik van overheidsinformatie'. Separately confirmed by reading the consolidated Justel text of the 2016 act (ejustice.just.fgov.be, 2026-08-26): its Article 1 now reads 'Deze wet vormt de omzetting in Belgisch recht van Richtlijn (EU) 2019/1024 ... (herschikking)', added by this 2023 amendment — the amended act's current title also appears there as 'Wet inzake open data en het hergebruik van overheidsinformatie', an apparent widening from its 2016 title."
    confidence: high
    valid_from: 2024-01-23
    valid_until: null
  - type: applies-in
    target: BE
    source: fact
    evidence: "Confirmed by reading the act's own text directly (2026-08-26): it is a Belgian federal act, adopted by the Chamber of Representatives and published in the Belgisch Staatsblad / Moniteur belge. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor. It asserts scope and nothing more."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: referred-to-court-over
    target: EU-OPEN-DATA-DIRECTIVE
    source: fact
    evidence: "Uses the new `referred-to-court-over` type (metadata/relationship-types.md §2.1, added 2026-09-20), pulling this fact out of the dated table in prose into its own typed edge. Confirmed by reading the European Commission's own account of the referral directly (2026-08-26): 'The European Commission decides to refer Belgium, Bulgaria, Latvia and the Netherlands to the Court of Justice of the European Union for failing to enact EU rules on open data and public sector data re-use', dated 15 February 2023."
    confidence: high
    valid_from: 2023-02-15
    valid_until: null

sources:
  - title: "Loi du 25/12/2023 modifiant la loi du 4 mai 2016 relative à la réutilisation des informations du secteur public"
    url: "https://etaamb.openjustice.be/fr/loi-du-25-decembre-2023_n2024000568"
    publisher: "etaamb / OpenJustice"
    accessed: "2026-08-26"
  - title: "Modifications concernant les données ouvertes et la réutilisation des informations du secteur public"
    url: "https://news.belgium.be/fr/modifications-concernant-les-donnees-ouvertes-et-la-reutilisation-des-informations-du-secteur"
    publisher: "news.belgium.be — Federal Government of Belgium"
  - title: "Réutilisation de données du secteur public"
    url: "https://www.ibpt.be/consommateurs/reutilisation-de-donnees-du-secteur-public"
    publisher: "IBPT / BIPT — Belgian Institute for Postal Services and Telecommunications"
    accessed: "2026-08-26"
  - title: "The European Commission decides to refer Belgium, Bulgaria, Latvia and the Netherlands to the Court of Justice of the European Union for failing to enact EU rules on open data and public sector data re-use"
    url: "https://digital-strategy.ec.europa.eu/en/news/european-commission-decides-refer-belgium-bulgaria-latvia-and-netherlands-court-justice-european"
    publisher: "European Commission — Shaping Europe's Digital Future"
    accessed: "2026-08-26"
  - title: "Directive (EU) 2019/1024 — national implementing measures"
    url: "https://eur-lex.europa.eu/legal-content/nl/NIM/?uri=oj:JOL_2019_172_R_0003"
    publisher: "EUR-Lex — Publications Office of the European Union"
    accessed: "2026-08-26"
---

# Wet van 25 december 2023 (Belgian Open Data Directive transposition)

> **Start date corrected 2026-12-23** (roadmap #775). Article 29 has the act take effect 'le jour de sa publication au Moniteur belge', which was 23 January 2024; Article 4, 5° followed on 1 April 2024. `start_date` is 23 January 2024; it held 25 December 2023.

> **Verified 2026-08-26.** Read directly this pass: the act's own text
> (etaamb.openjustice.be), the consolidated Justel text of the 2016 act it
> amends (ejustice.just.fgov.be), the European Commission's own account of
> the Court of Justice referral, and the EUR-Lex register of national
> implementing measures. `verification: primary-source`. **One correction:**
> the act was **published in the Moniteur belge on 23 January 2024**, not
> 25 December 2023 as this entity previously stated — 25 December 2023 is
> the act's own date (promulgation), confirmed by the EC's implementing-
> measures register independently. news.belgium.be remains unread (bot-walled).
>
> **Closed 2026-09-20**: the 15 February 2023 CJEU referral, previously
> recorded only in the prose table below, is now a typed
> `referred-to-court-over` edge — a new relationship type.

## Description

The Belgian **federal** transposition of [[EU-OPEN-DATA-DIRECTIVE]], enacted
not as a new act but as an amendment to [[BE-HERGEBRUIK-WET]], the act of
4 May 2016 that has been in the Atlas since the Belgium batch. Confirmed
directly from the consolidated text of the amended act: the amendment also
appears to have widened the 2016 act's own title, from "Wet inzake het
hergebruik van overheidsinformatie" to "Wet inzake open data en het
hergebruik van overheidsinformatie" — recorded here rather than changing
[[BE-HERGEBRUIK-WET]]'s entity name, which the Atlas keeps as originally
enacted.

## Why this entity exists

`discovery/research-queue.md` recorded, from the Belgium batch:

> *"The instrument transposing Directive (EU) 2019/1024 was **not
> identified**. [[BE-HERGEBRUIK-WET]] (2016) is not it. Belgium is the only
> Atlas country without one recorded."*

That was half right. The 2016 act is indeed not the transposition — but the
act that *amends* it is, and it did not exist when the Belgium batch ran.
Belgium's transposition was adopted on **20-21 December 2023** and finally
published on **23 January 2024**, more than two years after the Belgium
batch's sources were written.

## Twenty-nine months late by its own date, thirty by publication

The Directive's transposition deadline was **17 July 2021**. The sequence
that followed is unusually well documented — now confirmed directly from
the European Commission's own account — because Belgium is one of the four
member states that ran it to the end:

| Date | Event |
|---|---|
| 17 July 2021 | Transposition deadline |
| September 2021 | Commission sends letters of formal notice to the four member states, Belgium among them |
| April–June 2022 | Reasoned opinions issued |
| **15 February 2023** | Commission refers **Belgium, Bulgaria, Latvia and the Netherlands** to the Court of Justice |
| 20-21 December 2023 | Chamber of Representatives adopts this act |
| 25 December 2023 | Act dated (promulgated) |
| **23 January 2024** | **Published in the Moniteur belge** — confirmed this pass; corrects the entity's earlier claim that publication was 25 December 2023 |

Set against [[IE-PSI-REGULATIONS-2021]], which was five days late, the range
across the Atlas's member states for one directive is **five days to about
thirty months**.

## The federal state transposed last

Belgium's transposition is not one instrument but several, because the
competence is shared. The federal act recorded here is the **last** of them:

| Level | Instrument | Date |
|---|---|---|
| Flanders | [[BE-VL-BESTUURSDECREET-2021]] | 2 July 2021 (in force 17 July) |
| Brussels-Capital Region | [[BE-BRU-ORDONNANCE-2021]] | 10 December 2021 |
| Wallonia | [[BE-WAL-DECRET-2022]] (and an assent décret) | 24 November 2022 |
| **Federal** | **This act** | **25 Dec 2023 (dated) / 23 Jan 2024 (published)** |

**Flanders met the deadline.** Its decree was adopted on 2 July 2021 and in
force on 17 July 2021. Belgium was nonetheless referred to the Court of
Justice in February 2023, because a member state answers for the whole of
its territory and the federal legislator had not acted.

**All four are now modelled.** When this entity was written, only the federal
act was: the Atlas's `level` vocabulary used `regional` for the
**supra**-national tier — `level: regional` is what every EU instrument
carries — and had no value for a Belgian Region or Community.

`level: subnational` was added on 2026-08-21 for exactly that tier, and the
three sub-federal instruments are [[BE-VL-BESTUURSDECREET-2021]],
[[BE-BRU-ORDONNANCE-2021]] and [[BE-WAL-DECRET-2022]]. The Brussels
instrument amends [[BE-BRU-ORDONNANCE-2016]], which predates the directive by
two and a half years and is modelled too.

One correction the research produced: Flanders did not transpose *early*. Its
decree was **adopted** on 2 July 2021 and its open-data provisions **entered
into force on 17 July 2021** — the deadline itself, to the day.

## Which body (roadmap #770), 2026-11-29

The sources read name no supervising body, so none is linked.

## Relationships

- `implements-requirement-from` [[EU-OPEN-DATA-DIRECTIVE]] — confirmed
  directly from the act's own text.
- `amends` [[BE-HERGEBRUIK-WET]] — the first use of the `amends` type in
  the Atlas, and now confirmed from both ends: this act's own title, and
  the consolidated Justel text of the 2016 act showing the inserted
  Article 1 reference to Directive (EU) 2019/1024.
- `applies-in` [[BE]] (anchor edge).
- `referred-to-court-over` [[EU-OPEN-DATA-DIRECTIVE]] — `confidence: high`,
  new 2026-09-20, pulled out of the dated table above into its own typed
  edge.

## Sources

Four of five read directly this pass — the act's own text on eTaamb, the
IBPT page, the European Commission's own account of the referral to the
Court of Justice, and the EUR-Lex national-implementing-measures register.
`news.belgium.be` is bot-walled (403) and was not read. The dead
`febis.org` citation used previously has been replaced with the
Commission's own primary account of the same referral.
