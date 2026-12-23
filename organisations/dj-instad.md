---
id: DJ-INSTAD
type: organisation
name: "Institut National de la Statistique de Djibouti"
alternative_names:
  - "INSTAD"
description: >
  Djibouti's national statistics office, a public administrative body created by a law of 27 February 2019 in place of
  the statistics directorate DISED. It carries out the government's statistics policy and coordinates the national
  statistical system.

level: national
country: DJ
region: null

status: active
organisation_role: executive
confidence: medium
coverage: medium
verification: primary-source
start_date: 2019-02-27
end_date: null
last_verified: "2026-12-23"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - DJ
  - DJ-LOI-124-AN-11
  - DJ-LOI-26-AN-18
relationships:
  - type: part-of
    target: DJ
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The office's own site (https://www.instad.dj/, read directly 2026-11-30) is titled 'Institut National de la Statistique de Djibouti - INSTAD'. Medium: the home page names the office, not its legal basis; the UN Statistics Division's list of national statistical offices has no entry for Djibouti that names it."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: DJ-LOI-124-AN-11
    source: fact
    evidence: "INSTAD's site lists 'Loi n° 124/AN/11/6ème L — Portant organisation de l'activité statistique et l'organisation du SSN' under 'Lois' (instad.dj, read directly 2026-12-01 with a headless browser). The Law (Article 20) names the 'Direction de la Statistique et des Études Démographiques' as a component of the system and Article 7 'la Direction de la Statistique ou le Service National chargé de la Statistique'. Medium: the Law does not name INSTAD; [[DJ-LOI-26-AN-18]] of 2019 gives the institute the tasks of that Direction."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: DJ-LOI-26-AN-18
    source: fact
    evidence: "Read 2026-12-23. Loi n° 26/AN/18, read in a scan on AFRISTAT's site: Article 1 creates the Institut National de la Statistique de Djibouti, and Article 4 dissolves the DISED and passes its tasks to the institute. A later amending law gives it the short name INSTAD."
    confidence: high
    valid_from: 2019-02-27
    valid_until: null
sources:
  - title: "Institut National de la Statistique de Djibouti - INSTAD"
    url: "https://www.instad.dj/"
    publisher: "Institut National de la Statistique de Djibouti"
    accessed: "2026-11-30"
    note: "Read directly: the home page title only."
  - title: "Loi n° 124/AN/11/6ème L (INSTAD 'Lois' section)"
    url: "https://instad-uploads-prod-358707788918-eu-west-3-an.s3.eu-west-3.amazonaws.com/Lois/0/DJ01_Loi-124_AN_11_6L.pdf"
    publisher: "Institut National de la Statistique de Djibouti (INSTAD)"
    accessed: "2026-12-01"
    note: "Read directly: Articles 4, 7, 20 and 22."
  - title: "Loi n° 26/AN/18/8ème L relative à la création de l'Institut National de la Statistique de Djibouti (INSD), scanned PDF"
    url: "https://www.afristat.org/wp-content/uploads/2023/02/DJ03_Loi-statistique-26-INS.pdf"
    publisher: "AFRISTAT, Observatoire économique et statistique d'Afrique subsaharienne"
    accessed: "2026-12-23"
---

# Institut National de la Statistique de Djibouti

> **Created 2026-11-30** (coverage: country anchors with no national entity). From the office's own home page, read directly.
> Its law, [[DJ-LOI-124-AN-11]], was read on 2026-12-01, and the law that created it, [[DJ-LOI-26-AN-18]], on 2026-12-23.

## Relationships

Part of [[DJ]]; `governed-by` [[DJ-LOI-26-AN-18]], which created it, and [[DJ-LOI-124-AN-11]].
