<script setup>
// Blends the page background between the dark and light sections as you scroll, instead of flipping at a threshold.
// Each dark<->light boundary starts fading in when it is 90% down the screen and finishes at 35%, and the value is also eased over time.
import { onMounted, onUnmounted } from 'vue'

let raf
onMounted(() => {
  const root = document.documentElement
  const secs = [...document.querySelectorAll('.hero, .marquee, .sec')]
  const light = secs.map((s) => (s.classList.contains('light') ? 1 : 0))
  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let cur = light[0] || 0, prev = performance.now()
  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const vh = innerHeight
    let target = light[0]
    for (let i = 1; i < secs.length; i++) {
      if (light[i] === light[i - 1]) continue
      const f = smooth(vh * 0.9, vh * 0.35, secs[i].getBoundingClientRect().top)
      target += (light[i] - target) * f
    }
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now
    cur = reduced ? target : cur + (target - cur) * (1 - Math.exp(-dt * 4))
    const c = (a, b) => Math.round(a + (b - a) * cur)
    root.style.backgroundColor = `rgb(${c(10, 238)}, ${c(10, 236)}, ${c(10, 232)})`
    root.style.setProperty('--theme-t', cur.toFixed(4))
  }
  raf = requestAnimationFrame(frame)
})
onUnmounted(() => cancelAnimationFrame(raf))
</script>
<template><span hidden></span></template>
