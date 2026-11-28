---
id: ES-CLAVE
type: platform
name: Cl@ve
alternative_names:
  - Cl@ve PIN
  - Cl@ve Permanente
  - Cl@ve Firma
description: >
  Spanish common electronic identification system, allowing citizens to
  authenticate securely in their dealings with public administrations. It is
  described as the most widespread such system in Spanish public
  administrations. Agreed-key systems are based on a username and password
  and require prior registration that guarantees the person's identity;
  registration can be completed remotely or in person at offices performing
  registration functions for the platform. Cl@ve identifies but does not
  sign; a separate Cl@ve Firma allows document signing and is available for
  a small number of procedures.

level: national
country: ES
region: EU

status: active
confidence: high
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
  - ES
  - EU-EIDAS
  - EU-EIDAS2
  - FR-FRANCECONNECT
  - DE-BUNDID
  - ES-DNIE
  - ES-ORDEN-PRE-1838-2014
relationships:
  - type: applies-in
    target: ES
    source: fact
    evidence: "Confirmed by reading administracion.gob.es directly (2026-08-27): 'El sistema más extendido en las Administraciones Públicas es Cl@ve' (the most widespread system in Spanish public administrations is Cl@ve). Anchor edge under metadata/relationship-types.md §2.3, added 2026-09-06 to replace the removed implements-requirement-from edge to EU-EIDAS — see 'The eIDAS edge is removed, not weakened' below."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: ES-ORDEN-PRE-1838-2014
    source: fact
    evidence: "CLOSES PART OF A PREVIOUSLY-FLAGGED GAP. Confirmed by reading the BOE's own text of Orden PRE/1838/2014 directly (2026-09-06): the order publishes the Council of Ministers agreement of 19 September 2014 approving Cl@ve as the common platform of the State Public Administrative Sector for identification, authentication and electronic signature by agreed keys, under Article 13.2.c) of Ley 11/2007."
    confidence: high
    valid_from: 2014-10-10
    valid_until: null

sources:
  - title: "Cl@ve — Sistema Cl@ve: qué es y cómo funciona"
    url: "https://clave.gob.es/en"
    publisher: "Cl@ve — Gobierno de España"
    accessed: "2026-08-27"
  - title: "Identificación Electrónica — Trámites y Servicios Electrónicos"
    url: "https://administracion.gob.es/pag_Home/Tramites/Identificacion-electronica.html"
    publisher: "Punto de Acceso General (administracion.gob.es)"
    accessed: "2026-08-27"
  - title: "Identidad digital en las AA.PP. — Ciudadanos"
    url: "https://firmaelectronica.gob.es/en/ciudadanos/cosas-deberias-saber/identidad-digital-aapp"
    publisher: "Portal de Firma Electrónica — Gobierno de España"
    accessed: "2026-08-27"
  - title: "Información general sobre el sistema de identificación Cl@ve"
    url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/firma-digital-sistema-clave-pin-tecnica/informacion-general-sobre-sistema-identificacion-pin.html"
    publisher: "Agencia Tributaria"
  - title: "¿Que es eIDAS? — Red SARA"
    url: "https://eidas.redsara.es/EidasHome/queEs.jsp"
    publisher: "Red SARA"
    accessed: "2026-08-27"
  - title: "The eIDAS Regulation in Spain"
    url: "https://www.viafirma.com/en/eidas-spain/"
    publisher: "Viafirma"
    accessed: "2026-08-27"
  - title: "eID4Spain2020 — Scope and objectives (currently HTTP 503)"
    url: "https://cef.uv.es/eid4spain2020/"
    publisher: "Universitat de València"
  - title: "Overview of pre-notified and notified eID schemes under eIDAS"
    url: "https://ec.europa.eu/digital-building-blocks/sites/display/EIDCOMMUNITY/Overview+of+pre-notified+and+notified+eID+schemes+under+eIDAS"
    publisher: "European Commission — eID User Community, Digital Building Blocks"
    accessed: "2026-09-06"
  - title: "Orden PRE/1838/2014, de 8 de octubre"
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2014-10264"
    publisher: "Boletín Oficial del Estado (BOE)"
    accessed: "2026-09-06"
  - title: "Cl@ve PIN — ¿Qué es Cl@ve PIN?"
    url: "https://clave.gob.es/clave-pin/que-es"
    publisher: "Cl@ve — Gobierno de España"
    accessed: "2026-09-13"
  - title: "Cl@ve Permanente — ¿Qué es Cl@ve Permanente?"
    url: "https://clave.gob.es/clave-permanente/que-es"
    publisher: "Cl@ve — Gobierno de España"
    accessed: "2026-09-13"
  - title: "Cartera Digital Beta, la aplicación que incluye el sistema de verificación de la mayoría de edad en el acceso a contenidos para adultos, estará disponible al final del verano"
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/Paginas/2024/010724-cartera-digital-beta.aspx"
    publisher: "La Moncloa — Gobierno de España"
    accessed: "2026-09-13"
