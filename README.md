# SuRiYa Portfolio — v0.0

A single-page personal portfolio: dark/light scrolling sections, a **WebGL particle portrait** that
reacts to the cursor, scroll-driven particle formations, and a footer where the dots form the name.

> **How to use this file:** it is written so a human *or any AI assistant* can pick the project up cold.
> Read sections 1–4 to understand it, section 9 to change things, and section 12 for a ready-to-paste
> AI hand-off prompt.

---

## 1. At a glance

| | |
|---|---|
| **Version** | v0.0 (first complete build) |
| **Stack** | Vue 3 (SFCs) · Vite 6 · three.js (WebGL) · Lenis (smooth scroll) · plain CSS |
| **Font** | General Sans (self-hosted, weights 300/400/500/600) |
| **Dev command** | `npm run dev` → http://localhost:5173/ (also exposed on the LAN, `--host`) |
| **Build** | `npm run build` → static files in `dist/` (host anywhere) |
| **Backend / DB** | None. 100% static. |
| **Content lives in** | `src/data.js` (almost all text) |

Design inspiration: a reference portfolio the owner liked (dark/sand palette, numbered chapters, dotted
portrait, name marquee, floating dock). **All code, copy, images and effects here are original** —
nothing is copied from that site.

---

## 2. Run it

```bash
cd /home/agaram/suriya/project/neo
npm install          # first time only
npm run dev          # dev server with hot reload, port 5173
npm run build        # production build -> dist/
npm run preview      # serve the built dist/ locally
```

Requires Node 18+ (built on Node 20). Test on a phone on the same Wi-Fi via the **Network** URL that
`npm run dev` prints.

---

## 3. Project map

```
neo/
├─ index.html                 page shell: <title> (just "SuRiYa"), meta description, theme-color, favicon links
├─ package.json / vite.config.js
├─ public/
│  ├─ favicon.png             256px tab icon  ┐
│  ├─ favicon-32.png          32px tab icon   │ all generated from SuRiYa-icon.png
│  ├─ favicon.ico             16/32/48 icon   │ (full image, not cropped) — see "Change the tab icon"
│  ├─ apple-touch-icon.png    180px phone home-screen icon ┘
│  └─ fonts/GeneralSans-{300,400,500,600}.woff2     (self-hosted fonts)
└─ src/
   ├─ main.js                 creates the Vue app; registers the v-reveal directive
   ├─ App.vue                 page order + Lenis smooth scroll
   ├─ style.css               design tokens, section themes, shared classes
   ├─ fonts.css               @font-face for General Sans
   ├─ data.js                 ★ ALL the text content (edit here first)
   ├─ assets/
   │  ├─ cutout.webp          background-removed portrait (used by the particle system) ★
   │  └─ portrait.webp        old arch-framed photo — currently UNUSED, safe to delete
   └─ components/
      ├─ ThemeBlend.vue       slow dark↔light background blend while scrolling
      ├─ ParticleField.vue    ★ the WebGL particle system (largest file)
      ├─ CursorDot.vue        custom white cursor dot (native cursor hidden)
      ├─ NavBar.vue           top bar — visible on the home screen only
      ├─ Hero.vue             headline, buttons, portrait frame (empty div the particles fill)
      ├─ Marquee.vue          scrolling name strip
      ├─ About.vue            (01) summary + 4 stat boxes
      ├─ Services.vue         (02) what I do + skills table
      ├─ Work.vue             (03) project cards + "Also built" list
      ├─ Experience.vue       (04) timeline + leadership card
      ├─ Recognition.vue      (05) awards + (06) off the clock
      ├─ Contact.vue          (07) contact + the footer name target
      └─ Dock.vue             floating bottom nav pill
```

Files in the project root that are **not** part of the site: `SuRiYa.jpeg` (original photo),
`Suriya_N_Master_Professional_Data.pdf` (source content), `SuRiYa-icon.png` (master image for the tab icon),
`SuRiYa-new.png`. They are inputs, not code.

---

## 4. How the page is assembled (workflow)

`App.vue` renders, in this order:

```
<ThemeBlend/>  <ParticleField/>  <CursorDot/>  <NavBar/>
<main>  Hero → Marquee → About → Services → Work → Experience → Recognition  </main>
<Contact/>  <Dock/>
```

Layering (bottom → top):

