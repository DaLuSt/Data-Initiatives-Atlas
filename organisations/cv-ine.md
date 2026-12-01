---
id: CV-INE
type: organisation
name: "Instituto Nacional de Estatística (Cabo Verde)"
name_en: "National Statistics Institute (Cabo Verde)"
alternative_names:
  - "National Statistics Institute (Cabo Verde)"
  - "INE"
description: >
  Cabo Verde's national statistics office. Under Law No. 48/IX/2019 on the National Statistical System, INE is the
  central executive body for producing and disseminating official statistics, a technically independent authority with
  administrative, financial and patrimonial autonomy under the Prime Minister's superintendence, led by a three-member
  board appointed after a parliamentary hearing. Listed for Cabo Verde on the UN Statistics Division's list.

level: national
country: CV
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
  - CV
  - CV-LEI-48-IX-2019
relationships:
  - type: part-of
    target: CV
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The UN Statistics Division's list of national statistical offices (unstats.un.org/home/nso_sites, read directly 2026-11-30) gives, for Cabo Verde, 'Instituto Nacional de Estatistica' with the website http://www.ine.cv; the office's own site (https://ine.cv/, read directly 2026-11-30) is titled 'INE'."
    confidence: high
    valid_from: null
    valid_until: null

  - type: governed-by
    target: CV-LEI-48-IX-2019
    source: fact
    evidence: "Lei n.º 48/IX/2019 (Boletim Oficial I Série n.º 18 of 19 February 2019, INE's copy, read directly 2026-12-01), Article 24: 'O INE é o órgão executivo central de produção e difusão das estatísticas oficiais no âmbito do SEN, revestindo a natureza de autoridade tecnicamente independente, dotada de autonomia administrativa, financeira e patrimonial'; Article 25: superintendence by the Prime Minister."
    confidence: high
    valid_from: 2019-02-20
    valid_until: null
sources:
  - title: "UNSD — Partners: national statistical offices"
    url: "https://unstats.un.org/home/nso_sites/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Cabo Verde, 'Instituto Nacional de Estatistica', http://www.ine.cv."
  - title: "Instituto Nacional de Estatística (Cabo Verde)"
    url: "https://ine.cv/"
    publisher: "Instituto Nacional de Estatística (Cabo Verde)"
    accessed: "2026-11-30"
    note: "Read directly: the home page title only."
  - title: "Boletim Oficial, I Série, n.º 18, 19 de fevereiro de 2019 — Lei n.º 48/IX/2019"
    url: "https://bdmi.ine.cv/site_deploy_api/api/GenericFile/Download/3382"
    publisher: "Instituto Nacional de Estatística de Cabo Verde"
    accessed: "2026-12-01"
    note: "Read directly: Articles 24, 25 and 28."
---

# Instituto Nacional de Estatística (Cabo Verde)

> **Created 2026-11-30** (coverage: country anchors with no national entity). From the UN Statistics Division's list of
> national statistical offices and the office's own home page, read directly. The UN list gives an older name, kept in `alternative_names`.
> Its law, [[CV-LEI-48-IX-2019]], was read on 2026-12-01.

## Relationships

Part of [[CV]]; `governed-by` [[CV-LEI-48-IX-2019]].
