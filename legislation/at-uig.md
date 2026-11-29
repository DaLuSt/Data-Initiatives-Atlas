---
id: AT-UIG
type: act
name: "Umweltinformationsgesetz"
alternative_names:
  - "UIG"
  - "Umweltinformationsgesetz (Österreich)"
description: >
  Austria's federal act on access to information on the environment, BGBl.
  Nr. 495/1993, amended in 2005 (BGBl. I Nr. 6/2005) to implement Directive
  2003/4/EC. It guarantees the right of access to environmental information
  held by the bodies it obliges and promotes the systematic and
  comprehensive availability and dissemination of environmental information,
  preferably by electronic means. The Länder have their own environmental
  information acts for their own bodies.

level: national
country: AT
region: EU

status: active
rank: ordinary
confidence: high
coverage: low
verification: primary-source
start_date: 1993-07-01
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-ENVIRONMENT
organisations: []
related_entities:
  - AT
  - EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE
relationships:
  - type: applies-in
    target: AT
    source: fact
    evidence: "Confirmed by reading the consolidated federal text on RIS directly (2026-10-09): 'Bundesgesetz über den Zugang zu Informationen über die Umwelt (Umweltinformationsgesetz – UIG) StF: BGBl. Nr. 495/1993'. A federal act passed by the Nationalrat."
    confidence: high
    valid_from: null
    valid_until: null
  - type: implements-requirement-from
    target: EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE
    source: fact
    evidence: "Stated in the act's own § 19 'Bezugnahme auf Unionsrecht', read directly on RIS (2026-10-09): 'Durch dieses Bundesgesetz werden die Richtlinie 2003/4/EG über den Zugang der Öffentlichkeit zu Umweltinformationen und zur Aufhebung der Richtlinie 90/313/EWG des Rates ... CELEX-Nr. 32003L0004, und die Richtlinie 2012/18/EU ... umgesetzt'; the 2005 amendment (BGBl. I Nr. 6/2005) is annotated [CELEX-Nr.: 32003L0004]. EUR-Lex's list of national measures also names the 2004 amendment."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Umweltinformationsgesetz, § 18 (Inkrafttreten), original version, BGBl. Nr. 495/1993"
    url: "https://ogd.ris.bka.gv.at/Dokumente/Bundesnormen/NOR12136664/NOR12136664.html"
    publisher: "Bundeskanzleramt, Rechtsinformationssystem des Bundes (RIS), open-data service"
    accessed: "2026-11-28"
    note: "Read directly: '§ 18. (1) Dieses Bundesgesetz tritt mit Ausnahme des § 10 Abs. 2 mit 1. Juli 1993 in Kraft. § 10 Abs. 2 tritt mit 1. Jänner 1995 in Kraft.' Found through the RIS open-data API (data.bka.gv.at/ris/api/v2.6/Bundesrecht), whose metadata gives every original 1993 paragraph an Inkrafttretensdatum of 1993-07-01. www.ris.bka.gv.at itself answered 503."
  - title: "Bundesrecht konsolidiert: Umweltinformationsgesetz (UIG), Fassung vom 09.10.2026"
    url: "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10010766"
    publisher: "Rechtsinformationssystem des Bundes (RIS), Bundeskanzleramt"
    accessed: "2026-10-09"
  - title: "National transposition measures for Directive 2003/4/EC (Austria)"
    url: "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32003L0004"
    publisher: "EUR-Lex (Publications Office of the European Union)"
    accessed: "2026-10-09"
---

# Umweltinformationsgesetz (UIG)

> **Dated 2026-11-28** (roadmap #775): in force on **1 July 1993**, from § 18(1) of the act as first published
> (BGBl. Nr. 495/1993), read directly on the RIS open-data service: "Dieses Bundesgesetz tritt mit Ausnahme des § 10
> Abs. 2 mit 1. Juli 1993 in Kraft. § 10 Abs. 2 tritt mit 1. Jänner 1995 in Kraft."

> **Verified 2026-10-09.** The consolidated federal text on RIS (version of 9 October 2026) was read directly. No provision is marked *(Verfassungsbestimmung)*, so `rank` is `ordinary` by the Austrian basis in `metadata/rank-basis.md`. The date of entry into force is not recorded: the RIS text gives the promulgation reference, not a date.

## Description

Goal, § 1: "die Information der Öffentlichkeit über die Umwelt", by guaranteeing the right of access to environmental information held by the obliged bodies and promoting its systematic availability and dissemination, preferably electronically. Original act BGBl. Nr. 495/1993; amended, among others, by BGBl. I Nr. 6/2005 (for Directive 2003/4/EC), BGBl. I Nr. 95/2015 and BGBl. I Nr. 74/2018. EUR-Lex lists 15 Austrian measures for the Directive, mostly Länder acts; none of those is modelled.

## Which body (roadmap #770), 2026-11-29

The sources read put the duty to give access on each body the Act obliges and name no supervising body, so none is
linked.

## Relationships

Applies in [[AT]]; implements [[EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE]].
