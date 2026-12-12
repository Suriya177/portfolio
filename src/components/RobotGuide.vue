<script setup>
// EVE-style flying robot guide (three.js, procedural model, no external asset).
// It hovers in the hero, then flies to a new dock beside each section as you scroll, saying a line per section.
// To use a real model later: build a THREE.Group in place of buildRobot() (see the "swap point" comment).
import { ref, computed, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { guide } from '../data'

const stage = ref(null), canvas = ref(null), bubble = ref(null)
const index = ref(0), ok = ref(true)
const line = computed(() => guide[index.value].say)
const nextHref = computed(() => '#' + guide[(index.value + 1) % guide.length].id)
const nextLabel = computed(() => (index.value === guide.length - 1 ? 'Back to top' : 'Next section'))
let raf, renderer, cleanup = []

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
const lerp = (a, b, t) => a + (b - a) * t
const WHITE = new THREE.Color(0xf2f4ff), GREY = new THREE.Color(0x9aa3c8)

// Robot dock per section. e = +1 / -1 parks it in the reserved right / left margin lane (style.css keeps content out of
// that lane), otherwise x is a viewport fraction. y = viewport fraction, s = size vs the hero, o = orbit rings visible.
// Side changes happen only twice: right -> left after Work, left -> right into Contact.
const DESK = [
  { x: 0.8, y: 0.46, s: 1, o: 1 },        // top (hero)
  { e: 1, y: 0.72, s: 0.42, o: 0 },       // about
  { e: 1, y: 0.72, s: 0.42, o: 0 },       // services
  { e: 1, y: 0.72, s: 0.42, o: 0 },       // work
  { e: -1, y: 0.72, s: 0.42, o: 0 },      // experience
  { e: -1, y: 0.72, s: 0.42, o: 0 },      // awards
  { x: 0.86, y: 0.3, s: 0.7, o: 0.6 },    // contact: free space beside the headline
]
const LANE = 88                          // px of extra margin reserved beside content (keep in sync with style.css --lane)
const MOBILE = [                         // phones have no spare margin: stay small in one corner
  { x: 0.8, y: 0.2, s: 0.55, o: 0.5 },
  ...[1, 2, 3, 4, 5].map(() => ({ x: 0.9, y: 0.82, s: 0.3, o: 0 })),
  { x: 0.8, y: 0.4, s: 0.5, o: 0.4 },
]

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(160,180,255,.55)'); r.addColorStop(1, 'rgba(100,120,255,0)')
  g.fillStyle = r; g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

// ---- swap point: replace this function with a GLTFLoader model if you get a .glb ----
function buildRobot(glow) {
  const root = new THREE.Group()
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf2f4ff, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.18 })
  const black = new THREE.MeshPhysicalMaterial({ color: 0x04050a, roughness: 0.1, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 })
  const lit = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false })
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m }

  const bot = new THREE.Group(); root.add(bot)

  // head
  const head = new THREE.Group(); head.position.y = 0.72; bot.add(head)
  add(head, new THREE.SphereGeometry(0.62, 48, 32), white).scale.set(1.2, 0.98, 1.02)
  add(head, new THREE.SphereGeometry(0.52, 48, 32), black, 0, 0.0, 0.42).scale.set(1.12, 0.86, 0.5)
  const eyes = new THREE.Group(); eyes.position.set(0, 0.03, 0.675); head.add(eyes)
  const eyeGeo = new THREE.TorusGeometry(0.1, 0.03, 10, 24, Math.PI), eyeMat = lit(0xe6f4ff)
  for (const sx of [-1, 1]) {
    add(eyes, eyeGeo, eyeMat, sx * 0.22, -0.04, 0)
    const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x8fb4ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.4 }))
    g.scale.set(0.55, 0.55, 1); g.position.set(sx * 0.22, 0, 0.03); eyes.add(g)
  }
  for (const sx of [-1, 1]) {       // ear pods with glowing rings
    const ear = add(head, new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), white, sx * 0.8, -0.02, 0); ear.rotation.z = Math.PI / 2
    const ring = add(head, new THREE.TorusGeometry(0.115, 0.02, 10, 32), lit(0x86a2ff), sx * 0.885, -0.02, 0); ring.rotation.y = Math.PI / 2
  }
  const ant = add(head, new THREE.CylinderGeometry(0.022, 0.022, 0.3, 8), white, 0.3, 0.7, 0); ant.rotation.z = -0.28
  add(head, new THREE.SphereGeometry(0.07, 16, 12), white, 0.36, 0.86, 0)

  // body
  add(bot, new THREE.SphereGeometry(0.5, 40, 28), white, 0, -0.42, 0).scale.set(0.8, 0.98, 0.72)
  add(bot, new THREE.TorusGeometry(0.095, 0.022, 10, 32), lit(0x93a9ff), 0, -0.3, 0.335)
  const arms = []
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(sx * 0.46, -0.16, 0); bot.add(pivot)
    const arm = add(pivot, new THREE.CapsuleGeometry(0.1, 0.3, 8, 16), white, sx * 0.07, -0.2, 0); arm.rotation.z = sx * 0.3
    pivot.userData.sx = sx; arms.push(pivot)
  }

  // halo under the robot
  const halo = new THREE.Group(); halo.position.y = -1.18; root.add(halo)
  add(halo, new THREE.TorusGeometry(0.66, 0.03, 12, 64), lit(0xdfe6ff)).rotation.x = Math.PI / 2
  add(halo, new THREE.TorusGeometry(0.66, 0.1, 12, 64), lit(0x6f86ff, 0.1)).rotation.x = Math.PI / 2
  const hg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x7f95ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.22 }))
  hg.scale.set(2.6, 1.0, 1); halo.add(hg)

  // orbit rings with travelling sparks (visible in the hero)
  const orbits = new THREE.Group(); orbits.position.y = -0.1; root.add(orbits)
  const orbitMats = [], sparks = []
  ;[[1.95, 1.2, 0.3, 0.55, 0.9], [2.8, 1.32, -0.42, 0.28, 0.6]].forEach(([r, tiltX, tiltZ, op, sp], k) => {
    const g = new THREE.Group(); g.rotation.set(tiltX, 0, tiltZ); orbits.add(g)
    const m = new THREE.MeshBasicMaterial({ color: 0x8fa2ff, transparent: true, opacity: op, depthWrite: false, toneMapped: false }); m.userData.base = op; orbitMats.push(m)
    add(g, new THREE.TorusGeometry(r, 0.006, 6, 160), m)
    const sm = new THREE.MeshBasicMaterial({ color: 0xe8edff, transparent: true, toneMapped: false }); sm.userData.base = 1; orbitMats.push(sm)
    const spark = add(g, new THREE.SphereGeometry(0.05, 12, 10), sm)
    const sg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x8fa2ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.4 }))
    sg.scale.set(0.45, 0.45, 1); spark.add(sg)
    sparks.push({ spark, r, sp, ph: k * 2.1 })
  })
  return { white, root, bot, head, eyes, arms, halo, orbits, orbitMats, sparks }
}

