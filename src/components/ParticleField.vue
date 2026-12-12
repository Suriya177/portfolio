<script setup>
// WebGL particle system (three.js):
//  1. the portrait is built from dots sized by brightness, sways at rest and leans to the pointer
//  2. scrolling releases the dots into a drifting field that moves with the page
//  3. near the footer the dots condense into the name
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import cutoutUrl from '../assets/cutout.webp'

const canvas = ref(null)
let raf, renderer, ro, cleanup = []

const VERT = /* glsl */ `
  uniform vec3 uFrom;      // portrait: centre x, centre y (CSS px, y down), height px
  uniform vec3 uTo;        // name: centre x, centre y, width px
  uniform float uM;        // formation index 1..5, fractional while flowing between sections
  uniform float uA, uB, uIntro, uTime, uScroll, uVel, uPR, uSpacing;
  uniform vec2 uView, uMouse;
  uniform float uHover, uLens;
  attribute vec3 aFrom;    // x, y (portrait heights, y up), brightness
  attribute vec2 aTo;      // x, y (name widths, y up)
  attribute vec3 aSeed;
  varying float vAlpha;
  varying float vAcc;


  // One particle formation per section: x, y (CSS px), size px, alpha
  vec4 form(float m, vec3 s) {
    float vw = uView.x, vh = uView.y;
    if (m < 1.5) {                       // About: data streams, flowing in alternating lanes
      float lanes = 12., lane = floor(s.y * lanes), dir = mod(lane, 2.) < .5 ? 1. : -1.;
      float x = fract(s.x + dir * uTime * .025 + lane * .37 - uScroll * .00012 * dir) * vw;
      float y = vh * (lane + .5) / lanes + sin(x * .007 + uTime * .7 + lane * 1.7) * vh * .035 + (s.z - .5) * 46.;
      return vec4(x, y, 1.4 + s.z * 1.6, .36);
    }
    if (m < 2.5) {                       // Services: an infrastructure grid that slides with the page
      float cols = 14., rows = 8.;
      vec2 cell = vec2(vw / cols, vh / rows);
      float pick = fract(s.x * 7.31 + s.y * 3.17);
      float x, y;
      if (pick < .5) { x = (floor(s.x * cols * 1.07) + .5) * cell.x + (s.z - .5) * 18.; y = s.y * vh; x += sin(uTime + y * .01) * 3.; }
      else { y = mod((floor(s.y * rows * 1.07) + .5) * cell.y - uScroll * .2, vh); x = s.x * vw; y += (s.z - .5) * 18.; }
      return vec4(x, y, 1.3 + s.z * 1.3, .3);
    }
    if (m < 3.5) {                       // Work: orbits turning around the page
      float k = floor(s.y * 7.), r = vh * (.12 + k * .085) * (1. + (s.z - .5) * .16);
      float ang = s.x * 6.2832 + uTime * (.22 / (1. + k * .5)) * (mod(k, 2.) < .5 ? 1. : -1.) + uScroll * .0006;
      vec2 c = vec2(vw * .5, vh * .5) + vec2(0., sin(uScroll * .002) * 30.);
      return vec4(c + vec2(cos(ang) * r * 1.5, sin(ang) * r * .9), 1.4 + s.z * 1.6, .38);
    }
    if (m < 4.5) {                       // Experience: a timeline river pouring down both edges
      float y = mod(s.y * vh + uTime * 40. * (.4 + s.z) + uScroll * .35, vh);
      float gut = clamp(vw * .04, 14., 56.);                 // matches the page gutter: dots stay outside it
      float off = gut * .5 + (sin(y * .012 + uTime + s.x * 9.) * .22 + (fract(s.x * 2.) - .5) * .7 * (.3 + .7 * s.z)) * gut * .45;
      bool right = s.x >= .5;
      float r = fract(s.x * 13.7 + s.y * 7.3);
      float extra = r * r * vw * .13;                         // both sides: a wide, soft band that thins towards the content
      float x = right ? vw - off - extra : off + extra;
      float k = extra / (vw * .13);
      // the left band fades faster so it never sits strongly behind the dates
      float edge = right ? 1. - smoothstep(.15, 1., k) * .65 : 1. - smoothstep(.05, .55, k) * .88;
      return vec4(x, y, 1.4 + s.z * 1.6, .42 * edge);
    }
    // Recognition: sparks rising
    float span = vh * 1.1;
    float y = span - mod(s.y * span + uTime * 36. * (.5 + s.z) + uScroll * .25, span);
    float x = s.x * vw + sin(uTime * .8 + s.y * 20.) * 26.;
    return vec4(x, y, 1.2 + s.z * s.z * 4., .45);
  }

  float ease(float t) { return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }

  void main() {
    // portrait at rest: breathes, sways, shimmer, and leans to the pointer
    float h = aFrom.y + .5;
    vec2 pf = uFrom.xy + vec2(aFrom.x, -aFrom.y) * uFrom.z;
    vec2 idle = vec2(sin(uTime * .45) * 4. * h, -sin(uTime * 1.1) * 3. * h);
    idle.x += sin(aFrom.y * 16. - uTime * 1.8 + aSeed.z * 2.) * 1.4 * smoothstep(.1, .9, h);
    idle += (uMouse - uFrom.xy) / uView * (aFrom.z - .4) * 26. * uHover;
    pf += idle;
    // pointer: dots are pushed out of a circle, leaving the photo behind them visible
    vec2 d = pf - uMouse; float dl = length(d);
    float near = smoothstep(uLens * 1.3, uLens * .3, dl) * uHover;       // 1 at the pointer, 0 beyond ~1.3 radius
    vec2 dirp = normalize(d + (aSeed.xy - .5) * .6 + .0001);
    pf += dirp * near * uLens * .28;

    // section formation: dots flow from one formation to the next as the page scrolls
    float m0 = floor(uM), fm = uM - m0;
    vec4 fa = form(m0, aSeed), fb = form(min(m0 + 1., 5.), aSeed);
    float tm = ease(clamp((fm - aSeed.x * .4) / .6, 0., 1.));
    vec4 fv = mix(fa, fb, tm);
    // each dot wobbles on its own little orbit, so formations read as particles, not lines
    vec2 wob = vec2(sin(uTime * (.5 + aSeed.x * .9) + aSeed.y * 40.), cos(uTime * (.4 + aSeed.z * .9) + aSeed.x * 40.)) * (5. + aSeed.z * 9.);
    vec2 ff = fv.xy + wob + normalize(aSeed.xy * 2. - 1. + .0001) * sin(tm * 3.1416) * uView.y * .08;
    ff.y += uVel * (aSeed.x - .5) * 6.;
    vec2 tm2 = uMouse - ff; float dm = length(tm2);
    ff += tm2 / (dm + 1.) * smoothstep(300., 0., dm) * 20. * uHover;   // field dots lean lightly towards the cursor

    // name
    vec2 nf = uTo.xy + vec2(aTo.x, -aTo.y) * uTo.z;

    vec2 dir = normalize(aSeed.xy * 2. - 1. + .0001);
    float a = max(uA, uIntro);
    float ta = ease(clamp((a - aSeed.x * .4) / .6, 0., 1.));
    float tb = ease(clamp((uB - aSeed.y * .4) / .6, 0., 1.));
    // hovering the name: dots scatter away from the cursor (with a little swirl) and ease back
    vec2 nd = nf - uMouse; float nl = length(nd);
    float push = smoothstep(150., 0., nl) * uHover * tb;
    vec2 nv = normalize(nd + .001);
    nf += (nv * 46. + vec2(-nv.y, nv.x) * 22. * (aSeed.z - .5) * 2.) * push * (.5 + aSeed.x);
    vec2 pos = mix(mix(pf, ff, ta), nf, tb);
    pos += dir * (sin(ta * 3.1416) + sin(tb * 3.1416)) * uView.y * .12;

    float portraitSize = uSpacing * (.3 + aFrom.z * .45) * (1. - near * .35);
    float fieldSize = fv.z * 1.12;
    float size = mix(mix(portraitSize, fieldSize, ta), 2.4, tb);
    float fade = mix(.14, 1., smoothstep(-.5, -.1, aFrom.y));   // thin out the lower body
    float keep = step(aSeed.z, .52) * fv.w / .36;                              // only some dots stay in the drifting field
    float alpha = mix(mix(fade * .55 * (1. - near * .96), .4 * keep, ta), .95, tb);

    vAlpha = alpha;
    vAcc = step(.965, fract(aSeed.x * 91.7 + aSeed.y * 13.1));
    gl_Position = vec4(pos.x / uView.x * 2. - 1., 1. - pos.y / uView.y * 2., 0., 1.);
    gl_PointSize = max(size * uPR, 1.);
  }
`
const FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vAcc;
  void main() {
    float r = length(gl_PointCoord - .5);
    if (r > .5) discard;
    gl_FragColor = vec4(mix(uColor, vec3(.36, .38, .9), vAcc * .85), vAlpha * smoothstep(.5, .35, r));
  }
