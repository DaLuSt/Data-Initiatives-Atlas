---
id: FR-NIS2-LOI
type: act
name: Loi relative à la résilience des infrastructures critiques et au renforcement de la cybersécurité
name_en: "French NIS2 transposition law"
alternative_names:
  - Loi n° 2026-1234 du 23 décembre 2026
  - Loi Résilience
  - French NIS2 transposition law
description: >
  French law no. 2026-1234 of 23 December 2026 on the resilience of critical
  infrastructure and the strengthening of cybersecurity, published in the
  Journal officiel on 24 December 2026. It transposes three EU directives:
  the Critical Entities Resilience Directive (title I), NIS2 (title II) and
  Directive (EU) 2022/2556, which accompanies DORA (title III). NIS2 brings
  about 15,000 entities into scope, against about 500 before. Title III
  applies from 24 December 2026; title I starts on a date set by decree,
  within a year of promulgation.

level: national
country: FR
region: EU

status: active
rank: ordinary
confidence: high
coverage: medium
verification: primary-source

start_date: 2026-12-24
end_date: null
last_verified: "2026-12-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
organisations:
  - FR-ANSSI
related_entities:
  - EU-NIS2
  - EU-CER
  - BE-NIS2-WET
  - DE-NIS2UMSUCG
  - NL-CBW
  - LU-LOI-NIS2
  - CZ-ZAKON-264-2025
  - ES-LCGC
  - IE-NCS-BILL
  - EU-CJEU
  - EU-DORA
relationships:
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "The Senate's page on the law, read directly 2026-12-28, lists the directives it transposes, among them 'la directive (UE) 2022/2555 du Parlement Européen et du Conseil du 14 décembre 2022 concernant des mesures destinées à assurer un niveau élevé commun de cybersécurité dans l’ensemble de l’Union, dite « NIS2 »'. Title II ('Cybersécurité', Articles 5 to 46) of the adopted text (Sénat, T.A. n° 45, 15 December 2026) carries it out. Title II sets no start of its own, so it follows the general rule of Article 1 of the Civil Code: the day after publication, 25 December 2026, except where a provision needs a decree."
    confidence: high
    valid_from: 2026-12-25
    valid_until: null
  - type: implements-requirement-from
    target: EU-CER
    source: fact
    evidence: "The Senate's page on the law, read directly 2026-12-28, lists 'la directive (UE) 2022/2557 du parlement européen et du conseil du 14 décembre 2022 sur la résilience des entités critiques, dite « REC »' first among the three directives. Title I (Articles 1 to 4) of the adopted text rewrites the Defence Code's chapter on activities of vital importance. Article 4: 'Le présent titre entre en vigueur à une date fixée par décret en Conseil d’État, et au plus tard un an après la promulgation de la présente loi.' No decree was read, so the start of this title is left empty."
    confidence: high
    valid_from: null
    valid_until: null
  - type: referred-to-court-over
    target: EU-NIS2
    source: fact
    evidence: "Uses the new `referred-to-court-over` type (metadata/relationship-types.md §2.1, added 2026-09-20). ESCALATION ADDED 2026-09-13, confirmed by reading a Hunton Andrews Kurth law-firm alert directly (already cited on [[ES-LCGC]]): on 8 July 2026 the European Commission referred France, alongside Ireland, Spain and the Netherlands, to the Court of Justice of the EU for failure to notify complete NIS2 transposition, following formal notice on 28 November 2024 and a reasoned opinion on 7 May 2025, with the Commission seeking lump-sum and daily financial penalties until full transposition is notified."
    confidence: medium
    valid_from: 2026-07-08
    valid_until: null

