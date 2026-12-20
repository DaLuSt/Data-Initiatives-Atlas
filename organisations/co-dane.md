---
id: CO-DANE
type: organisation
name: "Departamento Administrativo Nacional de Estadística"
name_en: "National Administrative Department of Statistics (Colombia)"
alternative_names:
  - "National Administrative Department of Statistics (Colombia)"
  - "DANE"
description: >
  Colombia's national statistics office: the country's technical statistical
  authority and the governing body of the National Statistical System (SEN)
  under Articles 2 and 6 of Law 2335 of 2023, which directs the production of
  statistics with full technical independence, regulates statistics and
  certifies the quality of the system's statistical operations.

level: national
country: CO
region: null

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-20"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
related_entities:
  - CO-LEY-2335-2023
relationships:
  - type: governed-by
    target: CO-LEY-2335-2023
    source: fact
    evidence: "Ley 2335 de 2023, read 2026-12-20 on the Senate's legal database, Article 6: 'El Departamento Administrativo Nacional de Estadística (DANE) es la autoridad técnica estadística en Colombia. En tal virtud, además de las funciones y competencias establecidas por la Constitución y la ley, dirige la producción de información estadística con plena independencia técnica, ejerce la regulación en materia estadística, es el administrador de datos para su uso y aprovechamiento con fines estadísticos y es el ente rector del Sistema Estadístico Nacional (SEN).'"
    confidence: high
    valid_from: 2023-10-03
    valid_until: null
  - type: part-of
    target: CO
    source: fact
    evidence: "An administrative department of the Colombian state (Ley 2335 de 2023, Article 6, read 2026-12-20). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Ley 2335 de 2023 (Articles 1 to 57)"
    url: "http://www.secretariasenado.gov.co/senado/basedoc/ley_2335_2023.html"
    publisher: "Secretaría del Senado de la República (Colombia)"
    accessed: "2026-12-20"
---

# Departamento Administrativo Nacional de Estadística (DANE, Colombia)

> **Read 2026-12-20** in Law 2335 of 2023 on the Senate's legal database. The DANE's own site was not used; the
> English name is a translation.

- **Article 2:** the first member of the SEN, 'como entidad rectora del SEN y autoridad nacional de regulación
  estadística'.
- **Article 6:** the technical statistical authority, with full technical independence. See [[CO-LEY-2335-2023]].
- The law gives it competence, as governing body of the SEN, 'para evaluar y certificar la calidad de las operaciones
  estadísticas producidas por las entidades del sistema'.

## Not read

- The DANE's founding act; `start_date` is left empty.
