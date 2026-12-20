---
id: UY-INE
type: organisation
name: "Instituto Nacional de Estadística (Uruguay)"
name_en: "National Statistics Institute (Uruguay)"
alternative_names:
  - "National Statistics Institute (Uruguay)"
  - "INE Uruguay"
description: >
  Uruguay's national statistics office: the governing body (órgano rector)
  of the National Statistical System under Article 4 of Law No. 16.616,
  with technical autonomy, hierarchically under the Comisión de
  Planeamiento y Presupuesto (Article 5). It coordinates and supervises the
  system and sets its technical standards (Article 7).

level: national
country: UY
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
  - UY-LEY-16616
relationships:
  - type: governed-by
    target: UY-LEY-16616
    source: fact
    evidence: "Ley Nº 16.616, read 2026-12-20 on IMPO, Article 4: 'El Instituto Nacional de Estadística es el órgano rector del Sistema Estadístico Nacional'; Article 5: it 'dependerá jerárquicamente de la Comisión de Planeamiento y Presupuesto'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: UY
    source: fact
    evidence: "A Uruguayan public body under the Comisión de Planeamiento y Presupuesto (Ley Nº 16.616, Article 5, read 2026-12-20 on IMPO). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Ley Nº 16616 — Estadística Nacional (updated text)"
    url: "https://www.impo.com.uy/bases/leyes/16616-1994"
    publisher: "IMPO (Dirección Nacional de Impresiones y Publicaciones Oficiales)"
    accessed: "2026-12-20"
---

# Instituto Nacional de Estadística (Uruguay)

> **Read 2026-12-20** in Law No. 16.616 on IMPO. The Institute's own site was not used; the English name is a
> translation.

- **Article 4:** the governing body of the National Statistical System, setting the concepts, definitions,
  classifications and methods the statistics offices follow. See [[UY-LEY-16616]].
- **Article 5:** hierarchically under the Comisión de Planeamiento y Presupuesto, with technical autonomy.
- **Article 7:** its main tasks include 'Coordinar y supervisar el Sistema Estadístico Nacional'.

## Not read

- When the Institute was set up; `start_date` is left empty.