1. `<html>` background colour — **set by `ThemeBlend`** (dark `#0a0a0a` ↔ sand `#eeece8`).
2. `<canvas class="particles">` — **fixed, full-screen, `z-index:0`**, drawn by `ParticleField`.
3. `<main>` and the footer — `position:relative; z-index:1`. **Sections have transparent
   backgrounds**, so the canvas and the blended page colour show through behind the text.
4. Nav, dock, cursor dot — fixed, above everything.

Each section is a `.sec` with a theme class: `.dark` or `.light`. Those classes only set **text/line/card
colours** (CSS variables `--fg`, `--muted`, `--line`, `--card`). The *background* is the shared blend.

Scroll animation of text uses the tiny `v-reveal` directive (`main.js`): an `IntersectionObserver`
adds `.in` the first time an element is 15% visible.

---

## 5. Editing content (the common task)

Almost everything is in **`src/data.js`**:

| Export | What it controls |
|---|---|
| `profile` | name (`SuRiYa`), role, tagline, location, timezone, email, LinkedIn, GitHub, About summary |
| `stats` | the four boxes in About |
| `services`, `skills` | section 02 cards and the skills table |
| `work`, `more` | section 03 big cards and the "Also built" list |
| `experience` | section 04 timeline |
| `awards` | section 05 table rows `[date, title, subtitle]` |
| `leadership`, `offClock` | leadership card and "Off the clock" |

Text that is **not** in `data.js` (edit in the component):

| Text | File |
|---|---|
| Hero headline "Infrastructure you never have to think about" + sub line + buttons | `Hero.vue` |
| Hero location label ("Tamil Nadu") and the clock | `Hero.vue` |
| Section headlines (About "AI-powered, **cloud-minded**, always automating.", etc.) | each section's `.vue` |
| Contact headline "Let's build something **reliable.**" | `Contact.vue` |
| Browser tab title (currently just **SuRiYa**) / meta description | `index.html` |
| The word the footer particles spell (`'SuRiYa'`) | `ParticleField.vue` → `namePoints(N, 'SuRiYa')` |
| Dock/Nav link labels | `Dock.vue`, `NavBar.vue` |

Bold emphasis inside headlines is a `<b>` tag.

**Swap the photo:** replace `src/assets/cutout.webp` with a new *transparent-background* portrait
(roughly 704×1200, same aspect ratio). Dots are generated from this image's brightness. If the aspect
ratio changes, update `704 / 1200` in `Hero.vue` (`aspect-ratio`) and `uAspect` in `ParticleField.vue`.
To make a cut-out: `pip install "rembg[cpu,cli]"` then `rembg i photo.jpg cutout.png`, crop to the
subject, save as `.webp`.

**Change the tab icon (favicon):** put the new square image in the project root (currently
`SuRiYa-icon.png`, 1254×1254, used in full with no crop), then regenerate the four files in `public/`:

```bash
python3 - <<'EOF'
from PIL import Image          # pip install pillow
im = Image.open('SuRiYa-icon.png').convert('RGB')   # must be square
for name, size in [('favicon.png',256), ('favicon-32.png',32), ('apple-touch-icon.png',180)]:
    im.resize((size,size), Image.LANCZOS).save('public/'+name, optimize=True)
im.resize((48,48), Image.LANCZOS).save('public/favicon.ico', sizes=[(16,16),(32,32),(48,48)])
EOF
```

`index.html` already links all four. Browsers cache favicons hard — close and reopen the tab (or hard reload)
to see a new one. With a black-background photo the face is small at 32px; for a bigger face, crop the
image to a tight square before resizing.

**Privacy note:** `data.js` contains contact details because they render on the page. Don't paste that
file into public tools if you don't want those shared.

---

## 6. Design system (`src/style.css`)

| Token | Value |
|---|---|
| `--ink` | `#0a0a0a` (dark) |
| `--sand` | `#eeece8` (light) |
| `--accent` / `--accent-light` | `#5b5fe0` / `#a9abff` |
| `--live` | `#3ddc84` (the "open to opportunities" dot) |
| `--font` | General Sans; `--mono` for chapter labels |
| `--gutter` | `clamp(1.25rem, 4vw, 4rem)` — page side margin |

Shared classes: `.sec` (section padding), `.dark`/`.light`, `.chapter` (the `(01) About me` label),
`.h2` (big light headline), `.btn` / `.fill` / `.ghost`, `.reveal`/`.in`.

---

## 7. The particle system (`ParticleField.vue`) — the clever part

