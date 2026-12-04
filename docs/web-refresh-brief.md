# Web refresh brief — adarshayoga.es (Nov 2026)

Implement in this order: (1) copy, (2) page structure, (3) photos. Copy is Spanish, addressed to the visitor as **tú**. Do not invent facts; placeholders are in `[brackets]` — leave them as visible TODOs if unknown.

Global rule: remove every instance of **"grupos reducidos"**, **"sesiones masivas"**, **"estudio íntimo"** and **"atención personalizada"** across the site (index, yoga, metadata, alt text, StructuredData). The positioning no longer depends on group size.

---

## 1. Copy

### 1.1 Homepage (`src/pages/index.astro`)

Keep only these sections, in this order. Delete "El valor de una práctica cuidada" entirely. Delete the `home-practice` image block under the hero (the photo moves to /yoga, see §3).

**Hero**
```
Adarsha Yoga
Un refugio de presencia y calma en medio de la ciudad.

Un estudio de barrio donde te conocemos por tu nombre. Una práctica que se adapta a quien está en la sala.

Te acompañamos para que conectes contigo mismo y evoluciones a través de la práctica de yoga.

[Ver horario]  [Reserva tu primera clase]
```
(Replaces "Somos un estudio íntimo, con grupos reducidos y atención personalizada." and the two sentences after it.)

**¿Cómo te gustaría practicar?** — three cards
- **Clases grupales** — Hatha Vinyasa, Yin sómatico, Hatha dinámico, Yoga Integral, Fuerza y movilidad. → `/yoga`
- **Clases individuales** — Una sesión puntual o un acompañamiento continuo, a tu medida. → `/yoga#individuales`
- **Yoga en la oficina** — Para equipos que pasan el día sentados. → `/oficina`

**En Adarsha también** (rename from "Nuestro ecosistema"; do not use the word "ecosistema" anywhere public)
- Raquel Jaroslavsky, una terapeuta corporal especializada en suelo pélvico y sexualidad.
- Descubre sus clases de Movimiento y Conciencia Pélvica para relajar, flexibilizar y tonificar la musculatura del suelo pélvico.
- Raquel — Conciencia Pélvica → `/colaboradores`

### 1.2 Yoga page (`src/pages/yoga.astro`)

New section order:
1. Qué nos hace diferentes
2. Clases (5 styles)
3. Qué incluye tu mensualidad
4. Clases individuales (`id="individuales"`)
5. Yoga en la oficina (short teaser → link to `/oficina`)

Delete the current "Tu práctica, tu ritmo" intro and the whole "Un método basado en la progresión" block (Atención Individualizada / Evolución Tangible / Base Sólida y Segura). Their content is absorbed below.

#### Section 1 — Qué nos hace diferentes

```
## Yoga como práctica

Hoy es fácil encontrar yoga como ejercicio: empieza cuando desenrollas la esterilla y termina cuando la recoges. Por otro lado, una práctica no tiene horario ni dirección; se extiende a toda la vida. En Adarsha volvemos a eso.

Vas a trabajar el cuerpo, y según la clase, mucho. Pero ese trabajo no va solo: es parte de un camino hacia más equilibrio, más claridad y más calma.
```

Three pillars (cards or three short blocks):

```
### Ajustes físicos
A veces crees estar haciendo algo que en realidad no haces. O la instrucción no se traduce en movimiento. Ahí el tacto llega donde las palabras no llegan.

Observamos tu cuerpo y, cuando un ajuste puede transformar la postura o desbloquear un movimiento, ajustamos: con propósito, con cuidado y con la alineación y la respiración como guía. Si prefieres practicar sin ajustes, dínoslo al inicio de la clase y lo respetamos.

### Clases que se adaptan a la sala
[PLACEHOLDER]

Si tienes una lesión o eres nuevo en la práctica, te damos modificaciones para que la postura se adapte a ti. Si tu cuerpo está abierto y fuerte y quieres profundizar, tenemos variantes avanzadas para llevarte más allá.

### Progresión que se nota
[PLACEHOLDER]

```

#### Section 2 — Clases
Keep the five existing style descriptions. One photo per style (see §3).

#### Section 3 — Qué incluye tu mensualidad
```
## Qué incluye tu mensualidad

- **Tutoría inicial (30 min)** — Antes de empezar, una sesión individual para saber de dónde partes: lesiones, objetivos, qué buscas en la práctica.
- **Comunidad** — [Sunday Yoga Club placeholder]
- **Descuento en talleres** — ["precio reducido"]
- **Sesión de seguimiento anual** — Una vez al año, 30 minutos para revisar tu práctica y profundizar.
```

