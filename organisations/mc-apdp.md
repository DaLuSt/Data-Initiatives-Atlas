---
id: MC-APDP
type: organisation
name: "Autorité de protection des données personnelles (Monaco)"
name_en: "Personal Data Protection Authority (Monaco)"
alternative_names:
  - "Personal Data Protection Authority (Monaco)"
  - "APDP"
  - "A.P.D.P."
description: >
  Monaco's Personal Data Protection Authority, created by Article 37 of Law No. 1.565 of 3 December 2024 as an
  independent administrative authority that supervises compliance with data protection law; it succeeds the Commission
  de Contrôle des Informations Nominatives (CCIN), created in 1993 (Article 107).

level: national
country: MC
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - MC
  - MC-LOI-1565
relationships:
  - type: part-of
    target: MC
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The authority's own site (https://www.ccin.mc/, read directly 2026-11-30): the page 'Protection des données personnelles Monaco | APDP', which presents 'l'APDP, autorité monégasque de protection des données personnelles'. Medium: the home page names the body and its role but not its legal basis."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: MC-LOI-1565
    source: fact
    evidence: "Law No. 1.565 of 3 December 2024 on Legimonaco (read directly 2026-11-30), Article 37: 'Il est créé une autorité administrative indépendante dénommée Autorité de Protection des Données Personnelles (A.P.D.P.) ... Elle est chargée de contrôler et vérifier que les données personnelles sont traitées en conformité avec les dispositions législatives et réglementaires en vigueur'; Article 107: it 'succède à la Commission de Contrôle des Informations Nominatives, créée par la loi n° 1.165 du 23 décembre 1993'."
    confidence: high
    valid_from: 2024-12-14
    valid_until: null
sources:
  - title: "Autorité de protection des données personnelles (Monaco)"
    url: "https://www.ccin.mc/"
    publisher: "Autorité de protection des données personnelles (Monaco)"
    accessed: "2026-11-30"
    note: "Read directly: the home page (title and description) only; the site now also answers at apdp.mc."
  - title: "Loi n° 1.565 du 3 décembre 2024 relative à la protection des données personnelles"
    url: "https://legimonaco.mc/tnc/loi/2024/12-03-1.565/"
    publisher: "Legimonaco — Gouvernement Princier de Monaco"
    accessed: "2026-11-30"
    note: "Read directly: Articles 37, 107 and 108."
---

# Autorité de protection des données personnelles (Monaco)

> **Created 2026-11-30** (coverage: country anchors with no national entity). From the authority's own home page,
> read directly; the English name is this session's rendering. Its founding law, [[MC-LOI-1565]], was read the same day on Legimonaco.

## Relationships

Part of [[MC]]; `governed-by` [[MC-LOI-1565]].
