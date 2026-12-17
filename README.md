# VIK Cars — website

Astro + GSAP (ScrollTrigger). Languages: UA (default, `/`), RU (`/ru/`), EL (`/el/`), EN (`/en/`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build → dist/
```

## Approved materials — do not edit

**Current — v5** (`materials/approved/v5/`, 2026-12-01): v4 + the client's comments on it (`materials/working/review/VIKCARS_v4_client-comments_markup.jpg`):
half wall left of the bays (not in the drawings until the licence), roller shutters on the bays (shown open), entrance door on the
core, bin store with louvre doors in front of the core, walls in smooth concrete-grey render, exit driveway instead of the
right planter; on the left a one-lane driveway along the building, the boundary fence, and behind it, on the neighbouring
plot, the touchless self-service wash (follow-up comment; left zone redone in `materials/working/plan-v5b/`). First floor unchanged; bay lighting
and slab-edge finish still open. Same frame as v4 — only `materials/working/plan-v5/render_v5_mask.png` changed.
Served as `vikcars-render-v5-1.webp`, `depth-*-v5-1.webp`, `vikcars-intro-v5-1.mp4`, `vikcars-plate-mobile-v5.webp`,
`vikcars-intro-mobile-v5-sm.mp4` (720×1280 phone cut; every phone video has an `-sm` cut, picked by `<source media>`). The scroll camera frames `SHOT` (self-wash → building), and the self-wash marker links to
`#self-wash` (UA only). Made in `materials/working/plan-v5/` (variant B, `prompt_render.txt`, `prompt_sketch.txt`,
`compose_v5.py`, then `plan-v5b/compose_v5b.py`); Higgsfield spend: 12 credits.

**Previous — v4** (`materials/approved/v4/`, 2026-12-01, against drawings REV 2026-11-30 —
`materials/source/client/SAVVAS CAR WASH_REV_2026-11-30_BINDER.pdf`, west elevation 203 = the street view):

| File | Role |
|---|---|
| `04_VIKCARS_render_v4_1633x963.png` | Same camera/frame as v3. Building per the new elevations: two open drive-through car-wash bays (no doors), slab edges clad in white alucobond, smooth rendered core and end wall (STOLIT), glass balustrade along the first floor, low electricity room (ΑΗΚ) + tall-grass planter in front of the core, lift overrun on the roof; the long planter in front of the bays removed. Everything outside the building/forecourt mask is v3 pixel-for-pixel. (was `public/media/vikcars-render-v4-1.webp`). |
| `02_sketch_START_FRAME_v4_aligned_1633x963.png` | Intro start frame: v3 sketch with the v4 building drawn in (lines aligned to the photo by edge matching). |
| `VIKCARS_intro_v4_sketch_to_photo.mp4` | Intro, 4 s, 1634×964 (`render_transition.py … 30 4`, right/bottom edge smeared). (was `public/media/vikcars-intro-v4-1.mp4`). |
| `mobile/*_mobile_v4_1152x2048.png`, `mobile/VIKCARS_intro_mobile_v4_…mp4` | 9:16 plates = v3 mobile plates with the v4 band pasted under the same mask; vertical intro 1080×1920. (were `vikcars-plate-mobile-v4.webp`, `vikcars-intro-mobile-v4.mp4`). |

How v4 was made (`materials/working/plan-v4/`): GPT Image 2.6 edit of the v3 render with elevation 203 as a reference
(`prompt_render.txt`, variant A) → bays cleaned of automatic-wash brushes (`prompt_bays.txt`, crop edit) → aligned to
the v3 frame on the surroundings (`align_to_v3.py`) and blended in through `render_v4_mask.png` (`compose_v4.py`) →
sketch edited from the v3 sketch with the v4 render as reference (`prompt_sketch.txt`), aligned to the photo by building
edges (`align_building.py`), paper tone matched, same mask. Higgsfield spend: 8 credits.

**Archive — v3** (`materials/approved/v3/`, approved 2026-11-18 against drawings 3425-22 and the site video):