sources:
  - title: "Projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité, texte adopté définitivement (T.A. n° 45, 15 December 2026)"
    url: "https://www.senat.fr/leg/tas26-045.html"
    publisher: "Sénat"
    accessed: "2026-12-28"
  - title: "Loi n° 2026-1234 du 23 décembre 2026, dossier législatif"
    url: "https://www.senat.fr/dossier-legislatif/pjl24-033.html"
    publisher: "Sénat"
    accessed: "2026-12-28"
  - title: "Projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité — Dossier législatif"
    url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N50731"
    publisher: "Assemblée nationale"
    accessed: "2026-12-28"
  - title: "La loi en clair: projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité"
    url: "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-relatif-a-la-resilience-des-infrastructures-critiques-et-au-renforcement-de-la-cybersecurite.html"
    publisher: "Sénat"
    accessed: "2026-12-28"
  - title: "Code civil, article 1er, in: Textes relatifs aux pouvoirs publics"
    url: "https://www.senat.fr/reglement/pouvoirs_publics18.html"
    publisher: "Sénat"
    accessed: "2026-12-23"
  - title: "Avancement de la transposition de la directive NIS 2"
    url: "https://aide.monespacenis2.cyber.gouv.fr/fr/article/avancement-de-la-transposition-de-la-directive-nis-2-1b3j1da/"
    publisher: "MonEspaceNIS2 (ANSSI)"
    accessed: "2026-08-26"
  - title: "European Commission Refers Four Member States to CJEU Over NIS2 Transposition Delays"
    url: "https://www.hunton.com/privacy-and-cybersecurity-law-blog/european-commission-refers-four-member-states-to-cjeu-over-nis2-transposition-delays"
    publisher: "Hunton Andrews Kurth"
    accessed: "2026-09-13"
---

# Loi Résilience — France's law on critical infrastructure and cybersecurity

> **Now law (2026-12-28).** The Senate's file reads: "Loi n° 2026-1234 du 23 décembre 2026 parue au JO n°300 du 24 décembre 2026". `status` moves from `planned` to `active`.
> The text read here is the one Parliament adopted on 15 December 2026 (T.A. n° 45), not the Journal officiel's: Légifrance answers 403.

## How it became law

| Date | Step |
|---|---|
| 15 October 2024 | tabled in the Senate |
| 12 March 2025 | adopted by the Senate, with changes |
| 17 November 2026 | adopted by the Assemblée nationale, with changes |
| 10 December 2026 | joint committee (*commission mixte paritaire*) agrees on one text |
| 14 and 15 December 2026 | both Houses adopt that text |
| **23 December 2026** | promulgated as Loi n° 2026-1234 |
| 24 December 2026 | published in the Journal officiel |

## Three directives, three start dates

| Title | Transposes | Starts |
|---|---|---|
| I. Activities of vital importance | [[EU-CER]] | on a date set by decree, at most a year after promulgation (Article 4) |
| II. Cybersecurity | [[EU-NIS2]] | no date in the text: by Article 1 of the Civil Code, the day after publication, **25 December 2026**; provisions that need a decree wait for it |
| III. Digital resilience of the financial sector | Directive (EU) 2022/2556, which accompanies [[EU-DORA]] | "le lendemain de la promulgation de la présente loi" (Article 69), **24 December 2026**; three articles apply to finance companies (*sociétés de financement*) only from 1 January 2028 |

`start_date` is the first of these, 24 December 2026, computed from Article 69.

## What title II says

- **Scope.** Ten highly critical sectors and eight critical ones (Article 9). The Senate counts "quelque 15 000 entités « essentielles » ou « importantes »", against about 500 infrastructures under the first NIS directive, and nearly 1,500 local authorities, their groupings and bodies under them.
- **Authority.** The "autorité nationale de sécurité des systèmes d’information" of Article L. 2321-1 of the Defence Code carries out and checks the title (Article 5): that is [[FR-ANSSI]]. The Prime Minister may name another body for some defence entities.
- **List of entities.** The authority draws it up and updates it at least every two years (Article 14).
- **Fines** (Article 40), decided by a separate sanctions committee: for essential entities up to €10 million or 2% of worldwide turnover, for important entities up to €7 million or 1.4%, whichever is higher. State administrations and local authorities are left out of these fines.
- **Replaces NIS1.** Title I of Loi n° 2018-133 of 26 February 2018, France's transposition of the first NIS directive, is repealed.

## Late, and before the Court

France missed the deadline of 17 October 2024 by more than two years. On 8 July 2026 the Commission referred it to the [[EU-CJEU]], with Ireland, Spain and the Netherlands, for not notifying complete transposition. No source read says whether the case continues now that the law exists.

## Not read

- The decrees the law needs. No source read says when they are due, apart from the limit in Article 4.
- The Journal officiel's own text.
- Earlier versions of this file (see git history) followed the bill and settled a false claim that a "Law n° 2025-90" had transposed NIS2.

## Relationships

- `implements-requirement-from` [[EU-NIS2]] and [[EU-CER]]. Directive (EU) 2022/2556 is not an entity; [[EU-DORA]] itself is a regulation and needs no transposition, so it is only a related entity.
- `referred-to-court-over` [[EU-NIS2]].