---

# Cl@ve

> **Corrected 2026-11-28** (roadmap #775): dates move from 2014-10-09 to 2014-10-10, the day the governing instrument entered into force according to the BOE (see that entity).

> **Verified 2026-08-27.** Two of the three specific citations behind
> the entity's one relationship — eidas.redsara.es and viafirma.com —
> were found (the correct viafirma URL, via search) and read directly
> this pass; `cef.uv.es` remains persistently unavailable (HTTP 503).
> That is a majority of the entity's now six total sources. Reading them
> did not confirm the specific claim previously carried — that
> administrations integrate with the eIDAS node "through Cl@ve" — so
> `confidence: low` on that edge stood, at the time, for a different,
> more precise reason: not "unread" but "read, and not stated."
>
> **Updated 2026-09-06: the eIDAS edge is removed, not weakened.** The
> European Commission's own eID notification table, read directly,
> settles the question this entity had left open — Spain's eIDAS-notified
> scheme is the DNIe, now its own entity, [[ES-DNIE]], and Cl@ve does not
> appear in the Commission's table at all. See "The eIDAS edge is
> removed, not weakened" below.
>
> **Also closed 2026-09-06: operator and legal basis.** The BOE's own
> text of Orden PRE/1838/2014, read directly, names both — see "Operator
> and legal basis, closed 2026-09-06" below.
>
> **Closed 2026-09-13: PIN/Permanente distinction and wallet status.**
> clave.gob.es's own pages and a La Moncloa press release, all read
> directly, close the remainder of `discovery/unresolved.md` row #94 —
> see below.

## Description

Cl@ve is Spain's **common electronic identification system** for citizens
dealing with public administrations, confirmed by reading
administracion.gob.es directly: "El sistema más extendido en las
Administraciones Públicas es Cl@ve" (the most widespread system in
Spanish public administrations).

It works on **agreed keys** — username and password — with **prior
registration** that must guarantee the person's identity. Confirmed by
reading clave.gob.es directly, registration can be completed via **video
call, invitation letter, in person, or with an existing electronic
certificate** — more specific than "remotely or in person," this
entity's previous description.

**Cl@ve identifies; it does not sign.** A separate **Cl@ve Firma** allows
document signing, and the sources say it can be used in only a small number
of procedures at present. For signing generally, an electronic certificate
or the electronic DNI is used, and a certificate-based signature has the
same validity as a handwritten one.

## Three countries, three national identity architectures

The Atlas now holds three national digital identity systems, and the third
does not fit the axis the first two defined:

| | Spain | France | Germany |
|---|---|---|---|
| Entity | **Cl@ve** | [[FR-FRANCECONNECT]] | [[DE-BUNDID]] |
| Model | **agreed keys issued by the state**, plus certificates and the electronic DNI | identity **federation** — reuse an existing account | a **central citizen account** |
| Providers | the state | multiple, including private | the state |
| Signing | **separate** — Cl@ve Firma, few procedures | — | — |

[[FR-FRANCECONNECT]] recorded France and Germany as *"opposite means to the
same goal"* — brokering versus issuing. Spain does neither: it operates a
**credential scheme** alongside a certificate infrastructure, and treats
identification and signature as **separate problems with separate systems**.

That separation is the distinctive part. Neither the French nor the German
entity records signature capability as a distinct question at all.

**No relationship between the three is asserted.** Three national solutions
to a shared problem is still not a relationship.

## The eIDAS edge is removed, not weakened