One `THREE.Points` object with **N dots** (≈ 30–40k on desktop; N = number of opaque pixels sampled from
`cutout.webp`). Every dot has three fixed attributes and moves between **states** purely in the vertex
shader, driven by a few uniforms updated each frame.

### 7.1 Per-dot attributes
| Attribute | Meaning |
|---|---|
| `aFrom` (x, y, lum) | its position in the portrait + the pixel brightness (drives dot size) |
| `aTo` (x, y) | its position inside the footer **name** (random pixel of the rendered text) |
| `aSeed` (3 random) | per-dot randomness for stagger, wobble, formation placement |

### 7.2 The three states, and how they blend
```
 PORTRAIT ──(uA: scroll leaves hero)──▶ SECTION FORMATION ──(uB: footer in view)──▶ NAME
```
- **Portrait**: dots sit on the photo, sized by brightness, sway/shimmer, lean toward the pointer. Near the
  pointer they **fade and thin out** (`near`), revealing the real B&W photo underneath.
- **Section formation** (`uM` = 1…5, fractional while flowing between sections):

  | `uM` | Section | Formation |
  |---|---|---|
  | 1 | About | wavy data streams in alternating lanes |
  | 2 | Services | infrastructure grid that slides with scroll |
  | 3 | Work | elliptical orbits |
  | 4 | Experience | wide soft particle rivers on both edges (right wider) |
  | 5 | Recognition | sparks rising |

  Each dot also wobbles on its own small orbit so formations read as particles, not lines. Field dots
  lean lightly toward the cursor.
- **Name**: dots condense into the text; hovering **scatters** them away from the cursor and they ease back.

### 7.3 Two meshes in one scene
1. `photo` mesh — a textured quad of the cut-out, drawn **only inside a soft circle around the cursor**,
   in black & white (shader `PHOTO_FRAG`). It fades out when scrolled away (`uHide`).
2. `points` — the dots (vertex shader `VERT`, fragment shader `FRAG`).

### 7.4 JS side (the `frame()` loop)
- Reads `getBoundingClientRect()` of `[data-particle="portrait"]` (in `Hero.vue`) and
  `[data-particle="name"]` (in `Contact.vue`) so the dots **follow the layout** at any screen size.
- `formationIndex()` maps scroll position → `uM` using the section tops (`about, services, work,
  experience, awards`).
- Scroll-driven values (`uA`, `uM`, `uB`) are **eased over time** (`RATE`) so fast scrolling can't snap.
- Dot colour blends from sand (on dark pages) to ink (on light pages) using `--theme-t`, which `ThemeBlend` writes on `<html>`.
- Falls back gracefully: no WebGL or `prefers-reduced-motion` → adds `html.no-webgl`, and `Hero.vue`
  shows the static cut-out image instead.

### 7.5 Tuning knobs (search for the exact string in `ParticleField.vue`)
| Want to change | Find this | Notes |
|---|---|---|
| Portrait **dot size** | `portraitSize = uSpacing * (.3 + aFrom.z * .45)` | smaller numbers = finer |
| Portrait **brightness/opacity** | `fade * .55` | higher = brighter |
| Portrait **shadow lift** (face visibility) | `** 0.75` in the `pts.forEach` after `percentile` | lower = brighter shadows; very low flattens the face |
| Portrait **density** | `window.innerWidth < 700 ? 7 : 5` | pixel step: smaller = more dots (slower) |
| **Reveal circle** size | `Math.min(110, Math.max(56, innerWidth * 0.058))` | px radius around the cursor |
| Reveal **softness** | `smoothstep(uLens * 1.05, uLens * .2, …)` and `pow(…, 1.5)` in `PHOTO_FRAG` | |
| **Transition speed** | `const RATE = 1.6` | lower = slower / floatier |
| Mid-page **particle visibility** | `fieldSize = fv.z * 1.12`, `step(aSeed.z, .52)`, `.4 * keep` | size / count / opacity |
| Cursor **pull** on field dots | `smoothstep(300., 0., dm) * 20.` | px of pull |
| Footer name **scatter** | `nv * 46.` and `smoothstep(150., 0., nl)` | strength / radius |
| Experience **side bands** width | `vw * .13` (appears twice) and `.88` (left fade) | change both `.13` together |
| Footer name **word** | `namePoints(N, 'SuRiYa')` | |

> **Gotcha:** the shader is a template string. A typo shows up as a GLSL compile error in the browser
> console, not in the Vite build. Always check the console after editing it.

---

## 8. Other behaviours

