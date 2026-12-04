---
id: PL-E-ZDROWIE-P1
type: platform
name: "e-zdrowie (P1)"
alternative_names:
  - "P1"
  - "system e-zdrowie"
  - "Platforma P1"
description: >
  The flagship system of Poland's Centrum e-Zdrowia, which the Centre calls the basis of the digital ecosystem of medical services. It was
  built in the EU co-funded project "Elektroniczna Platforma Gromadzenia, Analizy i Udostępniania zasobów cyfrowych o Zdarzeniach
  Medycznych (P1)", run since 2007 in phases, and the platform of that name is set up by Article 7 of the 2011 Act on the information
  system in health care.

level: national
country: PL
region: null

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations:
  - PL-CEZ

related_entities:
  - PL
  - PL-CEZ
relationships:
  - type: governed-by
    target: PL-USTAWA-SIOZ-2011
    source: fact
    evidence: "The Act's consolidated text (Dz.U. 2026 poz. 1304, read directly 2026-12-04), Article 7(1): 'Elektroniczna Platforma Gromadzenia, Analizy i Udostępnienia Zasobów Cyfrowych o Zdarzeniach Medycznych jest systemem teleinformatycznym, który umożliwia w szczególności: 1) dostęp usługobiorców do informacji o udzielonych i planowanych świadczeniach opieki zdrowotnej'; Centrum e-Zdrowia's P1 page (read directly 2026-12-04): the system was built in the project 'Elektroniczna Platforma Gromadzenia, Analizy i Udostępniania zasobów cyfrowych o Zdarzeniach Medycznych (P1)'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: maintained-by
    target: PL-CEZ
    source: fact
    evidence: "Centrum e-Zdrowia's 'O nas' page (read directly 2026-12-04): 'Zarządzamy ponad 50 centralnymi systemami IT, w tym systemem e-zdrowie (P1)'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: owned-by
    target: PL-CEZ
    source: fact
    evidence: "Centrum e-Zdrowia's home page (read directly 2026-11-01): 'Flagowym produktem Centrum e-Zdrowia jest system e-zdrowie (P1)'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: applies-in
    target: PL
    source: fact
    evidence: "The page describes P1 as the basis of the digital ecosystem of medical services in Poland, with access for patients, medical staff and public administration; the scope is inferred from the Centre's national role, so medium confidence."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "System e-zdrowie (P1) — Centrum e-Zdrowia"
    url: "https://cez.gov.pl/pl/nasze-produkty/e-zdrowie-p1"
    publisher: "Centrum e-Zdrowia"
    accessed: "2026-12-04"
    note: "Read directly: the project name, phases (2007-2015, 2016-2022, phase 3 under way) and EU co-funding."
  - title: "Ustawa o systemie informacji w ochronie zdrowia, tekst jednolity (Dz.U. 2026 poz. 1304)"
    url: "https://api.sejm.gov.pl/eli/acts/DU/2026/1304/text.pdf"
    publisher: "Dziennik Ustaw (Kancelaria Sejmu)"
    accessed: "2026-12-04"
  - title: "Centrum e-Zdrowia — home page"
    url: "https://www.cez.gov.pl/en"
    publisher: "Centrum e-Zdrowia"
    accessed: "2026-11-01"
---

# e-zdrowie (P1)

> **Created 2026-11-01** (roadmap #460) from one sentence on the Centre's home page. **Re-checked 2026-12-04:** its
> legal basis, the Act on the information system in health care ([[PL-USTAWA-SIOZ-2011]], Article 7), and the
> Centre's own P1 page were read. Its launch date and its modules (e-prescription, e-referral and others) were not,
> so none is recorded.

## What the page says

"Flagowym produktem Centrum e-Zdrowia jest system e-zdrowie (P1), który stanowi podstawę cyfrowego ekosystemu usług medycznych." The Centre's products "wspierają procesy leczenia i profilaktyki oraz wspomagają administrację państwową w podejmowaniu decyzji inwestycyjnych w zakresie ochrony zdrowia w Polsce" (support treatment and prevention and help the state administration in investment decisions on health protection).

## Relationships

`owned-by` and `maintained-by` [[PL-CEZ]]; `governed-by` [[PL-USTAWA-SIOZ-2011]]; `applies-in` Poland (medium).

The Centre's P1 page says the system was built in the EU co-funded project "Elektroniczna Platforma Gromadzenia, Analizy
i Udostępniania zasobów cyfrowych o Zdarzeniach Medycznych (P1)", "realizowany od 2007 roku": phase 1 in 2007-2015,
phase 2 in 2016-2022, phase 3 now under way. Article 7 of the 2011 Act sets up the platform of that name.

## Sources

Listed in frontmatter, read directly.