The prior pass left `implements-requirement-from` → [[EU-EIDAS]] on this
entity at `confidence: low`, with two sources read directly that neither
confirmed nor denied the specific claim. The European Commission's own
eID User Community page, read directly this pass (2026-09-06),
'Overview of pre-notified and notified eID schemes under eIDAS'
(ec.europa.eu/digital-building-blocks), settles it: its **only Spanish
entry** is "Documento Nacional de Identidad electrónico (DNIe)," at
assurance level **High**, notified **7 November 2018** (OJEU 2018/C
401/08). **Cl@ve does not appear in the table at all.**

That is no longer "read, and not stated" — it is read, and stated
otherwise. The edge is removed from this entity rather than kept at a
still-lower confidence, and recorded instead on a new entity,
[[ES-DNIE]], which carries it at `confidence: high`. This is the same
call [[FR-LOI-VALTER]] makes for France's Open Data Directive question:
a documented negative is the finding, not a gap to keep flagging at
diminishing confidence.

Nor is anything asserted to [[EU-EIDAS2]] or [[EU-EUDI-WALLET]], which
require every member state to offer a European Digital Identity Wallet
by the end of 2026 — a separate, still-unsourced obligation.

## Operator and legal basis, closed 2026-09-06

**Closes part of a gap flagged across several re-verification passes.**
The BOE's own text of Orden PRE/1838/2014, read directly, now supplies
both: Cl@ve was approved by a **Council of Ministers agreement of 19
September 2014**, under Article 13.2.c) of Ley 11/2007, and its
responsible operator is the **Dirección de Tecnologías de la Información
y las Comunicaciones**, with the Agencia Estatal de Administración
Tributaria, the Gerencia de Informática de la Seguridad Social, the
Dirección General de la Policía and the FNMT-RCM sharing responsibility
for registration, identification, authentication and signature
respectively. See [[ES-ORDEN-PRE-1838-2014]], the new entity for the
order itself.

What is now established beyond that: registration channels (video call,
invitation letter, in-person, existing certificate) and a fourth named
variant, **Cl@ve Móvil**, alongside PIN, Permanente and Firma — confirmed
by reading administracion.gob.es directly, which did not previously
appear in this entity's description.

**Still open**: Cl@ve's user numbers.

## PIN vs. Permanente, and the wallet status, closed 2026-09-13

**Closes the remainder of `discovery/unresolved.md` row #94.** Both
questions the prior pass could confirm only via WebSearch synthesis are
now independently confirmed by directly-read government pages.

Confirmed by reading clave.gob.es's own "¿Qué es Cl@ve PIN?" and "¿Qué
es Cl@ve Permanente?" pages directly: **Cl@ve PIN** is "una forma de
realizar trámites por Internet con una validez limitada en el tiempo y
que se puede renovar" (a way to carry out procedures online with
time-limited, renewable validity), combining a user-chosen code with a
PIN sent via the Cl@ve PIN app or SMS — suited to occasional use.
**Cl@ve Permanente** is designed "para las personas que necesitan
acceder de forma habitual a los servicios electrónicos de la
Administración" (for people who need to access the Administration's
electronic services regularly), using the DNI/NIE plus a password set
at activation, reinforced for higher-security procedures by an SMS
one-time code.

Confirmed by reading La Moncloa's own press release directly
(lamoncloa.gob.es, 1 July 2024): Spain has launched **Cartera Digital
Beta**, a government-issued mobile wallet storing an age-verification
credential, explicitly "framed within the eIDAS2 standard, which
establishes the mandatory requirement for content platforms to accept
European digital identity wallets no later than October 2027." This is
a real, launched application — not a plan — but it is a narrow
first-generation credential wallet, not the full European Digital
Identity Wallet the Regulation eventually requires; no source read
states Cl@ve itself will become or feed into that wallet.

## Relationships

- `applies-in` [[ES]] — anchor edge, added 2026-09-06 to replace the
  removed `implements-requirement-from` edge.
- `governed-by` [[ES-ORDEN-PRE-1838-2014]] — added 2026-09-06.

No relationship to [[EU-EIDAS]] is asserted — see "The eIDAS edge is
removed, not weakened" above.

## Sources

Listed in frontmatter. Five of the original six were read directly in
the 2026-08-27 pass; `cef.uv.es` remains persistently unavailable (HTTP
503). The European Commission's own eID notification table and the BOE's
own text of Orden PRE/1838/2014 were both read directly in the 2026-09-06
pass.
