---
id: HR-ZAKON-KIBERNETICKA-SIGURNOST-2024
type: act
name: "Zakon o kibernetičkoj sigurnosti (NN 14/2024)"
name_en: "Cybersecurity Act (Croatia)"
alternative_names:
  - "Cybersecurity Act (Croatia)"
  - "NN 14/2024"
description: >
  Croatia's Cybersecurity Act, adopted by the Croatian Parliament on 26 January 2024 and
  published in Narodne novine 14/2024 on 7 February 2024. It transposes the NIS 2
  Directive (Article 3), sets criteria for essential and important entities and their
  cybersecurity requirements, and makes the Sigurnosno-obavještajna agencija (SOA) the
  central state body for cybersecurity, with a National Cyber Security Centre inside
  it.

level: national
country: "HR"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-CYBERSECURITY
organisations:
  - HR-SOA
relationships:
  - type: applies-in
    target: HR
    source: fact
    evidence: "Read 2026-12-19 in Narodne novine (NN 14/2024, item 254): 'Proglašavam Zakon o kibernetičkoj sigurnosti, koji je Hrvatski sabor donio na sjednici 26. siječnja 2024'; Article 116, 'Ovaj Zakon stupa na snagu osmoga dana od dana objave u »Narodnim novinama«'. An act of the Croatian Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "Zakon o kibernetičkoj sigurnosti, Article 3, read 2026-12-19 in Narodne novine 14/2024: 'Ovim se Zakonom u hrvatsko zakonodavstvo preuzima Direktiva (EU) 2022/2555 ... (Direktiva NIS2)'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Zakon o kibernetičkoj sigurnosti, NN 14/2024"
    url: "https://narodne-novine.nn.hr/clanci/sluzbeni/2024_02_14_254.html"
    publisher: "Narodne novine d.d. (official gazette of the Republic of Croatia)"
    accessed: "2026-12-19"
---

# Zakon o kibernetičkoj sigurnosti

> **Read 2026-12-19** in Narodne novine 14/2024: the promulgation decision, Articles 1, 3, 4 (definitions 27, 28, 49–51), 61–63 and 116. Later amendments, if any, were not checked.

## Notes

- **Entry into force (Article 116):** the eighth day after publication in Narodne novine; the gazette lists the issue as NN 14/2024 (7.2.2024.). The exact date was not stated in the text read, so `start_date` is empty.
- **Central bodies (Article 4):** the central state body for cybersecurity is the Sigurnosno-obavještajna agencija ([[HR-SOA]], point 50); for information security, the Office of the National Security Council (point 49); for technical areas of information security, the Information Systems Security Bureau (point 51). Only SOA is in the Atlas.
- **National Cyber Security Centre (Article 63):** set up within SOA to carry out the tasks of Articles 59, 61 and 62, including those of the single point of contact.
- **Other competent authorities (Article 4, point 28):** the regulator for network activities and the state administration bodies for the digital society and for science and education, alongside the Croatian National Bank, the financial services supervisor and the civil aviation agency under special laws (point 27).