| File | Role |
|---|---|
| `04_VIKCARS_render_v3_1633x963.png` | Render per the drawings: flat roof (no tower), ground floor 5.50 m / first floor 3.75 m, two car-wash bays with automatic glazed sectional doors, entrance door, solid concrete core, 1.5 m right overhang with the driveway; first floor = veranda + continuous glass (office, showroom) + A/C niche. (was `public/media/vikcars-render-v3-1.webp`). |
| `02_sketch_START_FRAME_v3_aligned_1633x963.png` | Intro start frame (v1 sketch surroundings + new building sketch). |
| `VIKCARS_intro_v3_sketch_to_photo.mp4` | Intro, 4 s, 1634×964 (`materials/approved/v3/render_transition.py … 30 4`). (was `public/media/vikcars-intro-v3-3.mp4`). |

How v3 was made (`materials/working/client-edit/`): geometry block-out drawn from the drawings (`blockout.py`)
→ Nano Banana Pro → building fitted to the drawing box and pasted into the original scene (`fit_building.py`)
→ glazed car-wash doors edited in and pasted by region (`region_paste.py`); a car-lift door variant was tried and rejected
(`client-edit/v5/rejected_*`) → sketch generated from the
render, aligned and merged (`sketch_align.py`, `sketch_merge.py`). Client inputs: `materials/source/client/`
(drawings PDF + plan crops, site photo, site video + Ukrainian transcript, comments).