onMounted(() => {
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true }) }
  catch { ok.value = false; return }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.85
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 4, 5); scene.add(key)
  const rim = new THREE.PointLight(0x6f7dff, 40, 0, 2); rim.position.set(3.5, 1.5, -2.5); scene.add(rim)
  const under = new THREE.PointLight(0x7b8cff, 8, 0, 2); under.position.set(0, -2, 1.5); scene.add(under)
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100); cam.position.set(0, 0, 14)
  const R = buildRobot(glowTexture()); scene.add(R.root)

  let side = 600
  const resize = () => {
    side = Math.round(Math.min(760, Math.max(300, innerHeight * 0.8)))
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(side, side, false)
    stage.value.style.setProperty('--side', side + 'px')
    measure()
  }
  let bw = 240, bh = 100
  const measure = () => { if (bubble.value) { bw = bubble.value.offsetWidth; bh = bubble.value.offsetHeight } }
  window.addEventListener('resize', resize)

  const mouse = { x: innerWidth * 0.5, y: innerHeight * 0.5 }
  const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
  window.addEventListener('pointermove', onMove, { passive: true })

  const els = guide.map((g) => document.getElementById(g.id))
  const cur = { x: 0.8, y: 0.46, s: 1, o: 1 }, vel = { x: 0 }
  let prog = 0, last = performance.now(), prevIdx = -1, showUntil = performance.now() + 9000
  let blinkAt = last + 2500, wave = 0, px = 0

  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000); last = now
    const t = now / 1000, vw = innerWidth, vh = innerHeight, y = scrollY
    const D = vw < 700 ? MOBILE : DESK

    // scroll progress through the sections: 0 = hero ... 6 = contact; the robot flies in the second half of each gap
    const maxY = Math.max(1, document.documentElement.scrollHeight - vh)
    const ref = y + vh * (0.5 + 0.5 * Math.min(1, y / maxY))
    const tops = els.map((e, i) => (i === 0 ? 0 : e ? e.getBoundingClientRect().top + y : Infinity))
    let i = tops.length - 1; while (i > 0 && ref < tops[i]) i--
    const f = i === tops.length - 1 ? 0 : (ref - tops[i]) / (tops[i + 1] - tops[i])
    prog = i + smooth(0.5, 1, f)
    const a = D[i], b = D[Math.min(i + 1, D.length - 1)], e = smooth(0.5, 1, f)
    const gut = Math.min(64, Math.max(20, vw * 0.04)), laneX = (gut + LANE) / 2
    const ax = (d) => (d.e ? (d.e > 0 ? vw - laneX : laneX) / vw : d.x)
    const tx = lerp(ax(a), ax(b), e), ty = lerp(a.y, b.y, e) - Math.sin(e * Math.PI) * 0.09
    const ts = lerp(a.s, b.s, e), to = lerp(a.o, b.o, e)

    const k = 1 - Math.exp(-dt * (reduced ? 80 : 1.4))
    const ox = cur.x
    cur.x += (tx - cur.x) * k; cur.y += (ty - cur.y) * k; cur.s += (ts - cur.s) * k; cur.o += (to - cur.o) * k
    vel.x += (((cur.x - ox) * vw) / Math.max(dt, 0.001) - vel.x) * 0.1   // px / s, smoothed

    const near = Math.round(prog)
    if (near !== prevIdx) { prevIdx = near; index.value = near; showUntil = now + 4500; wave = now + 1800; requestAnimationFrame(measure) }

    // place the stage so the robot sits at (cur.x, cur.y)
    const cx = cur.x * vw, cy = cur.y * vh, bob = reduced ? 0 : Math.sin(t * 1.5) * 0.09
    stage.value.style.transform = `translate3d(${(cx - side / 2).toFixed(1)}px, ${(cy - side / 2).toFixed(1)}px, 0) scale(${cur.s.toFixed(3)})`

    // on light sections the white shell shades down to a soft blue-grey so it stays readable (no haze)
    R.white.color.lerpColors(WHITE, GREY, parseFloat(document.documentElement.style.getPropertyValue('--theme-t')) || 0)
    // robot pose
    R.root.position.y = bob
    R.halo.position.y = -1.18 - bob; R.halo.scale.setScalar(1 + Math.sin(t * 2.2) * 0.04)
    const lean = THREE.MathUtils.clamp(vel.x / 1400, -0.5, 0.5)
    R.bot.rotation.z += (-lean - R.bot.rotation.z) * 0.1
    R.bot.rotation.y += (lean * 1.2 - R.bot.rotation.y) * 0.08
    const dx = THREE.MathUtils.clamp((mouse.x - cx) / (vw * 0.5), -1, 1), dy = THREE.MathUtils.clamp((mouse.y - cy) / (vh * 0.5), -1, 1)
    R.head.rotation.y += (dx * 0.5 - R.head.rotation.y) * 0.08
    R.head.rotation.x += (dy * 0.28 - R.head.rotation.x) * 0.08
    // blink
    if (now > blinkAt) { px = now; blinkAt = now + 2600 + Math.random() * 2600 }
    const bl = now - px < 140 ? 0.12 : 1; R.eyes.scale.y += (bl - R.eyes.scale.y) * 0.5
    // arms: idle sway, waving at the start of every section
    const waving = now < wave
    R.arms.forEach((p) => {
      const sx = p.userData.sx, want = waving && sx > 0 ? 2.3 + Math.sin(t * 11) * 0.35 : sx * (0.12 + Math.sin(t * 1.5 + sx) * 0.06)
      p.rotation.z += (want - p.rotation.z) * 0.14
    })
    // orbit rings
    R.orbits.visible = cur.o > 0.02
    R.orbitMats.forEach((m) => (m.opacity = m.userData.base * cur.o))
    R.sparks.forEach(({ spark, r, sp, ph }) => spark.position.set(Math.cos(t * sp + ph) * r, Math.sin(t * sp + ph) * r, 0))
    R.orbits.rotation.y = Math.sin(t * 0.3) * 0.1

    // speech bubble: sits up-and-beside the robot, flips to the other side near the edge, fades out after a while
    const el = bubble.value
    if (el) {
      const rh = side * 0.35 * cur.s, ax = cx + rh * 0.3, flip = ax + bw + 24 > vw
      let by = cy - rh * 0.42; if (by - bh < 76) by = 76 + bh
      el.style.setProperty('--x', `${(flip ? cx - rh * 0.3 : ax).toFixed(1)}px`)
      el.style.setProperty('--y', `${by.toFixed(1)}px`)
      el.classList.toggle('flip', flip); el.classList.toggle('show', now < showUntil || el.matches(':hover'))
    }
    renderer.render(scene, cam)
  }
  resize(); raf = requestAnimationFrame(frame)

  cleanup.push(() => {
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove)
    scene.traverse((o) => { o.geometry?.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { x.map?.dispose(); x.dispose() }) })
    pm.dispose(); renderer.dispose()
  })
})
onUnmounted(() => cleanup.forEach((f) => f()))
</script>
<template>
  <div v-show="ok" class="guide" aria-live="polite">
    <div ref="stage" class="stage"><canvas ref="canvas" aria-hidden="true"></canvas></div>
    <div ref="bubble" class="bubble">
      <p>{{ line }}</p>
      <a class="next" :href="nextHref" :aria-label="nextLabel" :title="nextLabel">
        <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M5 3h8v8" /></svg>
      </a>
    </div>
  </div>