`

const PHOTO_VERT = /* glsl */ `
  uniform vec3 uFrom; uniform vec2 uView; uniform float uAspect;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec2 px = vec2(uFrom.x + (uv.x - .5) * uFrom.z * uAspect, uFrom.y + (.5 - uv.y) * uFrom.z);
    gl_Position = vec4(px.x / uView.x * 2. - 1., 1. - px.y / uView.y * 2., 0., 1.);
  }
`
const PHOTO_FRAG = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uView, uMouse; uniform float uPR, uHover, uLens, uHide;
  varying vec2 vUv;
  void main() {
    vec4 t = texture2D(uTex, vUv);
    vec2 px = vec2(gl_FragCoord.x, uView.y * uPR - gl_FragCoord.y) / uPR;
    float lens = pow(smoothstep(uLens * 1.05, uLens * .2, length(px - uMouse)), 1.5) * uHover;
    float g = dot(t.rgb, vec3(.2126, .7152, .0722));
    g = clamp((g - .5) * 1.5 + .5, 0., 1.);
    gl_FragColor = vec4(vec3(g), t.a * lens * (1. - uHide));
  }
`
const loadImage = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })

let STEP_NORM = 0.005
async function portraitPoints(step = 4) {
  const img = await loadImage(cutoutUrl)
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0)
  const { data } = x.getImageData(0, 0, c.width, c.height)
  STEP_NORM = step / c.height
  const pts = []
  for (let y = step / 2; y < c.height; y += step) for (let px = step / 2; px < c.width; px += step) {
    const i = (Math.floor(y) * c.width + Math.floor(px)) * 4
    if (data[i + 3] < 140) continue
    const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
    const jx = (Math.random() - 0.5) * step * 0.9, jy = (Math.random() - 0.5) * step * 0.9
    pts.push([(px + jx - c.width / 2) / c.height, (c.height / 2 - y - jy) / c.height, l])
  }
  // stretch brightness between the 3rd and 97th percentile so the face reads against the hoodie
  const ls = pts.map((p) => p[2]).sort((a, b) => a - b)
  const lo = ls[Math.floor(ls.length * 0.03)], hi = ls[Math.floor(ls.length * 0.97)]
  pts.forEach((p) => (p[2] = Math.min(1, Math.max(0, (p[2] - lo) / (hi - lo))) ** 0.75))
  return pts
}

