---
id: IT-COGIS
type: organisation
name: "Commissione per la garanzia della qualità dell'informazione statistica"
name_en: "Commission for the Quality Assurance of Statistical Information"
alternative_names:
  - "COGIS"
  - "Commission for the Quality Assurance of Statistical Information"
description: >
  Independent collegial body at the Presidency of the Council of Ministers, set up by Article 12 of Legislative Decree
  322 of 6 September 1989 on the national statistical system (Sistan) and renamed by Decree-Law 179 of 2012. It
  watches over the impartiality, completeness and quality of the statistics the national statistical system produces
  and their conformity with EU and international rules, helps ensure statistical confidentiality and personal-data
  protection in cooperation with Istat's President and the data protection authority, gives an opinion on the
  National Statistical Programme and writes an annual report to Parliament.

level: national
country: IT
region: null

status: active
organisation_role: advisory
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-09"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - IT
  - IT-ISTAT
  - IT-GARANTE
  - EU-ESGAB
relationships:
  - type: part-of
    target: IT
    source: fact
    evidence: "Read directly on the Commission's own pages at the Presidency of the Council of Ministers (presidenza.governo.it/COGIS/, 2026-12-09): COGIS, 'istituita con il decreto legislativo n. 322/1989, è un organo collegiale indipendente', listed under the Presidency's 'Comitati e Commissioni'; its five members are appointed by decree of the President of the Republic on the proposal of the President of the Council of Ministers. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: IT-ISTAT
    source: fact
    evidence: "Article 12 of Legislative Decree 322/1989 as quoted on the Commission's 'Normativa' page (read directly 2026-12-09): COGIS may 'formulare osservazioni e rilievi al Presidente dell'Istat, il quale provvede a fornire i necessari chiarimenti entro trenta giorni'; if the answers are not sufficient it reports to the President of the Council of Ministers. Oversight of the quality of official statistics, not management of Istat, so `related-to`."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: IT-GARANTE
    source: fact
    evidence: "Article 12(1) and (3) of Legislative Decree 322/1989 as quoted on the Commission's 'Normativa' page (read directly 2026-12-09): COGIS contributes to compliance with statistical confidentiality and personal-data protection rules, 'garantendo al Presidente dell'Istat e al Garante per la protezione dei dati personali la più ampia collaborazione, ove richiesta', and is heard on the codes of conduct for processing personal data in the national statistical system."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Commissione per la garanzia della qualità dell'informazione statistica"
    url: "https://presidenza.governo.it/COGIS/"
    publisher: "Presidenza del Consiglio dei Ministri"
    accessed: "2026-12-09"
  - title: "COGIS — Normativa (Article 12 of Legislative Decree 322/1989, as amended)"
    url: "https://presidenza.governo.it/COGIS/cogis_normativa.html"
    publisher: "Presidenza del Consiglio dei Ministri"
    accessed: "2026-12-09"
  - title: "COGIS — Composizione della Commissione"
    url: "https://presidenza.governo.it/COGIS/cogis_composizione.html"
    publisher: "Presidenza del Consiglio dei Ministri"
    accessed: "2026-12-09"
---

# Commissione per la garanzia della qualità dell'informazione statistica (COGIS)

## Description

COGIS is Italy's oversight body for the quality of official statistics: the layer that the UK's Office for
Statistics Regulation, France's Autorité de la statistique publique and the EU's [[EU-ESGAB]] occupy elsewhere. Its
legal basis is **Article 12 of Legislative Decree 322 of 6 September 1989**, "Norme sul Sistema statistico nazionale
e sulla riorganizzazione dell'Istituto nazionale di statistica", as amended by Article 3(6) of Decree-Law 179 of
18 October 2012 (converted by Law 221 of 17 December 2012), which gave it its present name. The Commission's own
pages at the Presidency of the Council of Ministers quote the article in full; they were read directly on
2026-12-09.

Under Article 12(1) it:

- watches over the impartiality, completeness and quality of the statistical information produced by the national
  statistical system (Sistan), and its conformity with EU and international regulations, directives and
  recommendations;
- contributes to compliance with statistical confidentiality and personal-data protection, cooperating with the
  President of [[IT-ISTAT]] and the [[IT-GARANTE]];
- gives an opinion on the National Statistical Programme;
- writes an annual report, attached to the report the President of the Council of Ministers sends to Parliament.

It may address observations to Istat's President, who must answer within thirty days; if the answer is not
sufficient, the Commission reports to the President of the Council of Ministers (Article 12(2)). It is heard on the
codes of conduct for processing personal data in the national statistical system (Article 12(3)).

## Composition

Five members, appointed by decree of the President of the Republic on the proposal of the President of the Council
of Ministers, chosen among full professors in statistics, economics and related fields, directors of statistical
institutes outside the national statistical system, or senior public officials who do not head an office of that
system; citizens of other EU countries may be appointed. Five-year terms, not renewable; the members elect the
chair. The Commission adopted internal rules of procedure on 14 December 2015.

## Why `advisory`

The Commission watches, gives opinions and reports; it cannot impose. The Atlas's `regulatory` role is kept for
bodies with enforcement powers, so `advisory` is used, as for [[EU-ESGAB]].

## Not researched

- The decree's own text on Normattiva (the connection failed on 2026-12-09), so the decree itself is not an entity
  and no `governed-by` edge is drawn; the start date of the original commission of 1989 is not given.
- The annual reports and opinions (the "Rapporti annuali" and "Pareri" pages), and the 2015 internal rules.
