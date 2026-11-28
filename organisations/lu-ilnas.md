---
id: LU-ILNAS
type: organisation
name: Institut luxembourgeois de la normalisation, de l'accréditation, de la sécurité et qualité des produits et services
name_en: "Luxembourg Institute for Standardization and Accreditation"
alternative_names:
  - ILNAS
  - Luxembourg Institute for Standardization and Accreditation
description: >
  Luxembourg's national standards body, accreditation body and product safety
  authority in a single institute, a public administration under the
  authority of the Minister of the Economy. It represents Luxembourg in
  three European standardisation organisations (CEN, CENELEC, ETSI) and
  three international ones (ISO, IEC and the ITU).

level: national
country: LU
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-CEN
  - EU-CENELEC
  - EU-ETSI
  - INTL-ISO
  - INTL-IEC
  - UN-ITU
relationships:
  - type: participates-in
    target: EU-CEN
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25): 'L'ILNAS représente le Luxembourg au sein des trois organisations Européennes de normalisation suivantes' (ILNAS represents Luxembourg within the following three European standardisation organisations), naming 'Le Comité Européen de Normalisation (CEN)' first. Re-checked 2026-11-28 on CEN's own member list (https://standards.cencenelec.eu/dyn/www/f?p=CEN:5), read directly: 'ILNAS | Luxembourg | Organisme Luxembourgeois de Normalisation'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-CENELEC
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25), same passage as the CEN edge above: '...complété dans son action par le Comité Européen de Normalisation Electrotechnique (CENELEC)' (CEN is complemented in its action by CENELEC), named as the second of ILNAS's three European memberships. Re-checked 2026-11-28 on CENELEC's own member list (https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5), read directly: 'ILNAS | Luxembourg | Organisme Luxembourgeois de Normalisation'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-ETSI
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25), same passage: 'L'Institut Européen des Normes de Télécommunication (ETSI)', named as the third of ILNAS's three European memberships."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: participates-in
    target: INTL-ISO
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25): 'L'ILNAS représente le Luxembourg au sein des trois organisations internationales de normalisation suivantes' (ILNAS represents Luxembourg within the following three international standardisation organisations), naming 'L'Organisation Internationale de Normalisation (ISO)' first. Corroborated from ISO's own side 2026-09-27: `iso.org/member/1776.html` itself remains genuinely bot-walled, but committee.iso.org/iso/home/about/iso_members.htm — a different, reachable iso.org subdomain (the workaround documented in discovery/unresolved.md row #220) — lists 'Luxembourg ILNAS Member body' with 176 TC and 3 PDC participations, confirming full voting membership directly from ISO's own listing. Re-checked 2026-11-28 on ISO's own member list (https://committee.iso.org/iso/home/about/iso_members.htm), read directly: 'Luxembourg | ILNAS | Member body'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: INTL-IEC
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25), same passage as the ISO edge above: 'La Commission Electrotechnique Internationale (IEC)', named as the second of ILNAS's three international memberships."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: participates-in
    target: UN-ITU
    source: fact
    evidence: "Confirmed verbatim by reading portail-qualite.public.lu's own 'Découvrir la normalisation' page directly (2026-08-25), same passage: 'L'Union Internationale des Télécommunications (ITU)', named as the third of ILNAS's three international memberships — a membership this entity did not previously carry. Makes ILNAS the only national standards body in the Atlas with six memberships rather than the five that made it 'joint most connected' with GB-BSI."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "CENELEC Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
  - title: "CEN Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CEN:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
  - title: "Découvrir la normalisation — Portail de la Qualité"
    url: "https://portail-qualite.public.lu/fr/normes-normalisation/decouvrir-normalisation.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg (ILNAS)"
    accessed: "2026-08-25"
  - title: "L'ILNAS — Portail de la Qualité"
    url: "https://ilnas.gouvernement.lu/en.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg"
    accessed: "2026-08-25"
  - title: "ISO — ILNAS"
    url: "https://www.iso.org/member/1776.html"
    publisher: "International Organization for Standardization (ISO)"
  - title: "ISO — Members"
    url: "https://committee.iso.org/iso/home/about/iso_members.htm"
    publisher: "International Organization for Standardization (ISO)"
    accessed: "2026-09-27"
    note: "A different, reachable iso.org subdomain, found this pass, substituting for the still-bot-walled iso.org/member/1776.html page above — the workaround documented in discovery/unresolved.md row #220. Its member table lists Luxembourg/ILNAS as a full voting 'Member body' with 176 TC and 3 PDC participations."
  - title: "L'accréditation, de quoi s'agit-il? (FAQ) — OLAS"
    url: "https://portail-qualite.public.lu/fr/accreditation-notification/faq.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg (Portail Qualité / OLAS)"
    accessed: "2026-09-05"
---

# Institut luxembourgeois de la normalisation, de l'accréditation, de la sécurité et qualité des produits et services

