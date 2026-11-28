---
id: ES-CNI
type: organisation
name: Centro Nacional de Inteligencia
name_en: "National Intelligence Centre"
alternative_names:
  - CNI
  - National Intelligence Centre
description: >
  Spain's national intelligence service, integrated within the structure of
  the Ministry of Defence as a public body with functional autonomy and its
  own legal personality, and reporting to the President of the Government.
  It was created by Ley 11/2002, whose Article 12 provides for prior
  judicial control of activities affecting fundamental rights, exercised
  under Ley Orgánica 2/2002.

level: national
country: ES
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: 2002-05-07
end_date: null
last_verified: "2026-11-28"
previous_version: ES-CESID
successor: null

domains:
  - DOMAIN-NATIONAL-SECURITY
organisations: []
related_entities:
  - ES-LEY-11-2002
  - ES-LO-2-2002
  - ES-CCN
  - ES-CIFAS
  - ES-CESID
  - ES-JEFATURA-DE-INFORMACION
  - ES-COMISARIA-GENERAL-DE-INFORMACION
relationships:
  - type: governed-by
    target: ES-LEY-11-2002
    source: fact
    evidence: "Confirmed by reading the act's own text at boe.es directly (2026-08-26, BOE-A-2002-8628): Article 7.1 attaches the CNI to the Ministry of Defence; Article 7.2 gives it 'autonomía funcional bajo la figura de Organismo público con personalidad jurídica propia y plena capacidad de obrar'; Article 1 gives its mission of supplying the President of Government and Cabinet with information and analysis. The history of the CNI's ministry attachment, from an encyclopedia article, is in the prose and not needed for this edge (roadmap #767)."
    confidence: medium
    valid_from: 2002-05-07
    valid_until: null
  - type: governed-by
    target: ES-LO-2-2002
    source: fact
    evidence: "Confirmed by reading Ley Orgánica 2/2002's own text at boe.es directly (2026-08-26, BOE-A-2002-8627): it modifies Articles 125, 127 and 135 of the Ley Orgánica del Poder Judicial and adds Article 342 bis to establish judicial control of CNI activities affecting Articles 18.2 and 18.3 of the Constitution, naming a specific Supreme Court magistrate for the role."
    confidence: medium
    valid_from: 2002-05-07
    valid_until: null
  - type: supersedes
    target: ES-CESID
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (this entity's own 'not modelled' note). Confirmed by reading Ley 11/2002's own text directly at boe.es (2026-09-17, BOE-A-2002-8628), Disposición adicional segunda: 'Queda suprimido el Centro Superior de Información de la Defensa' (the CESID is hereby suppressed), immediately followed by 'El Centro Nacional de Inteligencia sucederá al Centro Superior de Información de la Defensa en el ejercicio de sus funciones' (the CNI shall succeed the CESID in the exercise of its functions) — explicit statutory succession language."
    confidence: high
    valid_from: 2002-05-07
    valid_until: null

sources:
  - title: "Centro Nacional de Inteligencia — organigrama"
    url: "https://www.defensa.gob.es/ministerio/organigrama/cni/"
    publisher: "Ministerio de Defensa de España"
    accessed: "2026-08-26"
  - title: "Organización del CNI"
    url: "https://www.cni.es/sobre-el-cni/organizacion"
    publisher: "Centro Nacional de Inteligencia (CNI)"
  - title: "BOE-A-2002-8628 Ley 11/2002, de 6 de mayo, reguladora del Centro Nacional de Inteligencia"
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2002-8628"
    publisher: "Agencia Estatal Boletín Oficial del Estado (BOE)"
    accessed: "2026-08-26"
  - title: "Ley Orgánica 2/2002, de 6 de mayo, reguladora del control judicial previo del Centro Nacional de Inteligencia"
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2002-8627"
    publisher: "Agencia Estatal Boletín Oficial del Estado (BOE)"
    accessed: "2026-08-26"
  - title: "Centro Nacional de Inteligencia (España)"
    url: "https://es.wikipedia.org/wiki/Centro_Nacional_de_Inteligencia_(Espa%C3%B1a)"
    publisher: "Wikipedia"
    accessed: "2026-08-26"
  - title: "Legitimidad y control del Centro Nacional de Inteligencia"
    url: "https://www.ugr.es/~gesi/congreso/comunicacion31-14.pdf"
    publisher: "Grupo de Estudios en Seguridad Internacional (GESI), Universidad de Granada"
    accessed: "2026-09-20"
---

# Centro Nacional de Inteligencia (CNI)

> **Corrected 2026-11-28** (roadmap #775): dates move from 2002-05-06 to 2002-05-07, the day the governing instrument entered into force according to the BOE (see that entity).

> **Verified 2026-08-26.** Both acts' own texts were read directly at
> boe.es, plus es.wikipedia.org. A ministry-attachment history this
> entity did not previously carry surfaced: the CNI moved to the
> Presidency Ministry in 2011 and back to Defence only in 2018.
>
> **Closed 2026-09-17.** [[ES-LEY-11-2002]]'s own Disposición adicional
> segunda, re-read directly, both suppresses CESID by name and states the
> CNI succeeds it — now modelled as [[ES-CESID]]. See "Relationships"
> below.
>
> **Narrowed further 2026-09-19** (`discovery/unresolved.md` row #193):
> the National Police's and Guardia Civil's own information services are
> now modelled — see "Not modelled" below.
>
> **Closed 2026-09-20**: the "common inspection regime" this entity's own
> notes had flagged as unresearched is not a separate body or instrument
> at all — see "Not modelled" below.

## Description

The CNI is Spain's national intelligence service. Its position in the state
is unusual and the sources are precise about it: it is **integrated within
the structure of the Ministry of Defence** as a public body with *functional
autonomy and its own legal personality*, while **reporting to the President
of the Government**.

Its head is the *Secretario de Estado Director*, appointed by royal decree.

## Spain was thought to be the one-service country — corrected 2026-09-06

This entity previously said Spain was the batch's only one-service
country, with the CNI covering both civilian and military intelligence
alone. That was an artefact of scope, not fact: [[ES-CIFAS]], the armed
forces' own intelligence centre, was simply unresearched. Now modelled,
it restores Spain to the same civilian/military split every other
country in the batch carries — [[ES-CNI]] for general national
intelligence, reporting to the President of the Government, and
[[ES-CIFAS]] for military intelligence, reporting through the JEMAD to
the Minister of Defence.

## Prior judicial control, and why it needed a second act

Spain's authorisation model is the third distinct answer in this batch, and
the cleanest constitutionally:

| Country | Who authorises intrusive measures |
|---|---|
| Netherlands | Minister, then **binding** review by [[NL-TIB]] |
| France | **Prime Minister**, after an opinion from [[FR-CNCTR]] |
| **Spain** | **A judge**, in advance |

Article 12 of [[ES-LEY-11-2002]] provides for prior judicial control but
could not itself create it: establishing it meant amending the *Ley Orgánica
del Poder Judicial*, which requires an **organic law**. Hence
[[ES-LO-2-2002]], passed the **same day**, 6 May 2002, doing nothing but
that.

Two acts of identical date, one ordinary and one organic, is not
administrative duplication — it is Spanish constitutional law working as
designed, and it is the reason this entity carries two `governed-by` edges
where [[BE-VSSE]] carries one.

The control covers activities affecting the rights in **Articles 18.2 and
18.3** of the Constitution: inviolability of the home, and secrecy of
communications.

## The bridge to the existing Atlas

[[ES-CCN]], the Centro Criptológico Nacional, was already an Atlas entity —
Spain's authority for information-systems security and the body behind
[[ES-ENS]]. It is `part-of` the CNI: created by Real Decreto 421/2004, *adscrito
al Centro Nacional de Inteligencia*, sharing the CNI's means, procedures,
rules and resources, and governed by Ley 11/2002.

That edge is asserted on [[ES-CCN]] rather than here, and it is the single
most load-bearing connection in this batch: it joins the entire
national-security cluster to the Atlas's existing cyber-security layer
through a body that was already present.

## Not modelled

- ~~**CIFAS**, the armed forces' intelligence centre~~ — closed 2026-09-06,
  now [[ES-CIFAS]], `governed-by` [[ES-ORDEN-DEF-1076-2005]]. Spain is no
  longer the one-service country in the batch — see below.
- ~~The information services of the **National Police** and **Guardia
  Civil**~~ — closed 2026-09-19, now [[ES-COMISARIA-GENERAL-DE-INFORMACION]]
  and [[ES-JEFATURA-DE-INFORMACION]] respectively, both `part-of` [[ES]].
- ~~The **common inspection regime** the sources mention as covering all of
  Spain's intelligence bodies~~ — **closed 2026-09-20**: a GESI (Universidad
  de Granada) conference paper on the CNI's own control mechanisms, read
  directly (already a cited source on [[ES-LO-2-2002]]), states plainly
  that the CNI's judicial-control regime is "diferente del tipo de
  inspección establecido para el CIFAS o los servicios de información del
  Cuerpo Nacional de Policía y de la Guardia Civil. Éstos últimos, cuentan
  con un régimen ordinario o genérico establecido en la Ley de
  Enjuiciamiento Criminal" (Arts. 545–578 LECrim for entry/search of
  premises and documents, Arts. 579–588 for interception of
  communications). There is no separate common-inspection body or
  instrument to model — "common" here means these three services are
  simply subject to Spain's **ordinary criminal-procedure code**, the same
  as any other law-enforcement body, rather than to a CNI-style bespoke
  regime. `LECrim` (a general 1882 procedural code, not a digital-
  governance instrument) is deliberately not modelled as an Atlas entity
  for the same reason ministries aren't: it would be true of nearly every
  Spanish law-enforcement body and adds no data-governance-relevant edge.
- The **Comisión Delegada del Gobierno para Asuntos de Inteligencia**, the
  government committee that sets the CNI's annual objectives.
- The CNI's own **ministry-attachment history** beyond the 2011/2018
  transition named above — why it moved, and under which instrument.

## Relationships

- `governed-by` [[ES-LEY-11-2002]] and [[ES-LO-2-2002]].
- `supersedes` [[ES-CESID]] — added 2026-09-17, closing this entity's own
  previous "not modelled" note. Ley 11/2002's own Disposición adicional
  segunda, read directly, both suppresses CESID by name and states the
  CNI succeeds it "en el ejercicio de sus funciones."

## Sources

Listed in frontmatter, all four read directly across two passes; Ley
11/2002's own text (already cited) re-read 2026-09-17 for its
Disposición adicional segunda, closing the CESID succession gap. The
National Police's and Guardia Civil's own information services were
researched and modelled separately on 2026-09-19 — see
[[ES-COMISARIA-GENERAL-DE-INFORMACION]] and
[[ES-JEFATURA-DE-INFORMACION]] for their own sources.
