---
id: FR-CNCTR
type: organisation
name: Commission nationale de contrôle des techniques de renseignement
name_en: "National Commission for the Control of Intelligence Techniques"
alternative_names:
  - CNCTR
  - National Commission for the Control of Intelligence Techniques
description: >
  French independent administrative authority that controls the use of
  intelligence-gathering techniques, both before authorisation and after
  implementation. Requests to use a technique go to the Prime Minister, who
  decides after seeking the CNCTR's opinion. It is composed of magistrates,
  parliamentarians and a person qualified in electronic communications.

level: national
country: FR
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
  - DOMAIN-NATIONAL-SECURITY
organisations: []
related_entities:
  - FR-LOI-RENSEIGNEMENT-2015
  - FR-DGSE
  - FR-DGSI
  - FR-DRM
  - FR-DRSD
  - FR-DPR
  - FR-DNRED
  - FR-TRACFIN
relationships:
  - type: governed-by
    target: FR-LOI-RENSEIGNEMENT-2015
    source: fact
    evidence: "Confirmed by reading cnctr.fr's own pages directly (2026-08-26): 'Les techniques de renseignement contrôlées par la CNCTR' and 'Les finalités' both describe the Prime Minister's authorisation process taken after the CNCTR's opinion, under the law of 24 July 2015. `legifrance.gouv.fr`'s JORF text of that law is genuinely bot-walled (403) even with an honest User-Agent, so the law's own text was not read."
    confidence: medium
    valid_from: 2015-07-27
    valid_until: null
  - type: applies-to
    target: FR-DGSE
    source: fact
    evidence: "Confirmed by reading cnctr.fr's own 'Les principaux services de renseignement' page directly (2026-08-26): it lists and describes, by name, 'La Direction générale de la sécurité extérieure (DGSE)', 'La direction générale de la Sécurité intérieure (DGSI)', 'La direction du renseignement militaire (DRM)', 'La direction du renseignement et de la sécurité de la défense (DRSD)', 'La Direction nationale du renseignement et des enquêtes douanières (DNRED)' and TRACFIN as the six services of the intelligence community subject to the CNCTR's control."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: FR-DGSI
    source: fact
    evidence: "Confirmed by reading cnctr.fr's own 'Les principaux services de renseignement' page directly (2026-08-26): 'Service actif de la police nationale, la direction générale de la sécurité intérieure est chargée, sur l'ensemble du territoire de la République, de rechercher, de centraliser et d'exploiter le renseignement intéressant la sécurité nationale' — a new detail this entity did not previously carry (DGSI as an active service of the national police)."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: FR-DRM
    source: fact
    evidence: "Confirmed by reading cnctr.fr's own 'Les principaux services de renseignement' page directly (2026-08-26): 'La direction du renseignement militaire a été créée par un décret du 16 juin 1992. Ses missions sont définies aux articles D.3126-10 et D.3126-14 du code de la défense, et son organisation est fixé par l'arrêté du 30 mars 2016' (the DRM was created by a decree of 16 June 1992; its missions are defined at articles D.3126-10 and D.3126-14 of the Code de la Défense, and its organisation set by the order of 30 March 2016) — a founding date and legal basis this cluster did not previously carry anywhere. The same page also notes DRM is one of two services (with TRACFIN) that do not have access to the full range of intelligence techniques, unlike the other four."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: FR-DRSD
    source: fact
    evidence: "Confirmed by reading cnctr.fr's own 'Les principaux services de renseignement' page directly (2026-08-26): 'La DRSD, service de renseignement dont dispose le ministre de la défense pour assumer ses responsabilités en matière de sécurité du personnel, des informations, du matériel et des installations sensibles, a notamment pour mission de mettre en œuvre des mesures de contre-ingérence' — matching the DRSD's own self-description found on defense.gouv.fr."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: FR-DNRED
    source: fact
    evidence: "[[FR-DNRED]], created 2026-09-25 from the DGDDI's own page and Légifrance's own text of the Arrêté du 29 octobre 2007 (both read directly), confirms it is one of the six premier cercle services this page names. Closes the DNRED half of discovery/unresolved.md row #83."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: applies-to
    target: FR-TRACFIN
    source: fact
    evidence: "[[FR-TRACFIN]], created 2026-09-25 from Légifrance's own text of its two founding decrees (both read directly), confirms it is one of the six premier cercle services this page names, and — alongside [[FR-DRM]] — one of the two without access to the full range of intelligence-gathering techniques the 2015 law provides. Closes the TRACFIN half of discovery/unresolved.md row #83."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Les principaux services de renseignement"
    url: "https://www.cnctr.fr/services-de-renseignement"
    publisher: "Commission nationale de contrôle des techniques de renseignement (CNCTR)"
    accessed: "2026-12-19"
  - title: "Les techniques de renseignement contrôlées par la CNCTR"
    url: "https://www.cnctr.fr/en/techniques-de-renseignement"
    publisher: "Commission nationale de contrôle des techniques de renseignement (CNCTR)"
    accessed: "2026-12-19"
  - title: "Les finalités pouvant légalement justifier le recours à des techniques de renseignement"
    url: "https://www.cnctr.fr/en/finalites"
    publisher: "Commission nationale de contrôle des techniques de renseignement (CNCTR)"
    accessed: "2026-12-19"
