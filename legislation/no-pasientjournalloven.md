---
id: NO-PASIENTJOURNALLOVEN
type: act
rank: ordinary
name: "Lov om behandling av helseopplysninger ved ytelse av helsehjelp (pasientjournalloven)"
name_en: "Patient Records Act (Norway)"
alternative_names:
  - "Patient Records Act (Norway)"
  - "LOV-2014-06-20-42"
  - "Pasientjournalloven"
description: >
  Norway's Patient Records Act (LOV-2014-06-20-42), in force since 1 January 2015. It governs the processing of health
  data when health care is given, so that relevant information is quickly available to health personnel while the
  privacy of patients is protected. Section 13 provides for the national summary care record (nasjonal kjernejournal): a central,
  cross-organisation register with a limited set of health data needed for safe care, which patients may object to,
  and which health personnel may access with the patient's consent. The GDPR and the Personal Data Act apply unless
  the act provides otherwise.

level: national
country: "NO"
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2015-01-01
end_date: null
last_verified: "2026-12-21"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
related_entities:
  - NO-PERSONOPPLYSNINGSLOVEN
  - NO-HELSEREGISTERLOVEN
relationships:
  - type: applies-in
    target: "NO"
    source: fact
    evidence: "Read 2026-12-21 on Lovdata: 'Dato LOV-2014-06-20-42 Departement Helse- og omsorgsdepartementet', 'Ikrafttredelse 01.01.2015', last amended by 'LOV-2026-01-23-1 fra 01.07.2026'. A Norwegian act. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2015-01-01
    valid_until: null
  - type: references
    target: NO-PERSONOPPLYSNINGSLOVEN
    source: fact
    evidence: "Pasientjournalloven, section 5, read 2026-12-21: 'Personvernforordningen og personopplysningsloven gjelder så langt ikke noe annet følger av loven her.' (wording from the amending act of 15 June 2018 no. 38)."
    confidence: high
    valid_from: 2018-07-20
    valid_until: null

identifiers:
  eli: "https://lovdata.no/eli/lov/2014/06/20/42"
sources:
  - title: "Lov om behandling av helseopplysninger ved ytelse av helsehjelp (pasientjournalloven), chapter 1"
    url: "https://lovdata.no/lov/2014-06-20-42/§1"
    publisher: "Lovdata"
    accessed: "2026-12-21"
  - title: "Pasientjournalloven, § 13 (national summary care record)"
    url: "https://lovdata.no/lov/2014-06-20-42/§13"
    publisher: "Lovdata"
    accessed: "2026-12-21"
---

# Pasientjournalloven (Norway)

> **Read 2026-12-21** on Lovdata, the current text: the record, sections 1, 5 and 13. The English renderings are the
> Atlas's own.

## What the source says

- **Record:** 'Ikrafttredelse 01.01.2015'; 'Kunngjort 20.06.2014'.
- **Section 1(a):** processing must give good-quality care 'ved at relevante og nødvendige opplysninger på en rask og
  effektiv måte blir tilgjengelige for helsepersonell, samtidig som vernet mot at opplysninger gis til uvedkommende
  ivaretas'.
- **Section 5:** the GDPR and [[NO-PERSONOPPLYSNINGSLOVEN]] apply unless the act provides otherwise.
- **Section 13 (national summary care record):** 'Nasjonal kjernejournal er et sentralt virksomhetsovergripende
  behandlingsrettet helseregister.' It holds 'et begrenset sett relevante helseopplysninger som er nødvendig for å yte
  forsvarlig helsehjelp'; 'Den registrerte har rett til å motsette seg at helseopplysninger behandles i registeret.'
- Its sister act on health registries is [[NO-HELSEREGISTERLOVEN]], dated
  the same day.

## Not read

- The other chapters (access rules, cooperation between providers); the summary care record regulation and the body
  that runs it.
