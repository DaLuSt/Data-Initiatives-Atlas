---
id: SE-FRA
type: organisation
name: "Försvarets radioanstalt (FRA)"
name_en: "National Defence Radio Establishment (Sweden)"
alternative_names:
  - "National Defence Radio Establishment (Sweden)"
  - "FRA"
description: >
  Sweden's National Defence Radio Establishment, under the Ministry of Defence. Under
  the Cybersecurity Ordinance (2025:1507) it is the single point of contact and the
  CSIRT under the NIS 2 Directive, and it houses the national cybersecurity centre,
  which is a national platform for cooperation and information exchange on
  cybersecurity (SFS 2025:237).

level: national
country: "SE"
region: EU

status: active
organisation_role: executive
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
relationships:
  - type: governed-by
    target: SE-CYBERSAKERHETSFORORDNING
    source: fact
    evidence: "SFS 2025:1507, read 2026-12-19 on data.riksdagen.se: § 23, 'Försvarets radioanstalt ska vara gemensam kontaktpunkt enligt artikel 8.3 i NIS 2-direktivet'; § 31, 'Försvarets radioanstalt ska vara enhet för hantering av it-säkerhetsincidenter (CSIRT-enhet)'. Both in the wording of Förordning (2026:623); covers FRA's NIS 2 roles only, not its signals-intelligence mandate."
    confidence: high
    valid_from: null
    valid_until: null
  - type: applies-in
    target: SE
    source: fact
    evidence: "SFS 2025:237 § 1, read 2026-12-19 on data.riksdagen.se: 'det nationella cybersäkerhetscenter som finns inom Försvarets radioanstalt'; a Swedish government agency under the Ministry of Defence (Försvarsdepartementet issues both ordinances). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Cybersäkerhetsförordning (2025:1507)"
    url: "https://data.riksdagen.se/dokument/sfs-2025-1507.text"
    publisher: "Sveriges riksdag (Riksdagens öppna data; source: Regeringskansliet / Lagrummet)"
    accessed: "2026-12-19"
  - title: "Förordning (2025:237) om det nationella cybersäkerhetscentret vid Försvarets radioanstalt"
    url: "https://data.riksdagen.se/dokument/sfs-2025-237.text"
    publisher: "Sveriges riksdag (Riksdagens öppna data; source: Regeringskansliet / Lagrummet)"
    accessed: "2026-12-19"
---

# Försvarets radioanstalt (FRA)

> **Read 2026-12-19** on data.riksdagen.se: §§ 23 and 31 of the Cybersecurity Ordinance (2025:1507) and §§ 1–3 of the ordinance on the national cybersecurity centre (2025:237). FRA's own instruction (2007:937) and fra.se were not read, so the start date is empty.

## Notes

- **National cybersecurity centre (SFS 2025:237):** inside FRA; under § 4 a of FRA's instruction its task is to develop and strengthen Sweden's ability to prevent, detect and handle hostile cyber threats and other IT incidents (§ 1); a national platform for cooperation and a contact point (§ 2).
- **NIS 2 roles:** single point of contact and CSIRT under [[SE-CYBERSAKERHETSFORORDNING]].
- Not to be confused with Sveriges utrikes underrättelsetjänst, a separate foreign intelligence agency whose instruction (SFS 2026:1633) applies from 1 January 2027 and names FRA as a partner.
