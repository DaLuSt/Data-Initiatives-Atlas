---
id: KM-ANRTIC
type: organisation
name: "Autorité Nationale de Régulation des TIC (Comores)"
name_en: "National Regulatory Authority for ICT (Comoros)"
alternative_names:
  - "National Regulatory Authority for ICT (Comoros)"
  - "ANRTIC"
description: >
  The Union of the Comoros' regulator for information and communication technologies. Its own site says it was created
  by Decree N°065/PR of 23 May 2009, is a public body of special status with legal personality and financial autonomy,
  and oversees the sector policy and the law on electronic communications, now Loi N°23-024/AU.

level: national
country: KM
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: 2009-05-23
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - KM
  - KM-LOI-23-024
relationships:
  - type: part-of
    target: KM
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Authority's Missions page (anrtic.km/missions, read directly 2026-11-29): 'L'ANRTIC est l'institution étatique créée par le décret N°065/PR du 23 mai 2009. Elle est chargée de veiller à la mise en œuvre de la politique sectorielle des TIC et de la loi régissant le secteur sur toute l'étendue du territoire national'; 'établissement public de statut spécial doté de la personnalité juridique et de l'autonomie financière'."
    confidence: high
    valid_from: 2009-05-23
    valid_until: null
  - type: governed-by
    target: KM-LOI-23-024
    source: fact
    evidence: "Loi N°23-024/AU, read directly 2026-11-29 as the scan ANRTIC publishes: Article 1 leaves frequency planning for State needs 'du ressort de l'ANRTIC conformément aux dispositions de la présente loi'; Article 2.III: 'le Ministre en charge des communications électroniques et l'ANRTIC prennent ... des mesures raisonnables et proportionnées'; Article 92: offences are recorded by 'agents assermentés de l'ANRTIC'."
    confidence: high
    valid_from: 2024-01-26
    valid_until: null

sources:
  - title: "Missions de l'ANRTIC"
    url: "https://www.anrtic.km/missions"
    publisher: "Autorité Nationale de Régulation des TIC (ANRTIC), Union des Comores"
    accessed: "2026-11-29"
    note: "Read directly: the creating decree and date, legal status, and list of roles. The decree of 23 May 2009 itself was not read."
  - title: "Décret N°24-003/PR portant promulgation de la loi N°23-024/AU (scan)"
    url: "https://anrtic.km/media/media/lois/FNnwJdlGeyYMRCygDqVNkV3nVNyxSyGveF1q5SHR.pdf"
    publisher: "Autorité Nationale de Régulation des TIC (ANRTIC), Union des Comores"
    accessed: "2026-11-29"
    note: "Read directly as page images: pages 1–2 and 64–65."
---

# ANRTIC (Comoros)

> **Created 2026-11-29** (roadmap #451 country groups, Comoros). From the Authority's own Missions page and the law it
> publishes, read directly. The English name is this session's rendering of the French. `start_date` is the date of the
> creating decree as the Authority states it; the decree was not read.

## Description

ANRTIC regulates the ICT sector of the Union of the Comoros. Per its Missions page it enforces the ICT law, ensures fair
competition between operators, manages frequencies, protects users, represents the State in international sector
bodies, and has powers of injunction and sanction. Its site lists laws, decrees, orders and its own decisions.

## Relationships

Part of [[KM]]; `governed-by` [[KM-LOI-23-024]].
