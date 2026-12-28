---
id: FR-ANSSI
type: organisation
name: Agence nationale de la sécurité des systèmes d'information
name_en: "French National Cybersecurity Agency"
alternative_names:
  - ANSSI
  - French National Cybersecurity Agency
description: >
  French national authority for cybersecurity and cyberdefence, a component
  of the Secrétariat général de la défense et de la sécurité nationale. Its
  five stated missions are to defend, know, share, support and regulate,
  building and organising interministerially the nation's protection
  against cyberattacks and contributing to the stability of cyberspace.

level: national
country: FR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
organisations: []
related_entities:
  - FR-NIS2-LOI
relationships:
  - type: applies-to
    target: FR-NIS2-LOI
    source: fact
    evidence: "Loi n° 2026-1234 of 23 December 2026, Article 5 (adopted text, Sénat T.A. n° 45, read directly 2026-12-28): L’autorité nationale de sécurité des systèmes d’information mentionnée à l’article L. 2321-1 du code de la défense est chargée de la mise en œuvre de la politique du Gouvernement en matière de sécurité des systèmes d’information régie par le présent titre et de son contrôle. The law does not name ANSSI; ANSSI's own MonEspaceNIS2 page (read 2026-08-26) says it is the competent national authority for NIS2."
    confidence: high
    valid_from: 2026-12-25
    valid_until: null

sources:
  - title: "Missions — ANSSI"
    url: "https://cyber.gouv.fr/nous-connaitre/lagence/missions/"
    publisher: "Agence nationale de la sécurité des systèmes d'information (ANSSI)"
    accessed: "2026-08-26"
  - title: "Agence nationale de la sécurité des systèmes d'information | SGDSN"
    url: "https://www.sgdsn.gouv.fr/notre-organisation/composantes/agence-nationale-de-la-securite-des-systemes-dinformation"
    publisher: "Secrétariat général de la défense et de la sécurité nationale (SGDSN)"
    accessed: "2026-08-26"
  - title: "Avancement de la transposition de la directive NIS 2"
    url: "https://aide.monespacenis2.cyber.gouv.fr/fr/article/avancement-de-la-transposition-de-la-directive-nis-2-1b3j1da/"
    publisher: "MonEspaceNIS2 (ANSSI)"
    accessed: "2026-08-26"
  - title: "Au cœur d'un collectif, pour une nation cyber-résiliente — ANSSI"
    url: "https://cyber.gouv.fr/"
    publisher: "Agence nationale de la sécurité des systèmes d'information (ANSSI)"
    accessed: "2026-08-26"
  - title: "Loi n° 2026-1234, texte adopté définitivement (T.A. n° 45, 15 December 2026)"
    url: "https://www.senat.fr/leg/tas26-045.html"
    publisher: "Sénat"
    accessed: "2026-12-28"
---

# ANSSI — Agence nationale de la sécurité des systèmes d'information

> **Verified 2026-08-26.** All four cited pages were read directly.
> ANSSI's own missions page confirms the five missions verbatim; its
> designation as NIS2's competent authority is confirmed on ANSSI's
> own MonEspaceNIS2 page. **Updated 2026-12-28:** the transposing law,
> [[FR-NIS2-LOI]], was promulgated on 23 December 2026.

## Description

Confirmed by reading cyber.gouv.fr and sgdsn.gouv.fr directly
(2026-08-26): ANSSI is France's national authority for cybersecurity
and cyberdefence, a component of the **Secrétariat général de la
défense et de la sécurité nationale (SGDSN)**. SGDSN's own page: "L'ANSSI
est l'autorité nationale en matière de cybersécurité et de
cyberdéfense" (ANSSI is the national authority for cybersecurity and
cyberdefence).

Confirmed verbatim by reading ANSSI's own missions page directly: "Son
action se traduit en cinq grandes missions : défendre, connaître,
partager, accompagner, réguler" (its action translates into five major
missions: defend, know, share, support, regulate) — matching this
entity's description exactly.

It is the competent national authority under France's NIS2
transposition, [[FR-NIS2-LOI]] (law since 23 December 2026), and
since **17 March 2026** has made available the *Cyber France* reference
framework. It also runs **MonEspaceNIS2**, the registration and
guidance service for entities in scope.

`coverage: low`: the agency's founding instrument, size, and the boundary
between its remit and the CNIL's are not recorded.

## Four national cybersecurity authorities — and a Dutch gap that persists

| Country | Authority | Under |
|---|---|---|
| France | **ANSSI** | [[FR-NIS2-LOI]] *(law since 23 December 2026)* |
| Belgium | [[BE-CCB]] | [[BE-NIS2-WET]] |
| Germany | [[DE-BSI]] | [[DE-BSIG]] as revised by [[DE-NIS2UMSUCG]] |
| Netherlands | *not modelled* | [[NL-CBW]] |

The Belgian batch noted that the Netherlands has a NIS2 act with no
authority attached, because the NCSC has never been an Atlas entity. A
fourth country has now been added without closing it — three of four
countries have their authority modelled and the Netherlands still does not.

That is the second time a Dutch gap has been made more conspicuous by
adding another country rather than by anyone examining the Dutch layer.
The other is [[EU-INSPIRE]] → [[NL]]. Both are logged.

## Relationships

- `applies-to` [[FR-NIS2-LOI]]: Article 5 puts the national authority for
  the security of information systems in charge of title II.

## Sources

Listed in frontmatter, all four read directly this pass.
