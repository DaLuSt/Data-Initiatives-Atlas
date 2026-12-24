---
id: MG-CMIL
type: organisation
name: "Commission Malagasy de l'Informatique et des Libertés"
name_en: "Malagasy Commission on Data Processing and Liberties"
alternative_names:
  - "Malagasy Commission on Data Processing and Liberties"
  - "CMIL"
description: >
  Madagascar's data protection authority, an independent administrative authority created by the data protection law of
  2014 and organised by a decree of 2023. It receives declarations, authorises processing, handles complaints and can
  impose administrative sanctions.

level: national
country: MG
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-24"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
related_entities:
  - MG
  - MG-LOI-2014-038
  - MG-DECRET-2023-1541
relationships:
  - type: part-of
    target: MG
    source: fact
    evidence: "Read 2026-12-24. Décret n° 2023-1541, Article 4: 'La CMIL est l’autorité administrative indépendante en charge de la protection de données à caractère personnel et du contrôle de leurs traitements.' A public body of Madagascar. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: MG-LOI-2014-038
    source: fact
    evidence: "Read 2026-12-24. Loi n° 2014-038, Article 28 ('Création'): 'Il est institué une Autorité indépendante de protection des données à caractère personnel'; the law names it the Commission Malagasy de l'Informatique et des Libertés."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: MG-DECRET-2023-1541
    source: fact
    evidence: "Read 2026-12-24. Décret n° 2023-1541, Article premier: the decree 'porte sur les attributions, l’organisation et le fonctionnement de la Commission Malagasy de l’Informatique et des Libertés, en abrégé CMIL'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Décret n° 2023-1541 portant attributions, organisation et fonctionnement de la CMIL, PDF"
    url: "https://cnlegis.gov.mg/uploads/D2023-1541-VF.pdf"
    publisher: "Centre National LEGIS, Madagascar"
    accessed: "2026-12-24"
  - title: "Loi n° 2014-038 sur la protection des données à caractère personnel, PDF"
    url: "https://cnlegis.gov.mg/page_acces_pdf/eoVdnWfpUcmXblY"
    publisher: "Centre National LEGIS, Madagascar"
    accessed: "2026-12-24"
  - title: "Membres"
    url: "https://www.afapdp.org/membres"
    publisher: "Association francophone des autorités de protection des données personnelles"
    accessed: "2026-12-24"
---

# Malagasy Commission on Data Processing and Liberties (CMIL), Madagascar

> **Read 2026-12-24** (roadmap #1095). The decree and the law were read through the repository's page-reading workflow, because
> `cnlegis.gov.mg` does not answer from the agent's environment.

## What the sources say

- **At work:** the association of French-speaking data protection authorities lists it among its members for Madagascar. The day it
  started was not read in an official source, so `start_date` is empty.
- **Composition (decree, Article 7):** nine members, among them a deputy, a senator and judges.
- **Term (decree, Articles 17 to 20):** four years, renewable once, counted from the oath before the Supreme Court.
- **Tasks (decree, Article 5):** receiving declarations, giving opinions and authorisations, checking processing, handling complaints
  and imposing administrative sanctions.
- **Seat (decree, Article 3):** Antananarivo.