</template>
<style>
.guide { position: fixed; inset: 0; z-index: 40; pointer-events: none; }
.guide .stage { position: absolute; left: 0; top: 0; width: var(--side, 600px); height: var(--side, 600px); will-change: transform; }
.guide canvas { width: 100%; height: 100%; display: block; }
.bubble {
  position: absolute; left: 0; top: 0; max-width: min(250px, 64vw); display: flex; gap: .7rem; align-items: flex-end;
  padding: .9rem 1rem .9rem 1.15rem; border-radius: 22px; border: 1px solid rgba(169,171,255,.45);
  background: rgba(12,12,22,.84); backdrop-filter: blur(12px); color: var(--sand); font-size: .92rem; line-height: 1.4;
  transform: translate(calc(var(--x, 0px) + 8px), calc(var(--y, 0px) - 100%)) scale(.94); transform-origin: 0 100%;
  opacity: 0; transition: opacity .5s var(--ease-out), transform .5s var(--ease-out); pointer-events: none;
}
.bubble.show { opacity: 1; pointer-events: auto; transform: translate(calc(var(--x, 0px) + 8px), calc(var(--y, 0px) - 100%)); }
.bubble.flip { transform: translate(calc(var(--x, 0px) - 100% - 8px), calc(var(--y, 0px) - 100%)) scale(.94); transform-origin: 100% 100%; }
.bubble.flip.show { transform: translate(calc(var(--x, 0px) - 100% - 8px), calc(var(--y, 0px) - 100%)); }
.bubble::after { content: ''; position: absolute; bottom: -7px; left: 22px; width: 14px; height: 14px; background: rgba(12,12,22,.96); border: 1px solid rgba(169,171,255,.45); border-width: 0 1px 1px 0; transform: rotate(45deg); }
.bubble.flip::after { left: auto; right: 22px; }
.bubble p { flex: 1; }
.next { flex: none; display: grid; place-items: center; width: 1.45rem; height: 1.45rem; border-radius: 50%; background: rgba(238,236,232,.12); transition: background .3s, color .3s; }
.next:hover { background: var(--sand); color: var(--ink); }
@media (max-width: 600px) { .bubble { font-size: .82rem; padding: .7rem .8rem .7rem .95rem; } }
</style>
