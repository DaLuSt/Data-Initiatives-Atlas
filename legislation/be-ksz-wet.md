---
id: BE-KSZ-WET
type: act
name: Wet houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid
alternative_names:
  - Wet van 15 januari 1990
  - Loi du 15 janvier 1990
  - KSZ-wet
description: >
  Belgian act of 15 January 1990 establishing and organising the
  Kruispuntbank van de Sociale Zekerheid, the service integrator for the
  Belgian social security sector. Since an amendment of 28 June 2026 it also
  gives the KSZ two roles under the EU Data Governance Act: competent body
  for technical assistance and single information point.

level: national
country: BE
region: null

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-SOCIAL-SECURITY
organisations:
  - BE-KSZ
related_entities:
  - BE-KSZ
  - EU-DGA
relationships:
  - type: implements-requirement-from
    target: EU-DGA
    source: fact
    evidence: "Read 2026-12-25 on the KSZ's site, in the text as amended by the act of 28 June 2026 (Belgisch Staatsblad 8 July 2026). Article 2bis, 8° gives the KSZ 'de rol van bevoegd orgaan voor de technische bijstand inzake hergebruik van informatie uit de overheidssector, bedoeld in artikel 7, eerste lid en vierde lid, van de Verordening (EU) 2022/868' (competent body for technical assistance) and 'de rol van centraal informatiepunt, bedoeld in artikel 8' (single information point)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid"
    url: "https://www.ksz-bcss.fgov.be/nl/page/wet-van-15-januari-1990-houdende-oprichting-en-organisatie-van-een-kruispuntbank-van-de-sociale-zekerheid"
    publisher: "Kruispuntbank van de Sociale Zekerheid (KSZ/BCSS)"
    accessed: "2026-12-25"
---

# Wet van 15 januari 1990 (KSZ act)

> **Re-read 2026-12-25** (roadmap #1096) in full on the KSZ's own site, which carries the text as amended up to the act of
> 28 June 2026 (Belgisch Staatsblad 8 July 2026). That text replaces the two earlier sources, Wikipedia and a copy hosted by a
> doctors' union. Articles 30 to 36 read as described below.
> **New:** Article 2bis, 8° gives the KSZ, as controller for personal data from authentic sources, the roles of competent body for
> technical assistance (Article 7) and single information point (Article 8) of the [[EU-DGA]]. The date from which these roles
> apply was not found in this text.

> **Start date emptied 2026-12-23** (roadmap #775). `start_date` held 15 January 1990, the date of the law; Article 94 leaves the date to the King, by royal decrees that were not read. An unknown entry into force is left empty (`metadata/metadata-schema.md`).

> **Verified 2026-08-26; governance and funding closed 2026-09-06.** Both
> originally cited sources were read directly. The KSZ's own page quotes
> the act's Article 1 verbatim; Wikipedia corroborates the founding year
> and the decentralised-storage principle, but gives a different
> institution count from the KSZ's own current materials — see below.
> `verification: primary-source`.

## Description

The act of **15 January 1990** established and organised [[BE-KSZ]], the
Kruispuntbank van de Sociale Zekerheid. Confirmed by reading the KSZ's own
page directly: its **Article 1** establishes "a public institution with
legal personality" under the name Kruispuntbank van de sociale zekerheid.
The act remains the KSZ's current legal basis for processing personal data
under Article 6(1)(c) GDPR (necessity for a legal obligation), per the
KSZ's own GDPR register entry.

`confidence: medium` (raised from `low`): the act's founding provision is
now confirmed. `coverage` raised to `medium` this pass — governance and
funding are now sourced from the act's own text (see below); the scope of
"authentic sources" it defines is not recorded beyond what [[BE-KSZ]]
describes in prose.

## Governance and funding, closed 2026-09-06

**Closes a previously-flagged gap.** Read in the coordinated Dutch
text of the act, Chapter V — "De administratieve
organisatie en de inkomsten van de Kruispuntbank":

- **Article 30** subjects the KSZ to the general 1963 act on the
  management of public-interest social security institutions (wet van 25
  april 1963) and a 1997 royal decree on institutional responsabilisering;
  otherwise the King regulates its organisation and functioning.
- **Article 31** establishes the **Beheerscomité** (Management Committee):
  a chairman, an equal number of representatives of the most
  representative employer and self-employed organisations on one side and
  worker organisations on the other (all voting), plus representatives of
  the national Intermutualistisch College and public social security
  institutions equal to half that number (advisory vote, except on
  matters directly concerning them). The King appoints the chairman and
  members; public-institution representatives are nominated by the
  responsible Ministers.
- **Articles 32–34** establish the **Algemeen Coördinatiecomité** (General
  Coordination Committee), assisting the Beheerscomité and the sectoral
  committee, promoting cooperation and lawful data handling within the
  network; the King sets its composition and appoints its chairman.
- **Article 35** lists the KSZ's income: a possible annual dotation from
  the Federal Public Service Social Security budget; a possible annual
  ICT-budget dotation; contributions from public social security
  institutions and from persons connected to the network under Article 18;
  a contribution from the eHealth-platform; statutory fees (Article 16);
  and donations and legacies.
- **Article 36** treats the KSZ as equivalent to the State for direct
  taxes, duties and charges levied by the State, provinces, municipalities
  and municipal federations.

## The oldest instrument in the Atlas

At 1990 this is, by some margin, the earliest-dated entity the Atlas holds
— predating [[EU-GDPR]] by 26 years, [[EU-INSPIRE]] by 17 and the Dutch and
German once-only mechanisms by decades.

That is worth noticing rather than passing over: the architecture
[[BE-KSZ]] describes — decentralised authentic sources, a broker with no
access to the data, once-only collection — was legislated in Belgium in
1990, and is close to what [[EU-SDG]] asked of all member states in 2018.
The Atlas records both facts and **asserts no relationship between them**,
because no source read draws one and the direction of influence, if any, is
not something to infer from two dates.

## A conflicting institution count, flagged rather than resolved

[[BE-KSZ]]'s description says the network connects "roughly 2000
institutions." Wikipedia, read this pass, states the same figure —
"ongeveer 2000 verschillende instellingen." But the KSZ's **own** current
GDPR register entry, also read this pass, says the network "connects
approximately **3000** actors responsible for social protection." Both are
genuine, dated readings of the KSZ's own or KSZ-adjacent material; the
discrepancy is not resolved here and is noted on [[BE-KSZ]] as well.

## Relationships

- `implements-requirement-from` [[EU-DGA]], for the two roles in Article 2bis, 8°.
- Reached from [[BE-KSZ]] via `governed-by`.

## Sources

Listed in frontmatter: the act's coordinated text on the KSZ's own site.