async function namePoints(n, text) {
  await document.fonts.load('600 200px "General Sans"').catch(() => {})
  const W = 1400, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d', { willReadFrequently: true })
  x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center'
  x.font = '600 250px "General Sans", sans-serif'; x.fillText(text, W / 2, H / 2)
  const { data } = x.getImageData(0, 0, W, H), on = []
  let x0 = W, x1 = 0, y0 = H, y1 = 0
  for (let y = 0; y < H; y += 2) for (let px = 0; px < W; px += 2) if (data[(y * W + px) * 4 + 3] > 128) {
    on.push([px, y]); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
  }
  const bw = x1 - x0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, out = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    const p = on[Math.floor(Math.random() * on.length)]
    out[i * 2] = (p[0] - cx + (Math.random() - .5) * 2) / bw
    out[i * 2 + 1] = -(p[1] - cy + (Math.random() - .5) * 2) / bw
  }
  return { out, aspect: (y1 - y0) / bw }
}

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }

onMounted(async () => {
  const root = document.documentElement
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return root.classList.add('no-webgl')
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: false }) }
  catch { return root.classList.add('no-webgl') }

  const pts = await portraitPoints(window.innerWidth < 700 ? 7 : 5)
  const N = pts.length, name = await namePoints(N, 'SuRiYa')
  const aFrom = new Float32Array(N * 3), aSeed = new Float32Array(N * 3)
  pts.forEach((p, i) => { aFrom.set(p, i * 3); aSeed.set([Math.random(), Math.random(), Math.random()], i * 3) })

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(aFrom, 3))
  geo.setAttribute('aFrom', new THREE.BufferAttribute(aFrom, 3))
  geo.setAttribute('aTo', new THREE.BufferAttribute(name.out, 2))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 3))
  const u = {
    uFrom: { value: new THREE.Vector3() }, uTo: { value: new THREE.Vector3() },
    uM: { value: 1 }, uA: { value: 0 }, uB: { value: 0 }, uIntro: { value: 1 }, uTime: { value: 0 }, uScroll: { value: 0 }, uVel: { value: 0 },
    uPR: { value: 1 }, uSpacing: { value: 4 }, uView: { value: new THREE.Vector2(1, 1) },
    uMouse: { value: new THREE.Vector2(-9999, -9999) }, uHover: { value: 0 }, uLens: { value: 100 }, uColor: { value: new THREE.Color('#eeece8') },
  }
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false })
  const tex = new THREE.TextureLoader().load(cutoutUrl)
  tex.colorSpace = THREE.NoColorSpace
  const photoMat = new THREE.ShaderMaterial({
    uniforms: { uTex: { value: tex }, uFrom: u.uFrom, uView: u.uView, uMouse: u.uMouse, uPR: u.uPR, uHover: u.uHover, uLens: u.uLens, uAspect: { value: 704 / 1200 }, uHide: { value: 0 } },
    vertexShader: PHOTO_VERT, fragmentShader: PHOTO_FRAG, transparent: true, depthWrite: false,
  })
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), photoMat); photo.frustumCulled = false; photo.renderOrder = 0
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const points = new THREE.Points(geo, mat); points.frustumCulled = false; points.renderOrder = 1; scene.add(photo); scene.add(points)

  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight, false)
    u.uView.value.set(innerWidth, innerHeight); u.uPR.value = renderer.getPixelRatio()
  }
  resize(); window.addEventListener('resize', resize)
  const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, h: 0, th: 0 }
  const onMove = (e) => {
    if (mouse.th === 0 && mouse.sx < -999) { mouse.sx = e.clientX; mouse.sy = e.clientY }
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.th = 1
  }
  const onLeave = () => (mouse.th = 0)
  const onUp = (e) => { if (e.pointerType === 'touch') mouse.th = 0 }
  window.addEventListener('pointerup', onUp, { passive: true }); window.addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('pointerleave', onLeave)

  // dot colour follows the page's eased dark/light blend (see ThemeBlend): light dots on dark, dark dots on light
  const dark = new THREE.Color('#eeece8'), light = new THREE.Color('#0a0a0a')

  const portrait = document.querySelector('[data-particle="portrait"]')
  const nameEl = document.querySelector('[data-particle="name"]')
  const flow = ['about', 'services', 'work', 'experience', 'awards'].map((id) => document.getElementById(id))
  const formationIndex = (y, vh) => {
    const c = y + vh * 0.5
    const tops = flow.map((e) => (e ? e.getBoundingClientRect().top + y : 0))
    if (c < tops[0]) return 1
    let i = tops.length - 1
    while (i > 0 && c < tops[i]) i--
    if (i === tops.length - 1) return 1 + i
    const f = (c - tops[i]) / (tops[i + 1] - tops[i])
    return 1 + i + smooth(0.3, 1, f)
  }
  let last = performance.now(), lastY = scrollY, vel = 0
  const t0 = last, introStart = last + 250
  let prev = last, sA = 0, sM = 1, sB = 0       // eased copies: formations glide to their target instead of tracking scroll 1:1
  const RATE = 1.6                              // lower = slower, floatier transitions

  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const vw = innerWidth, vh = innerHeight, y = scrollY
    vel += ((y - lastY) - vel) * .12; lastY = y
    u.uTime.value = (now - t0) / 1000
    u.uScroll.value = y; u.uVel.value = vel
    u.uIntro.value = 1 - smooth(0, 1, (now - introStart) / 2400)
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now
    const k = 1 - Math.exp(-dt * RATE)
    sA += (smooth(.1 * vh, .9 * vh, y) - sA) * k
    sM += (formationIndex(y, vh) - sM) * k
    u.uA.value = sA; u.uM.value = sM
    mouse.h += (mouse.th - mouse.h) * .06; u.uHover.value = mouse.h
    mouse.sx += (mouse.x - mouse.sx) * .22; mouse.sy += (mouse.y - mouse.sy) * .22
    u.uMouse.value.set(mouse.sx, mouse.sy)
    u.uLens.value = Math.min(110, Math.max(56, innerWidth * 0.058))
    photoMat.uniforms.uHide.value = Math.max(u.uA.value, u.uIntro.value)

    if (portrait) {
      const r = portrait.getBoundingClientRect()
      u.uFrom.value.set(r.left + r.width / 2, r.top + r.height / 2, r.height)
      u.uSpacing.value = r.height * STEP_NORM
    }
    if (nameEl) {
      const r = nameEl.getBoundingClientRect()
      u.uTo.value.set(r.left + r.width / 2, r.top + r.height / 2, r.width)
      sB += (smooth(vh * 1.05, vh * .35, r.top) - sB) * k
      u.uB.value = sB
    }
    u.uColor.value.lerpColors(dark, light, parseFloat(root.style.getPropertyValue('--theme-t')) || 0)
    renderer.render(scene, cam)
  }
  raf = requestAnimationFrame(frame)
  root.classList.add('has-particles')

  cleanup.push(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointerleave', onLeave)
    geo.dispose(); mat.dispose(); photoMat.dispose(); photo.geometry.dispose(); tex.dispose(); renderer.dispose(); root.classList.remove('has-particles')
  })
})
onUnmounted(() => cleanup.forEach((f) => f()))
</script>
<template>
  <canvas ref="canvas" class="particles" aria-hidden="true"></canvas>
</template>
<style>
.particles { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 0; pointer-events: none; }
</style>