- **ThemeBlend.vue** — for each dark↔light section boundary the page colour starts fading when the
  boundary is 90% down the screen and finishes at 35% (`smooth(vh*.9, vh*.35, top)`), then is eased in
  time (`dt * 4`). Writes `html.style.backgroundColor` and `--theme-t`. Section themes are read from the
  `.light` class on `.hero, .marquee, .sec` elements in document order.
- **CursorDot.vue** — only when `(pointer: fine)`. Hides the native cursor everywhere
  (`html.has-cursor * { cursor:none !important }`), grows to 22px over links/buttons.
- **NavBar.vue** — shown only while `scrollY < innerHeight * 0.5` (home screen); slides away otherwise. The
  bottom **Dock** handles navigation everywhere else.
- **Lenis** — smooth scrolling, started in `App.vue` (skipped for reduced-motion).
- **Responsive** — breakpoints at 900px and 600px (and 640px for Work cards): hero stacks, portrait scales,
  Services/Work go to 1–2 columns, bottom padding clears the dock, particle canvas uses a lower pixel
  ratio on phones, touch-end releases the photo reveal.
- **Fonts** — General Sans files in `public/fonts`, declared in `src/fonts.css`.

---

## 9. Common changes — recipes

| Task | Do this |
|---|---|
| Change a number in the stat boxes | `stats` in `src/data.js` |
| Add a project card | add an object to `work` in `src/data.js` (`tag, title, body, stack[]`) |
| Add a job | add to `experience` (newest first) |
| Add an award | add `['Mon YYYY', 'Title', 'Subtitle']` to `awards` |
| Add a new section | create `components/X.vue` with `<section class="sec dark|light">`, add it to `App.vue`; ThemeBlend picks its theme automatically. To give it its own particle formation, add a `form()` branch (mode 6+) and extend `formationIndex()` + the `min(m0 + 1., 5.)` cap. |
| Change accent colour | `--accent` / `--accent-light` in `style.css` and the `vec3(.36,.38,.9)` accent dots in `FRAG` |
| Rename the brand | `profile.name` in `data.js` + `namePoints(...)` + `index.html` title/meta |
| Change theme of a section | swap its `dark`/`light` class |
| Deploy | `npm run build` then upload `dist/` to any static host (Netlify, S3+CloudFront, Nginx…) |

---

## 10. Verification checklist (before shipping a change)

1. `npm run build` passes.
2. Open the dev URL; **browser console is clean** (watch for GLSL errors).
3. Scroll the whole page on desktop: hero reveal, formation per section, theme fades, footer name + hover.
4. Resize / device-emulate **390px, 768px, 1024px**: no horizontal scrollbar, dock doesn't hide content.
5. Reduced-motion on (OS setting) → static photo shown, no errors.

---

## 11. Known limits / ideas for v0.1+

- Particle motion was verified with software-rendered screenshots; **always eyeball it in a real browser/phone**.
- The portrait is dots, so the face is suggestive, not photographic — the cursor reveal shows the real photo.
- `src/assets/portrait.webp` is unused (delete when convenient).
- Not built (no data yet): testimonials, blog, certifications, GitHub project links, bilingual version, a
  3D "story" mode.
- Possible upgrades: add GitHub/live links to project cards, a contact form, certifications section,
  analytics, Open Graph preview image, sitemap/robots, hosting + CI pipeline (GitLab CI/CD).
- Source control: at the time of v0.0 the work is **not committed**. Commit it before big changes so you can
  roll back (`git add -A && git commit -m "portfolio v0.0"`).

---

## 12. Ready-to-paste prompt for another AI assistant

```text
You are working on a Vue 3 + Vite + three.js portfolio ("SuRiYa Portfolio v0.0").
Read PORTFOLIO_V0.0.md first — it documents the file map, data model and the particle system.

Rules:
- Content/text lives in src/data.js; headlines live in the section components.
- Do not change src/components/ParticleField.vue shaders unless the task is about the particles;
  if you do, keep the uniform names and re-check the browser console for GLSL errors.
- Sections have transparent backgrounds; page colour is driven by ThemeBlend.vue. Do not give sections
  solid backgrounds.
- Keep it static (no backend). Keep responsive behaviour at 390 / 768 / 1024 px.
- Before editing: briefly state the plan and ask me to confirm. Do not commit or push unless I ask.
- After editing: run `npm run build` and tell me what you verified and what you could not.

My task: <describe the change here>
```

---