> **Verified 2026-08-25, and the count changed.** All three cited pages
> were read directly. ILNAS's own "Découvrir la normalisation" page
> states plainly that it represents Luxembourg in three European and
> three international standardisation organisations — and the third
> international one is the **ITU**, a membership this entity did not
> previously carry. ILNAS is no longer tied with [[GB-BSI]] at five; it
> now has six, the most of any national standards body in the Atlas.
>
> **Updated 2026-09-05**: OLAS, ILNAS's accreditation function, is now
> described from the Portail Qualité's own FAQ, closing the
> previously-flagged "two-thirds of what the institute does" gap.
>
> **Closed 2026-09-27**: `iso.org/member/1776.html` itself remains
> bot-walled, but `committee.iso.org` — a different, reachable `iso.org`
> subdomain found this pass (`discovery/unresolved.md` row #220) —
> corroborates ILNAS's ISO membership directly from ISO's own listing.
> `confidence` on the ISO edge raised medium→high; 4 of 5 sources now
> read directly.

## Description

Confirmed by reading ilnas.gouvernement.lu directly (2026-08-25): "The
Luxembourg Institute of Standardisation, Accreditation, Safety and
Quality of Products and Services is a public administration under the
authority of the **Minister of the Economy**" (Lex Delles, at the time
of reading). ILNAS is Luxembourg's national standards body — and its
**accreditation body**, and its **product safety and quality**
authority. Three functions, one institute, and the name says all three.

## Six memberships: the most connected standards body in the Atlas

Confirmed verbatim by reading portail-qualite.public.lu's own "Découvrir
la normalisation" page directly (2026-08-25): "L'ILNAS représente le
Luxembourg au sein des trois organisations Européennes de normalisation
suivantes" (ILNAS represents Luxembourg within the following three
European standardisation organisations) — [[EU-CEN]], [[EU-CENELEC]] and
[[EU-ETSI]] — and, in the same page, "L'ILNAS représente le Luxembourg
au sein des trois organisations internationales de normalisation
suivantes" (... the following three international standardisation
organisations) — [[INTL-ISO]], [[INTL-IEC]] and, the finding this pass
adds, **[[UN-ITU]]**.

| Body | Country | Memberships |
|---|---|---:|
| **ILNAS** | **Luxembourg** | **6** |
| [[GB-BSI]] | United Kingdom | 5 |
| [[PT-IPQ]] | Portugal | 3 |
| [[DE-DIN]] | Germany | 2 |
| [[BE-NBN]], [[FR-AFNOR]], [[ES-UNE]], [[PL-PKN]], [[IE-NSAI]] | | 2 |
| [[NL-NEN]] | Netherlands | 1 |

Before this pass, the Atlas recorded ILNAS and [[GB-BSI]] as jointly
"the most connective" national standards bodies, each with five
memberships. Reading ILNAS's own page directly breaks the tie: ITU
membership is not something [[GB-BSI]]'s own entity carries either (its
five are the same set — ISO, IEC, CEN, CENELEC, ETSI), so this is a
genuine new fact about Luxembourg specifically, not an artefact of
uneven sourcing between the two.

Note the caveat that still applies to the whole column: several of these
bodies almost certainly hold more memberships than the Atlas records.
The numbers are what is **sourced**, not what is true.

## The accreditation function, described 2026-09-05

Confirmed by reading portail-qualite.public.lu's own accreditation FAQ
directly: **OLAS** (Office Luxembourgeois d'Accréditation et de
Surveillance), Luxembourg's national accreditation authority, is "une
initiative de l'ILNAS" (an ILNAS initiative) — not a separate legal
body, physically located at ILNAS's own offices in Belvaux. OLAS
accredits conformity-assessment bodies (laboratories, inspection
bodies, certification organisations) and represents Luxembourg to the
European (EA) and international (IAF, ILAC) accreditation networks.

The legal framework, also read directly: **Regulation (EC) No 765/2008**
sets EU-wide accreditation and market-surveillance requirements; at
national level, the **Law of 4 July 2014** reorganising ILNAS and a
**Grand Ducal Regulation of 12 April 2016** implementing its Articles 3,
5 and 7 give OLAS's activity its domestic legal basis. Neither
Regulation 765/2008 nor the 2014 law is created as a separate Atlas
entity — OLAS itself is not modelled as a distinct organisation, since
the source is explicit that it is an ILNAS initiative rather than a
body with its own legal personality, matching this Atlas's threshold
for not creating thin entities.

## Not modelled

- Any **Luxembourg standard**. That is still true of all ten national
  standards bodies in the Atlas.
- Any **ITU standard or activity** ILNAS is involved in specifically —
  the source confirms membership, not participation in any named work.
- ILNAS's precise **founding date**: one secondary source gives 1 June
  2008 for when it "started its activities," but the 2014 law is
  described as *reorganising* rather than founding ILNAS, so which date
  (if either) belongs in `start_date` was not resolved this pass.

## Relationships

- `participates-in` [[EU-CEN]], [[EU-CENELEC]], [[EU-ETSI]], [[INTL-ISO]]
  (`confidence: high`, corroborated 2026-09-27 via `committee.iso.org`),
  [[INTL-IEC]] and [[UN-ITU]].

## Sources

Listed in frontmatter. **4 of 5 now read directly.**
`portail-qualite.public.lu` and `ilnas.gouvernement.lu` (2026-08-25
pass); the accreditation FAQ (2026-09-05); and, closing part of this
file 2026-09-27, `committee.iso.org`'s own member table, corroborating
ILNAS's ISO membership. `iso.org/member/1776.html` itself remains
genuinely bot-walled (403) even with an honest User-Agent.
