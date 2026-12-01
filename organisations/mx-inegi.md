---
id: MX-INEGI
type: organisation
name: "Instituto Nacional de Estadística y Geografía"
name_en: "National Institute of Statistics and Geography (Mexico)"
alternative_names:
  - "National Institute of Statistics and Geography (Mexico)"
  - "INEGI"
description: >
  Mexico's national statistics office. Under the Law on the National System of Statistical and Geographic Information
  (2008) it is a public body with technical and management autonomy that regulates and coordinates the national system,
  led by a five-member Governing Board appointed by the President of the Republic with the Senate's approval. It took over
  from the former deconcentrated body of the Ministry of Finance. Listed for Mexico on the UN Statistics Division's list.

level: national
country: MX
region: null

status: active
organisation_role: executive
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
  - MX
  - MX-LSNIEG
relationships:
  - type: part-of
    target: MX
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The UN Statistics Division's list of national statistical offices (unstats.un.org/home/nso_sites, read directly 2026-11-30) gives, for Mexico, 'Instituto Nacional de Estadística, Geografía (INEGI)' with the website http://www.inegi.org.mx/; the office's own site (https://www.inegi.org.mx/, read directly 2026-11-30) is titled 'Instituto Nacional de Estadística y Geografía (INEGI)'."
    confidence: high
    valid_from: null
    valid_until: null

  - type: governed-by
    target: MX-LSNIEG
    source: fact
    evidence: "LSNIEG (Chamber of Deputies consolidated text, read directly 2026-12-01), Article 2(VIII): 'Instituto o INEGI: al Instituto Nacional de Estadística y Geografía'; Article 52: 'El Instituto es ... un organismo público con autonomía técnica y de gestión, personalidad jurídica y patrimonio propios, responsable de normar y coordinar el Sistema Nacional de Información Estadística y Geográfica'."
    confidence: high
    valid_from: 2008-07-15
    valid_until: null
sources:
  - title: "UNSD — Partners: national statistical offices"
    url: "https://unstats.un.org/home/nso_sites/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Mexico, 'Instituto Nacional de Estadística, Geografía (INEGI)', http://www.inegi.org.mx/."
  - title: "Instituto Nacional de Estadística y Geografía (INEGI)"
    url: "https://www.inegi.org.mx/"
    publisher: "Instituto Nacional de Estadística y Geografía"
    accessed: "2026-11-30"
    note: "Read directly: the home page title only."
  - title: "Ley del Sistema Nacional de Información Estadística y Geográfica"
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LSNIEG.pdf"
    publisher: "Cámara de Diputados del H. Congreso de la Unión"
    accessed: "2026-12-01"
    note: "Read directly: Articles 2, 52, 67, 68 and transitional articles."
---

# Instituto Nacional de Estadística y Geografía

> **Created 2026-11-30** (coverage: country anchors with no national entity). From the UN Statistics Division's list of
> national statistical offices and the office's own home page, read directly. The UN list gives an older name, kept in `alternative_names`.
> Its law, [[MX-LSNIEG]], was read on 2026-12-01.

## Relationships

Part of [[MX]]; `governed-by` [[MX-LSNIEG]].