#### Section 4 — Clases individuales (`id="individuales"`)
Keep existing copy for "Sesión Individual Estratégica" and "Programa de Práctica Personal”.

#### Section 5 — Yoga en la oficina
Two-sentence teaser + button → `/oficina`.

### 1.3 New page `src/pages/oficina.astro`
Move the full corporate copy from yoga.astro here (office yoga, meditation, breathing; contact form CTA). Add to nav if nav lists services. Slug: `/oficina`.

### 1.4 Metadata / SEO
- Update `<title>`/description on index and yoga to drop "grupos reducidos"; include "hatha vinyasa barcelona", "yin yoga barcelona" naturally in the yoga page description.
- Alt text per style photo: `Clase de Yin Yoga en Adarsha Yoga, Barcelona`, etc.
- Check `StructuredData.astro` for old wording and the old brand "Espai Adarsha".

---

## 2. Structure summary

| Page | Sections |
|---|---|
| `/` | Hero → ¿Cómo te gustaría practicar? (3 cards) → En Adarsha también → footer |
| `/yoga` | Diferentes → Clases → mensualidad + Precios widget → Individuales → Oficina teaser |
| `/oficina` (new) | Full corporate offer + contact form |

---

## 3. Photos

New shoot lives at `~/Downloads/Espai Adarsha/DE_0XXXX.jpg` — copy the ones used into `assets/` with descriptive names (e.g. `yoga-ajustes.jpg`). Export at max 2000px wide, JPG q80. Existing assets stay in `assets/`.

**BLOCKED PERSON:** one former student/teacher must not appear anywhere. She is in `246-DSC01496.jpg` / `home-hero.jpg`. **Before using any of the following existing assets, Kristoff must confirm she is not in them:** `SWEARxEspai Adarsha-32.jpg`, `-37.jpg`, `-50.jpg`, `-57.jpg`, `home-practice.jpg`, `home-ecosystem.jpg`, `94-DSC01189.jpg`. If she is, use the fallback in the table.

| Slot | Photo | Fallback if blocked |
|---|---|---|
| Home · hero | **DE_01998** (new) | — |
| Home · card Clases en grupo | SWEARx-32 (existing, 3 students) | DE_02194 |
| Home · card Clases individuales | DE_02366 | — |
| Home · card Yoga en la oficina | `yoga-office-2.jpg` (existing) | — |
| Home · En Adarsha también | `home-ecosystem.jpg` (existing) | new photo of Raquel (not in repo) |
| /yoga · Ajustes físicos | DE_02056 main + DE_01871 detail | — |
| /yoga · Clases que se adaptan | DE_02433 + DE_01944 side by side | — |
| /yoga · Progresión | DE_01999 (warrior II, clean, nothing spectacular) or DE_01778 (feet on mat) | — |
| /yoga · Hatha Vinyasa | DE_02095 | — |
| /yoga · Hatha dinámico | DE_02013 | — |
| /yoga · Yoga Integral | `home-practice.jpg` (existing) | DE_01629 |
| /yoga · Yin somático | DE_02443 | — |
| /yoga · Hatha Fuerza | DE_02461 | — |
| /yoga · mensualidad | DE_01666 | — |
| /yoga · Clases individuales | SWEARx-37 (existing) | DE_02314 |
| /oficina | `SWEARxEspai Adarsha-74.jpg` or `estudio.jpg` + `yoga-office-2.jpg` | — |
| Contacto / Dónde estamos | `57-DSC01123.jpg` + `48-DSC01109.jpg` | — |

**Remove from the site (and from `assets/` if unused):**
- `home-hero.jpg`, `246-DSC01496.jpg` — blocked person
- `328-DSC01628.jpg` — "Espai Adarsha" sign visible in the glass (old brand)
- `kristoff-bio-1.jpg`, `kristoff-team.jpg`, `kristoff-team1.jpg` — different room/lighting (check `bio-kristoff.astro` / `equipo.astro` and replace with DE_01999 or DE_02013)
- `home-group.png`, `home-individual.png`, `home-oficina.png` — replaced by real photos

**Photo rule for /yoga:** no showcase poses (handstand, headstand, wheel, bow — DE_01805–01856, 01884–01959, 02378–02410, 01650). They contradict the "alignment and basics" positioning. Instagram only.

---

## 4. Out of scope (later)
- Blog post "Yoga como práctica, no como ejercicio" (long version of the pillar intro).
- Per-style class pages: explicitly **not** wanted.