---

# Commission nationale de contrôle des techniques de renseignement (CNCTR)

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 3 cited sources opened again; every passage this entity quotes from them was found again, unchanged.

> **Verified 2026-08-26.** All three cited pages were read directly.
> CNCTR's own services page names all six first-circle services and
> gives [[FR-DRM]] its first sourced founding date and legal basis
> (decree of 16 June 1992). `legifrance.gouv.fr` remains genuinely
> bot-walled.
>
> **Closed 2026-09-06**: the délégation parlementaire au renseignement is
> now [[FR-DPR]]. `legifrance.gouv.fr` was reachable this pass for its
> founding law — the block is not universal, matching what [[FR-LIL]]'s
> 2026-09-05 pass also found.
>
> **Closed 2026-09-25**: the two services this page had flagged as
> missing, [[FR-DNRED]] and [[FR-TRACFIN]], are now modelled, closing
> `discovery/unresolved.md` row #83. All six premier cercle services this
> page names are now in the Atlas.

## Description

The CNCTR is an **independent administrative authority** controlling the use
of intelligence-gathering techniques by the French services. It exercises
both *prior* control — before a technique is authorised — and *posterior*
control, checking that implementation matched the legal framework.

Its composition mixes three professions on purpose: **magistrates**,
**parliamentarians**, and a **person qualified in electronic
communications**. Judicial, democratic and technical competence in one body.

## Its opinion is an opinion

This is the sharpest contrast in the batch, and it runs directly against
[[NL-TIB]].

- In France, a request goes to the **Prime Minister**, who grants or refuses
  it **after seeking the CNCTR's opinion**. The Prime Minister may proceed
  against that opinion.
- In the Netherlands, [[NL-TIB]]'s decision is **binding**. A ministerial
  authorisation the TIB finds unlawful does not take effect.

France's counterweight is judicial rather than pre-emptive: the 2015 law
opens a right of appeal to the **Conseil d'État** to any citizen with an
interest in acting, and the CNCTR itself may refer a matter there when it
believes an authorisation was granted irregularly. The Conseil d'État can
annul the decision, compensate the applicant, **order the destruction of
collected data**, and refer the matter to the public prosecutor.

Two different answers to the same problem: stop it in advance, or unwind it
afterwards through a court.

## All six services

Confirmed by reading cnctr.fr's own list directly (2026-08-26): it names
six principal services — DGSE, DGSI, DRM, DRSD, DNRED and TRACFIN. All
six are now modelled: [[FR-DNRED]] and [[FR-TRACFIN]] were added
2026-09-25, closing the coverage gap this entity previously flagged.

The same page adds a nuance this entity did not previously carry: DRM
and TRACFIN are the two services that do **not** have access to the
full range of intelligence techniques the law provides, unlike the
other four — a distinction that qualifies [[FR-DRSD]]'s own claim to
use "all" the techniques, which the CNCTR's page does not contradict
for DRSD specifically.

## Not modelled

- The **Conseil d'État**, which the appeal route runs to.

**Closed 2026-09-06**: the délégation parlementaire au renseignement
(DPR), France's parliamentary oversight body and the counterpart to
[[DE-PKGR]], [[GB-ISC]] and [[PL-KSS]], is now [[FR-DPR]]. France's
oversight picture is complete: judicial-style legality control here, and
parliamentary control on that entity.

## Relationships

- `governed-by` [[FR-LOI-RENSEIGNEMENT-2015]].
- `applies-to` [[FR-DGSE]], [[FR-DGSI]], [[FR-DRM]], [[FR-DRSD]],
  [[FR-DNRED]] and [[FR-TRACFIN]].

## Sources

Listed in frontmatter, all three read directly this pass.