**X-ray of −01** (`public/media/vikcars-xray-v3-2.webp`, placed 25 px lower for v4's ground line): the underground car park per basement plan 101 and a geometry guide tied to the building (`xray_guide.py`), generated
by Nano Banana Pro on the v3 render, region pasted locally aligned and cut with a feathered edge; shown while −01 is
hovered/selected (`.cinema.is-xray`). Sources and the alternative wireframe variant: `materials/working/client-edit/xray/`.

**Archive — v2** (`materials/approved/v2/`): compact building with a core tower — superseded by the drawings.

**Archive — v1** (`materials/approved/*` top level): the first approved render, sketch and intro.

`materials/working/` — intermediate files; `materials/source/` — the original brief materials.

## Structure

```
src/
  config/site.ts        site map: home sections, nav groups, future pages ('live' | 'planned')
  config/building.ts    render geometry (v3): building box, markers, level zones, zoom focus, DETAILING (= roof width), depth
  i18n/ui.ts            UA / RU / EL / EN UI dictionaries (RU, EL, EN: review with a native speaker)
  i18n/sections.ts      home-block copy · i18n/directions.ts — level pages, cases, quiz
  layouts/BaseLayout.astro
  components/header/LiquidGlassHeader.astro   floating glass capsule, dropdown, mobile sheet
  components/home/HomePage.astro              page composition (future sections go here)
  components/home/CinemaStage.astro           Block 01 hero + Block 02 interactive building
  scripts/header.ts     glass refraction map, cursor light, hover pill, menus
  scripts/cinema.ts     layout, video → still handoff, scroll camera, levels
  scripts/navigation.ts in-page navigation registry (pinned sections)
```

### Adding a section
1. Build the component and add it to `HomePage.astro` with the id from `config/site.ts`.
2. Flip its `status` to `'live'` — header, dropdown and mobile sheet start linking to it.

### Depth stack + mouse parallax
Above the still sits a stack that recomposes it exactly at rest (≤ 7/255 on 99.9 % of pixels, WebP rounding):
`depth-sky.webp` → DETAILING (`<svg data-word>`) → `depth-scene.webp` (building, ground, planters, hills) →
`depth-near.webp` (road from the kerb line + the large tree). Built from the approved render, which is only read:
`python3 materials/working/build_depth_layers.py public/media/vikcars-render-v3-1.png <out> [--preview]`
(building geometry constants `BX0`, `BX1`, `ROOF` at the top of the script; output → `depth-*-v3.webp`).
No generation/inpainting: the sky behind the scene and tree is filled from the surrounding sky (push-pull),
the pavement under the road is the pavement mirrored about the kerb, edge pixels are colour-unmixed, and every
layer carries a 48 px mirrored overscan so a shifted layer never shows an edge.

Mouse parallax (`DEPTH` in `config/building.ts`, `cinema.ts`): `gsap.quickTo` on the layer *wrappers* only —
the scroll timeline keeps sole ownership of the camera and the word's svg. Desktop fine pointers; armed after the
intro hands over to the still; returns to rest when the
cursor leaves the window or the hero scrolls away; settles to rest between 30 % and 55 % of the zoom so the
level outlines, hit areas and markers stay locked to the facade.
Touch screens (phones, tablets) have **no scroll zoom** (client, 2026-12-03): the picture stays put, the hero foot
leaves and the level switch arrives, DETAILING stays, and the tilt depth runs the whole time. Off for reduced motion and Save-Data.

**Hero foot.** Desktop (> 900 px): the editorial line — brand · a glass scroll node · the three levels. The line is
also the scroll progress: as the camera moves in, the words fade, the node stays, red fills the line from the node
outwards to both ends and the node's hint turns into a percentage (0 % at the hero, 100 % when the levels become
clickable), then line and node step aside (`.foot__fill` / `.foot__pct`, driven from the zoom's ScrollTrigger in
`cinema.ts`; desktop only, not with reduced motion). Phones and tablets (≤ 900 px, client 2026-12-07, audience 40–50): a plain question «Що вас
цікавить?», three glass tiles in words — «Мийка авто», «Детейлінг і плівка», «Зона відпочинку» (each opens its level;
on a phone that is the level's page) — and a red «Записатися» that opens the booking pop-up. Copy: `hero.*` in `i18n/ui.ts`.

**Phones — tilt parallax.** On touch screens the same layers follow the phone's tilt (`deviceorientation`;
`DEPTH.tilt`, full deflection at `DEPTH.tiltRange` = 16° away from a resting hold that follows the phone over ~4 s,
so a held tilt eases back to the centre; axes follow the screen orientation). iOS 13+ asks for motion access
on the first tap on the hero (a glass chip «Торкніться — і нахиляйте телефон» says so); Android starts at once
and shows «Нахиляйте телефон» until the first tilt. Needs HTTPS — on `http://<LAN-IP>` a phone sends no
events (no chip either). Tall viewports use their own stack for the whole 9:16 plate
(`depth-*-mobile-v5-1.webp`, 1344×2240 with a 96 px overscan, a second DETAILING whose viewBox starts at
(x0, −y0)), built from the plate exactly as the phone shows it (render over the plate through the frame's fade):
`python3 materials/working/build_depth_layers.py materials/approved/v5/mobile/04_VIKCARS_render_mobile_v5_1152x2048.png <out> --plate materials/approved/v5/04_VIKCARS_render_v5_1633x963.png 249 480 [--preview]`.
Once decoded it replaces the frame's plate (`.has-plate-depth`). Layer images load from `data-src`, so a device
downloads only the stack its layout shows. The phone hero is also quieter: no brand line (the logo is in the
header), the glass scroll node centred on the rule with «Детейлінг-центр · Лімасол» under it, a soft shade
behind the type.

### Level landings + building → level transition
**Current (all locales):** `/levels/{car-wash,detailing-studio,lounge-showroom,self-wash}/` (+ `/ru/`, `/el/`) run
`components/proto/DirectionPage.astro` in the new design; the words of the page and its blocks live in
`i18n/directions.ts` (UA source, RU/EL working translations), images and block flags stay in DirectionPage. The
first-screen title is capped by its longest word (`DirHero`), so long single words (EL «Αυτοεξυπηρέτηση», UA
«Детейлінг-студія») never run off a phone screen. The contacts page (`/contacts/`) is UA only; RU/EL footers point to
the map section on the same page.

**Previous:** `components/levels/LevelPage.astro` (no longer routed), copy in `i18n/levels.ts` (facts from drawings 3425-22). Interiors:
`materials/approved/v3/interiors/` (Nano Banana Pro, prompts in `materials/working/client-edit/interiors/`).

Transition (`cinema.ts → goToLevel`, ~2.3 s): UI steps back → the camera pushes in on the floor → signature move
(00 glazed doors roll up in five sections cut from the facade · +01 light sweeps the glass · −01 the x-ray turns
into the colour interior) → the facade "window" (`window` in `config/building.ts`) opens to full screen → navigate.
Cross-document view transitions (`@view-transition` in `global.css`) carry `level-window` (overlay → hero image)
and `level-title` (marker label → h1); the header keeps `site-header` so it never flickers. Browsers without them
get a plain navigation from an already full-screen interior; reduced motion navigates directly. Back/forward
cache: `pageshow` restores the building exactly as it was.

### Languages
UA is the source; RU, EL and EN are working translations (review with a native speaker before launch). Adding a
language = add it to `locales` in `i18n/ui.ts`, then TypeScript lists every dictionary that needs it (`ui.ts`,
`sections.ts`, `directions.ts`, `business.city`, the tilt hint in `CinemaStage.astro`), plus `src/pages/<lang>/`
(index + levels). Footer language links point to the same page in every language. The old RU/EL-only pieces
(`LevelPage`, `HomeSections`, `SiteFooter`, `i18n/home.ts`, `i18n/levels.ts`) were removed on 2026-12-03 — every page
runs the new design; see git history if needed.

### Header on phones
≤ 720 px the capsule is logo · the language («UA ▾»: a pill over a native list, so the phone's own picker opens;
it goes to the same page in that language) · a red call button (`tel:`, the number in its label; the client chose
the button without the number) ·
«Меню» (client, 2026-12-07). The open menu reads on any block: the page behind is dimmed and blurred (the header's
`::before`, a tap on it closes the menu), the sheet glass is nearly opaque, and the sheet no longer animates a
`filter` — a filtered ancestor switched off the glass's backdrop blur, which is why the page used to show through.
No monospace face anywhere (client, 2026-12-07): `--font-mono` now points at the site sans, so the menu group labels,
level codes and «soon» tags read in Inter Tight, uppercase, semibold.

### One block, one screen
Client, 2026-12-07: every block below the hero fits one screen — no block scrolls on for one and a half or two
screens. Measured at 1440×900 and 390×844: the home page went from 25 to 15 screens (14 on a phone), the floor pages
from 10–14 to 7–10. What changed: «Самомийка» (`SelfWashScrub`) is no longer a 7-screen pinned scrub — the 20 s film
plays by itself while on screen (from the foam each time the block comes into view; a 1.3 MB playback cut fetched two
screens ahead, so it starts at once), the HUD follows it and a tap on a programme tile jumps to it; the title sits
centred at the top over a dark shade, in two lines; «Чотири напрямки»
(`Directions`) are tabs with one panel on desktop, not a pinned column (on phones all four are open one under
another, photo first, no tabs — the client's pick; that block may run past one screen); the statement
collage (`Story`) frames the title around the edges of one screen; the visit steps (`DirProcess`) sit side by side
(a swipe row on phones) instead of a pinned sideways track; the floor pages' footer joins the map panel like the home
page (`GlassFooter panel`). Cases, tariffs, garage, protection and the quiz lost their oversized top/bottom padding
(`.dl-screen` in `styles/proto.css`: viewport-tall, clear of the header, content centred). The hero keeps its zoom —
the client is happy with the first screen. Left a little over: map + footer on a phone (≈ 1.1).

### Car-wash and studio pages: no «Що ви отримаєте»
Client, 2026-12-14: on the car-wash and detailing-studio pages (all languages) the benefits block repeated «Процес
роботи» (photos at drop-off, the check-list, the hand-over), so `DirectionPage` skips it there (`benefits: false`);
«Процес роботи» stays on the car-wash page; the studio drops it too (`process: false`, client 2026-12-14). The lounge and self-wash pages and the home page keep it.
Studio cases: one per service — PPF, polishing + ceramic, tint, tuning (the Urus project last). Every case card
has «Записатися», which opens the booking pop-up with that service on the ticket (`vik:book`), next to «Детальніше».
Case photos (2026-12-14): every service case has a real before/after pair of the same frame — car wash: body,
interior, wheels; studio: PPF, polishing + ceramic, tint, tuning (the Urus, stock yellow → tuned). They are
ILLUSTRATIONS: the «after» frames are our renders or generated in the same bays, the «before» frames were generated
from them in Higgsfield (GPT Image 2.6 edits, 11 credits), sources in materials/working/case-pairs/ (gitignored). Media
map: `config/cases.ts → caseMedia` (`before` + `image`); a case without `before` still mocks it with the grime
filter. The note under the cases says they are illustrations to be replaced by real photos of real jobs before launch.
The home page shows the body wash and the studio's four services.

### Client edits of 2026-12-17: a shorter home page, two wash tariffs, club cards, a simpler booking form

- **Home order:** hero (the building) → «Перший на Кіпрі» (out of the VIK shield, now exactly one screen: nothing is
  pinned and the «Ласкаво просимо» line is gone) → tariffs with the club cards → detailing → cases under «Гараж від VIK»
  → self-wash strip → map + footer. The four directions, the self-wash film, the garage marquee, «Що ви отримаєте»,
  reviews, quiz and journal left the home page; the direction pages keep them.
- **Wash tariffs** (`blocks/Tariffs.astro`, prices in `business.washPrices`): Classic €60 / 80 / 100 and Classic Plus
  €90 / 120 / 150 by car size S · M · L, two tickets side by side. The switch «Разова мийка / Клубна карта» shows the
  Silver · Gold · Black cards instead (terms to come, marked draft). What each tariff includes is a draft too.
  Any link to `#cards` (menu, footer) switches to the cards. Copy: `i18n/home-extra.ts`.
- **Booking pop-up:** title «Запис», name + phone, chips мийка / детейлінг / клубна карта (preselected from the ticket or
  the page), the comment behind «+ Додати коментар», messengers as before.
- **Detailing block** (`blocks/Protect.astro`, `#detailing`): the protection heading with five tiles — PPF, кераміка,
  полірування, тонування, тюнінг — to the detailing page (on that page, to its tickets).
- **Self-wash strip** (`blocks/SelfWashStrip.astro`): a 6 s, 1 MB clip from the client's machine film, one line and
  «Детальніше» to the self-wash page.
- **Menu** (`config/site.ts`): Мийка · Детейлінг · Клубні карти · Контакти · Ще (самомийка, лаунж, тарифи, кейси). An item
  with `href` is a page; the rest are home-page anchors. The phone bottom bar's first item is now Детейлінг.
- **Footer:** company name, VAT (`business.legalName` / `business.vat`, null → draft), links to `/privacy/` and
  `/cookies/` (placeholder pages in 4 languages, noindex, `components/proto/LegalPage.astro`).

### Selling order, a call to action on every block, the contact button (2026-12-14)

- **Order: four acts** (reworked the same day: the client found the order scattered).
  - Home: hero → **about us** («Перший на Кіпрі», opening out of the VIK shield, then the garage) → **services** (four directions → self-wash film → cases → tickets) → **what you get** («Що ви отримаєте» → reviews → protection → quiz) → journal → map + footer.
  - The shield intro is `blocks/ShieldIntro.astro`: it wraps any one-screen block and pins it for 1.6 screens while a shield-shaped hole opens. The home page's background script also follows the section inside it.
  - Direction pages: hero → story (lounge page only) → self-wash film → cases → process → tickets → benefits → reviews → protection → quiz → journal → map.
- **Booking links.** Every block ends with a red «Записатися» (`dl-pill--accent`, `href="#booking"`).
  - The self-wash gets «Маршрут» instead.
  - Copy lives in `sectionsCopy[locale].cta`.
  - The booking pop-up's document listener (Tariffs) opens any `#booking` link outside the tickets. A link that carries `data-tf-pick` (a case card) opens with that ticket.
- **Contact button.** `blocks/ContactFab.astro` is rendered from BaseLayout on desktop only (> 900 px).
  - It is a red round phone button that opens a card: leave a request · WhatsApp · Viber · call.
  - It steps aside while the map panel (`#contacts`) is on screen.
  - On a page without the booking pop-up, «Залишити заявку» leads to the home page's tickets.
- **Case photos for phones.** `CaseMedia.imageV` / `beforeV` hold vertical 4:5 versions, used by the pop-up's big comparison at ≤ 720 px.
  - Photographer brief: `materials/working/review/TZ_fotograf_kejsy.html` and its PDF (gitignored).

### Reviews: compact
`blocks/Reviews.astro` (client, 2026-12-07): about 0.6 of a screen — smaller Google-style cards (300 px, three lines of
text, the owner's reply in two), a smaller score row, no «helpful / share» row; phones swipe (no arrows) and keep just
the score and «Написати відгук». The reviews are still sample copy until the real Google ones are connected.
The stretch around it is tight too: the quiz is 80 % of a screen, the reviews have 40 / 28 px of padding and the
journal 64 / 72 px (from the quiz button to the journal: 1505 → 904 px on desktop, 1413 → 840 px on a phone).

### Cases: cards + a pop-up
`blocks/Cases.astro` (client, 2026-12-07): a row of cards that scrolls sideways (arrows on desktop, swipe on phones).
Each card is a before/after slider (the «before» is still a filter mock-up until real shots exist) over a short
description: service · time, brand + model, what was done (two lines), and what is inside (▶ video, N photos) with
«Детальніше». The card opens a pop-up with everything about the project — the film (with controls) or a large
before/after, «Що зробили», a photo grid and «Записатися на таку послугу» (closes the case, opens the booking pop-up).
The pop-up content is cloned from a per-case `<template>` on open, so films and photos load only then; on phones it is
a bottom sheet (grab handle, swipe down). Media of real projects: `config/cases.ts`; words: `i18n/directions.ts →
caseProjects` (what was done is read off the photos — a draft until the client confirms). First project:
**Lamborghini Urus** («Урус мюнхен 2», originals in `materials/source/client/urus-munich-2/`), leading the cases on
the home page and the detailing studio page; the 9:16 reel from that folder is not used (it carries promo titles).

### Quiz pop-up + buttons that go somewhere
«Пройти квіз» (and any `#quiz` link, or arriving with `#quiz`) opens a glass pop-up in `blocks/Quiz.astro`: four
questions → one of six tickets from the tariffs (Express / Premium / Signature / Кераміка / PPF Front / PPF Full; the
scoring is the `score()` function there) → «Записатися з цим пакетом» opens the booking pop-up with that ticket filled
in (a `vik:book` event the Tariffs script listens for), or «Запитати в WhatsApp» with the pick in the message. Copy:
`i18n/directions.ts → quizCopy`. No dead `href="#"` left: portfolio → `#cases`, Instagram shows only once
`business.instagram` is set, the journal button asks a master in WhatsApp (no article pages yet), and the contact
messengers use `business.whatsapp / telegram / viber` — all assumed to be the main phone number until the client
sends the real handles.

### Booking pop-up
Every «Записатися» opens the same pop-up (`dialog#booking` in `blocks/Tariffs.astro`, which every page renders): any
link ending in `#booking` — header CTA, the phone menu sheet, the floor pages' first screen, the hero foot, the bottom
bar, Benefits, the footer — plus the front tariff ticket and the quiz (`vik:book`). The header closes its menu first
and no longer scrolls. Fields (client, 2026-12-07): name · phone · comment (optional) · consent tick. The phone is a
country pill (flag + dial code over a native `<select>`, Cyprus by default) and the national number with that
country's mask (`config/phone.ts`): typing or pasting «+380…» / «00380…» switches the country, a domestic trunk «0»
is dropped, «357 99…» without «+» is read as Cyprus. Name, a complete number and the tick are required; errors are
shown in plain words under the field. Under «Записатися»: «або напишіть у месенджер» with Viber · Telegram ·
WhatsApp pills in their brand colours (`config/messengers.ts`, shared with the contacts card; WhatsApp opens with a
ready greeting plus the chosen ticket), then «або подзвоніть». On phones (≤ 720 px) the pop-up is a bottom sheet:
full width, slides up, rounded top with a grab handle; swipe it down, tap the backdrop or ✕ to close (it slides back
down); the card scrolls inside when it is taller than 94 % of the screen. Desktop: centred card, a short exit
animation on ✕ / backdrop / Esc. A package picked from the tariffs (or the quiz) shows on the left as a real ticket
(`.tkt`): red paper, brand + a ticket number, the direction, the package, what is in it, a perforated stub with the
price and a barcode, half-moon notches where it tears off; it drops in and catches a glint. On phones it turns
landscape above the form (stub on the right, no list). Nothing is sent yet — the form only shows «Дякуємо!» until a backend (or a
mail/CRM hook) exists. The consent line has no link: there is no privacy-policy page yet. Copy: `sectionsCopy.tariffs`.

### Phone weight
Every video has a phone cut `*-sm.mp4` (≤ 900 px screens, `<source media>` or `data-src-sm`): hero intro 2.7 MB →
0.58 MB (720×1280), self-wash film (2026-12-14: the client's touchless machine, `selfwash-play-v2*`) 3.5 MB desktop 1080p / 1.7 MB phones (9:16 centre cut), Urus film 2.3 → 0.6 MB,
journey 0.8 → 0.3 MB.

### Level hero slider
Four photos per level (`level-<slug>-v2.webp` + `-v2-s1..s3`; sources in `materials/approved/v3/slides-v2/`, hand wash + detailing studio regenerated to the brief), captions in
`i18n/levels.ts → slides`. The active thumbnail's progress line is the clock (CSS animation, 6 s); `animationend`
advances; hover / hidden tab pauses; reduced motion: manual only.

### Home sections + business data
**Current (all locales):** below the hero every home page runs the new design — `components/proto/DeltaSections.astro`
with the blocks `SelfWashScrub` · `Story` · `Directions` (`#services`: lead, key facts and the five visit steps of each
floor) · `Cases` (cards + pop-up) · garage (`#clients`) · `Protect` · `Tariffs` (three hand-wash
tickets, no tabs, + booking pop-up) · `Benefits` (all six cards on one screen, 2 × 3 grid, no pin — the client's
pick of 2026-12-04; `layout="stack"` brings back the scrolling deck) · `Quiz` · `Reviews` · `Journal` · `ContactsMap` (+ `GtaMap`; one screen since 2026-12-04: compact title, the map fills the rest, a
tighter card and legend — the contacts page keeps the tall map) and, as the bottom of the same panel, the site
footer (passed into `ContactsMap`'s slot: its glass fades in over the map's last 130 px; map controls lift by
`--map-foot`; on phones it simply continues the card). «Шлях вашого авто» (`Journey`) and the Limassol photo finale
were removed on 2026-12-07; the car-wash page shows the plain visit steps (`DirProcess`, `#process`) like the other
floors. On phones a bottom bar (`BottomNav`: services · prices · a raised red «book» button · contacts ·
WhatsApp — `business.whatsapp`, assumed to be the main phone number) slides in from block 02 and steps aside over
the footer; the level switch, level preview and self-wash HUD lift above it. Since 2026-12-03 the direction pages' key blocks are repeated on the home page — not every visitor opens a
floor; their words come from `i18n/directions.ts`, so a change there updates both. Their copy lives in `i18n/sections.ts`
(UA source, RU/EL working translations — review with a native speaker); every block takes `locale` (default `uk`,
so the UA direction/contacts pages are unchanged). RU/EL differences: the self-wash CTA goes to the self-wash tariffs
(`#pricing`) and the footer links only to pages that exist in that language; review texts stay in the language they
were written in. The previous RU/EL sections (`components/home/HomeSections.astro`, `i18n/home.ts`) are no longer
rendered on the home page (`SiteFooter` still reads its footer copy from `i18n/home.ts`).

**Previous layout:**
Client brief: `materials/source/client/2026-11-18_brief_vik_cars.txt` (00 = hand wash, 6 posts; −01 = detailing
studio: PPF, ceramic, tint, tuning; +01 = lounge). Layout after vonder.ai, in Inter Tight: centred statement
(words light up, inline glyphs) · hand-wash full bleed · three floor cards · detailing studio list with a sticky
image · lounge full bleed · visit rows · rotating "why" quotes · prices + booking form · Limassol full bleed.
`components/home/HomeSections.astro`, dark footer with the embossed wordmark `components/SiteFooter.astro`.
**Draft copy** in `i18n/home.ts` for the client to edit. **All real facts go into `config/business.ts`** (phone,
address, map, hours, prices, client logos, reviews); clients/reviews are `planned` in `config/site.ts` until data
arrives. Forms validate locally and send nothing until a backend is connected.

### Video → still handoff
Video and render share one frame with the render's exact aspect ratio; the video's extra
1 px column/row falls outside it, so both layers are pixel-aligned. From `VIDEO.handoffAt` (3.5 s) the video shows the
approved frame; the still is placed underneath and the video dissolves out on `ended` (0.6 s), which
also hides H.264 compression differences (~2/255 per channel, measured in Chrome).
Fallbacks: reduced motion, Save-Data, autoplay refusal, load error, >4 s without playback, or a page
opened mid-scroll → the still is shown directly.
