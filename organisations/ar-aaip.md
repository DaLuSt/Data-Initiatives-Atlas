---
id: AR-AAIP
type: organisation
name: "Agencia de Acceso a la Información Pública"
name_en: "Agency for Access to Public Information (Argentina)"
alternative_names:
  - "Agency for Access to Public Information (Argentina)"
  - "AAIP"
description: >
  Argentina's Agency for Access to Public Information, created by Law No. 27,275 (Article 19) as a self-governing body
  with functional autonomy within the Cabinet Office, and since Decree 746/2017 the enforcement authority of the
  Personal Data Protection Law No. 25,326 as well as of the access to information law.

level: national
country: AR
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
  - AR
  - AR-LEY-27275
  - AR-LEY-25326
relationships:
  - type: part-of
    target: AR
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The authority's own site (https://www.argentina.gob.ar/aaip, read directly 2026-11-30): the page 'AAIP | Argentina.gob.ar' on the national government portal, described as monitoring transparency in public management and guaranteeing 'el acceso a la información y la protección de datos personales'. Medium: the home page names the body and its role but not its legal basis."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: AR-LEY-27275
    source: fact
    evidence: "Law No. 27,275, updated text on argentina.gob.ar/normativa (read directly 2026-11-30), Article 19: 'Créase la AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, como ente autárquico que funcionará con autonomía funcional en el ámbito de la JEFATURA DE GABINETE DE MINISTROS', which must ensure compliance with the law and guarantee the right of access to public information."
    confidence: high
    valid_from: 2017-09-29
    valid_until: null
  - type: governed-by
    target: AR-LEY-25326
    source: fact
    evidence: "Law No. 27,275, Article 19 as replaced by Article 11 of Decree 746/2017 (Boletín Oficial 26 September 2017, in force the next day): the Agency must 'actuar como Autoridad de Aplicación de la Ley de Protección de Datos Personales N° 25.326'; Law No. 25,326, Article 29, sets the control body's functions."
    confidence: high
    valid_from: 2017-09-27
    valid_until: null
sources:
  - title: "Agencia de Acceso a la Información Pública"
    url: "https://www.argentina.gob.ar/aaip"
    publisher: "Agencia de Acceso a la Información Pública"
    accessed: "2026-11-30"
    note: "Read directly: the home page (title and description) only."
  - title: "Ley 27.275 — texto actualizado"
    url: "https://www.argentina.gob.ar/normativa/nacional/ley-27275-265949/actualizacion"
    publisher: "Argentina.gob.ar — Ministerio de Justicia (Normativa)"
    accessed: "2026-11-30"
    note: "Read directly: Article 19 and the note on Decree 746/2017."
---

# Agencia de Acceso a la Información Pública

> **Created 2026-11-30** (coverage: country anchors with no national entity). From the authority's own home page,
> read directly; the English name is this session's rendering. Its founding law, [[AR-LEY-27275]], and the data protection law it enforces, [[AR-LEY-25326]],
> were read the same day.

## Relationships

Part of [[AR]]; `governed-by` [[AR-LEY-27275]] and [[AR-LEY-25326]].
