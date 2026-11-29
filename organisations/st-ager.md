---
id: ST-AGER
type: organisation
name: "General Regulatory Authority (AGER, São Tomé and Príncipe)"
alternative_names:
  - "AGER"
  - "Autoridade Geral de Regulação"
description: >
  São Tomé and Príncipe's multisector regulator of telecommunications, postal services, water and electricity. Its site says it was 'criada nos termos do Decreto-Lei nº 14/2005 de 24 de Agosto', has legal personality and technical, administrative, financial and property autonomy, is overseen by the ministry responsible for telecommunications, and manages the radio spectrum and numbering.
  Its legislation page lists the Decreto-Lei 14/2005 (creation and statutes) and, for telecommunications, the Lei n.º 3/2004 (Lei Base das Telecomunicações) and about fourteen decrees (licensing, interconnection, fees, numbering, universal service, SIM registration); no electronic communications or data protection law is listed. None was opened.

level: national
country: ST
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - ST
  - ST-LEI-3-2004
relationships:
  - type: part-of
    target: ST
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. AGER's home page and legislation page (read 2026-11-06 through a summarising fetch tool): created under Decreto-Lei n.º 14/2005 of 24 August; multisector regulator. Re-read directly 2026-11-29 (roadmap #768): the legislation page lists '14/2005 - Criação e Estatutos da Autoridade Geral de Regulação (AGER)'; the date of 24 August is not on that page."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: ST-LEI-3-2004
    source: fact
    evidence: "AGER's legislation page: the Lei n.º 3/2004, Lei Base das Telecomunicações, heads its list of telecommunications legislation."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "AGER (Autoridade Geral de Regulação), São Tomé e Príncipe, página inicial"
    url: "https://www.ager.st"
    publisher: "AGER, São Tomé e Príncipe"
    accessed: "2026-11-06"
  - title: "AGER, Textos legislativos e regulamentares"
    url: "https://www.ager.st/index.php/pt/legis"
    publisher: "AGER, São Tomé e Príncipe"
    accessed: "2026-11-06"
---

# General Regulatory Authority (AGER, São Tomé and Príncipe)

> **Created 2026-11-06** (roadmap #472). From the regulator's own pages through a summarising fetch tool. `start_date` empty: the date of the creating decree-law is not the date the body began work.

## Relationships

Part of [[ST]]; governed by [[ST-LEI-3-2004]].
