---
id: ES-BANCO-DE-ESPANA
type: organisation
name: "Banco de España"
alternative_names:
  - "Bank of Spain"
  - "BdE"
description: >
  Spain's central bank, a public-law entity with its own legal personality that acts autonomously from the State's
  General Administration (Ley 13/1994 de Autonomía del Banco de España, Article 1). As part of the European System of
  Central Banks it takes part in the euro area's monetary policy and promotes the smooth operation of the payment
  system; under national law it also promotes the stability of the financial system and of national payment
  systems, and compiles and publishes the statistics related to its functions (Article 7). Real Decreto-ley 19/2018
  gives it the authorisation of payment institutions (Article 11.2).

level: national
country: ES
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
organisation_role: regulatory

start_date: null
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-FINANCE
organisations: []
related_entities:
  - ES
  - ES-RDL-19-2018
  - EU-PSD2
relationships:
  - type: part-of
    target: ES
    source: fact
    evidence: "Ley 13/1994 de Autonomía del Banco de España, consolidated text on the BOE, read directly 2026-11-28, Article 1.1: 'El Banco de España es una entidad de Derecho público con personalidad jurídica propia y plena capacidad pública y privada. En el desarrollo de su actividad y para el cumplimiento de sus fines actuará con autonomía respecto a la Administración General del Estado'. A public-law entity of the Spanish state, autonomous from the government: anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1994-06-03
    valid_until: null
  - type: governed-by
    target: ES-RDL-19-2018
    source: fact
    evidence: "Real Decreto-ley 19/2018, consolidated text on the BOE, read directly 2026-11-28, Article 11.2: 'Corresponderá al Banco de España, previo informe del Servicio ejecutivo de la Comisión de prevención del blanqueo de capitales e infracciones monetarias en los aspectos de su competencia, autorizar la creación de las entidades de pago.' The Bank's authorisation of payment institutions is governed by the decree-law (roadmap #770)."
    confidence: high
    valid_from: 2018-11-25
    valid_until: null

sources:
  - title: "Ley 13/1994, de 1 de junio, de Autonomía del Banco de España (texto consolidado)"
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-12553"
    publisher: "Agencia Estatal Boletín Oficial del Estado"
    accessed: "2026-11-28"
    note: "Read directly: Article 1 (nature), Article 7 (functions). The page gives BOE no. 131 of 2 June 1994 and entry into force on 3 June 1994; the consolidated text's last update was published on 30 December 2014. The BOE notes that the consolidated text has no legal value."
  - title: "Real Decreto-ley 19/2018, de 23 de noviembre, de servicios de pago y otras medidas urgentes en materia financiera"
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16036"
    publisher: "Agencia Estatal Boletín Oficial del Estado"
    accessed: "2026-11-28"
    note: "Read directly: Article 11.2."
---

# Banco de España

> **Created 2026-11-28** (roadmap #770), so that Real Decreto-ley 19/2018 has the body its own text names. Both
> sources are the BOE's consolidated texts, read directly. The Bank's founding history and its supervisory role over
> credit institutions are not described, because neither was read; `start_date` is left unset for the same reason.

## What the law says

- **Nature (Ley 13/1994, Article 1.1):** a public-law entity with its own legal personality, acting with autonomy
  from the State's General Administration. Its private-law regime and its administrative powers are set out in
  Article 1.2.
- **Within the European System of Central Banks (Article 7.3):** it takes part in defining and carrying out the
  Community's monetary policy, foreign-exchange operations, holding and managing official reserves, promoting the
  smooth operation of the payment system and issuing banknotes.
- **National functions (Article 7.5):** among others, promoting the smooth operation and stability of the
  financial system and of national payment systems; advising the government; and "elaborar y publicar las
  estadísticas relacionadas con sus funciones y asistir al BCE en la recopilación de la información estadística
  necesaria para el cumplimiento de las funciones del SEBC".
- **Payment institutions (Real Decreto-ley 19/2018, Article 11.2):** it authorises their creation, after a report
  from the executive service of the anti-money-laundering commission.

## Relationships

Part of [[ES]]; `governed-by` [[ES-RDL-19-2018]] for authorising payment institutions. The decree-law implements
[[EU-PSD2]]. The European Central Bank and the European System of Central Banks are not Atlas entities, so the
Bank's place in them is told here rather than drawn.
