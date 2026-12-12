# SuRiYa Portfolio — v1.0

v0.0 plus: a **new home page** (large, centred particle portrait; left-aligned intro) and a **flying EVE-style
robot guide** that follows you down the page, parked in a reserved margin lane so it never covers content.

> Read `PORTFOLIO_V0.0.md` first for the base architecture (stack, file map, data model, particle system).
> This file only documents what **changed** in v1.0.

---

## 1. What's new

| Area | v0.0 | v1.0 |
|---|---|---|
| Home page | Headline "Infrastructure you never have to think about", portrait in the right column | "Hi, I'm **Suriya N**", role, rule, tagline, round arrow + "Let's talk", dotted globe + "Chennai, India · Available Worldwide", "Scroll to explore". Particle portrait **centred and large**, running off the bottom edge |
| Portrait | Dots + real B&W photo revealed under the cursor | **Particles only** (no photo reveal). Finer, brighter stipple; shadows drop out so face/hair read; cursor scatters nearby dots |
| Robot guide | — | `RobotGuide.vue`: procedural three.js robot, speech bubble, scroll-driven flight |
| Light sections | Dark dots at full strength | Dots dimmed (~45%) and small text gets a sand halo so text stays readable |
| Nav / Dock | — | **Unchanged** (the template's Site/Story/EN pill and "Nominee" tab were intentionally not added) |

Stack unchanged: Vue 3 · Vite 6 · three.js · Lenis · plain CSS. No new dependencies
(`RoomEnvironment` comes from three's own `examples/jsm`).

---

## 2. Files changed / added

```
src/components/RobotGuide.vue   NEW   robot model, flight path, speech bubble
src/components/Hero.vue         REWRITTEN  new home layout
src/components/ParticleField.vue EDITED   photo reveal removed; dot look; light-theme dimming (uDim)
src/App.vue                     EDITED    mounts <RobotGuide/>
src/data.js                     EDITED    profile.fullName, profile.city, new `guide` export
src/style.css                   EDITED    --lane margin lane; light-section text halo
```

---

## 3. Home page (`Hero.vue`)

- Layout: `.photo` (the particle target, `data-particle="portrait"`) is absolutely positioned at `left: 47%`,
  `height: min(104svh, 92vw)`; `.copy` sits on the left; `.place` (globe) bottom-left; `.scroll` bottom-right.
- Text comes from `data.js`: `profile.fullName` ("Suriya N"), `profile.role`, `profile.city`. The tagline
  ("Building reliable systems. Automating possibilities.") is in `Hero.vue`.
- The globe is pure CSS (a dot grid sliding inside a lit sphere), no image or WebGL.
- Mobile (≤900px): portrait centred behind the text, text anchored to the bottom, scroll hint hidden.

---

## 4. Particle changes (`ParticleField.vue`)

| Change | Where |
|---|---|
| Photo mesh, texture and its shaders **removed** (portrait is particles only) | whole `PHOTO_*` block deleted |
| Finer dots: `uSpacing * (.2 + aFrom.z * .46)` | `portraitSize` |
| Brighter, shadow gating: `float lit = smoothstep(.0, .3, aFrom.z + (aSeed.z - .5) * .3)` then `fade * .85 * lit` | `alpha` |
| Lower body less faded: `mix(.3, 1., …)` | `fade` |
| Denser sampling: step `4` px desktop / `6` mobile | `portraitPoints(...)` call |
| **Light-section dimming**: new uniform `uDim = 1 - 0.55 * --theme-t`, multiplies `vAlpha`, shrinks `gl_PointSize` up to 20% | `frame()` + vertex shader |

Tuning: make the face brighter → lower the first value in `smoothstep(.0, .3, …)` or raise `.85`; quieter dots
on light sections → raise `0.55`.

---

## 5. Robot guide (`RobotGuide.vue`)

### 5.1 How it is built
- A **small fixed canvas** (not full-screen: `side ≈ 0.8 × viewport height`, max 760px) with its own
  `WebGLRenderer`, moved around with a CSS `transform` each frame. Cheap, and the bubble can follow it in DOM.
- Model is **procedural** (`buildRobot()`): glossy white head/body (`MeshPhysicalMaterial`), black visor, glowing
  "smile" eye arcs, ear pods with blue rings, antenna, capsule arms, glowing halo ring, two orbit rings with
  travelling sparks (hero only). Lit with `RoomEnvironment` + key and rim lights. No external asset.
- **Swap point:** to use a real model, replace `buildRobot()` with a `GLTFLoader` group that returns the same
  handles (`root, bot, head, eyes, arms, halo, orbits, orbitMats, sparks, white`) — or simplify the animation block.

### 5.2 Behaviour
- Scroll progress runs 0 (hero) … 6 (contact) over the sections `top, about, services, work, experience, awards,
  contact`. The robot flies during the **second half** of each gap, so it arrives as the next section reaches the
  middle of the screen. `ref` stretches to the page bottom so Contact is always reachable.
- Motion is eased in time (`k = 1 - exp(-dt * 1.4)`; lower = slower, floatier). A small arc is added mid-flight
  (`* 0.09`).
- Idle: bob, halo pulse, blink every ~2.6–5s. Moving: leans into the direction of travel. Head and eyes track the
  pointer. The right arm waves when a new section starts.
- `prefers-reduced-motion`: snaps to positions, no bob. No WebGL: the whole guide hides.

### 5.3 Docking — the margin lane (important)
Almost every section is full-width, so to guarantee the robot **never covers content** it parks in a reserved
margin lane instead of floating over text.

| Sections | Lane |
|---|---|
| Hero | free space on the right (large, with orbit rings) |
| About, Services, Work | **right** lane |
| Experience, Awards | **left** lane |
| Contact | free space beside the headline |

The robot changes side only **twice**: right → left after Work, left → right into Contact. While flying across it
briefly passes over whatever is on screen — unavoidable, and it only happens twice.

- The lane is `--lane: 88px` in `style.css` (extra padding on those sections at ≥1000px). `LANE = 88` in
  `RobotGuide.vue` **must match**. Docks are the `DESK` array (`e: +1/-1` = right/left lane, otherwise `x` as a
  viewport fraction; `y`, `s` = size vs hero, `o` = orbit rings).
- Below 1000px there is no spare margin: the `MOBILE` array keeps the robot small in one corner, so it may cover
  a little text on phones/tablets.

### 5.4 Speech bubble
- Text per section is the `guide` array in `src/data.js` (`{ id, say }`, `id` = section element id).
- Dark glass bubble beside the robot, flips sides near the screen edge, auto-hides **~4.5s** after each section
  change (stays while hovered). The arrow button is a normal anchor to the next section (Lenis handles the
  smooth scroll); on the last section it goes back to the top.
- The bubble is wider than the lane, so it overlaps content while visible. To avoid that entirely, show it only in
  the hero (`showUntil` logic in `frame()`).

### 5.5 Light sections
The robot's white shell lerps to a blue-grey (`WHITE` → `GREY`, driven by `--theme-t`) so it stays visible against
the sand background. The blue aura (halo glow, spark glows, under-light) was deliberately dimmed so it does not
hide the robot.

---

## 6. Readability on light sections (`style.css`)

```css
.light :is(.muted, .lead, .chapter, dt, dd, h3, .d, .aw b, .big) { text-shadow: 0 0 2px/5px/9px var(--sand); }
```
Combined with the dimmed dots (§4) so small text never blends into the particles. Big headlines (`.h2`) are
left untouched. If a halo shows around text, reduce the shadow radii; if dots still bother, mask them away from
text in the shader (not implemented — heavier, reads layout every frame).

---

## 7. Run, build, verify

```bash
npm install     # first time
npm run dev     # http://localhost:5173/  (also on the LAN, --host)
npm run build   # -> dist/
```

Checklist:
1. `npm run build` passes (a >500 kB chunk warning is expected: three.js).
2. Browser console clean (watch for GLSL errors after shader edits).
3. Scroll the full page on desktop: hero, lane docks per section, the two side switches, bubble text per section,
   light-section legibility, footer name.
4. Check 390 / 768 / 1024px: no horizontal scroll, robot stays small and in a corner on narrow screens.
5. Reduced-motion on → static portrait, robot snaps with no bob.

Verified during development with headless-Chrome screenshots (software rendering). **Always eyeball motion on a
real browser and phone.**

---

## 8. Known limits / next ideas

- The robot is a close look-alike, not a copy of the template art. For an exact match, supply a `.glb` and swap
  `buildRobot()` (§5.1).
- The portrait face is softer than the template; limited by the dark source cut-out (`src/assets/cutout.webp`).
- Not built from the template (deliberately): "W. Nominee" side tab, Site/Story/EN pill, Menu pill. "Story" mode
  and language switch have no content yet.
- Bubble overlaps content briefly (§5.4); phones may have small overlaps (§5.3).
- Source control: nothing from v1.0 is committed. Commit when you are happy:
  `git add -A && git commit -m "portfolio v1.0"` (user-run; not done automatically).

---

*End of PORTFOLIO_V1.0.md*
