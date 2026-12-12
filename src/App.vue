<script setup>
import { onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import Marquee from './components/Marquee.vue'
import About from './components/About.vue'
import Services from './components/Services.vue'
import Work from './components/Work.vue'
import Experience from './components/Experience.vue'
import Recognition from './components/Recognition.vue'
import Contact from './components/Contact.vue'
import Dock from './components/Dock.vue'
import ParticleField from './components/ParticleField.vue'
import CursorDot from './components/CursorDot.vue'
import ThemeBlend from './components/ThemeBlend.vue'
import RobotGuide from './components/RobotGuide.vue'

let lenis, raf
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ lerp: 0.1, anchors: true })
  const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
})
onUnmounted(() => { cancelAnimationFrame(raf); lenis?.destroy() })
</script>
<template>
  <ThemeBlend />
  <ParticleField />
  <CursorDot />
  <NavBar />
  <main>
    <Hero /><Marquee /><About /><Services /><Work /><Experience /><Recognition />
  </main>
  <Contact />
  <Dock />
  <RobotGuide />
</template>
