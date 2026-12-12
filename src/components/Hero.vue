<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import portrait from '../assets/cutout.webp'
import { profile } from '../data'
const time = ref('')
let t
const tick = () => (time.value = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone }).format(new Date()))
onMounted(() => { tick(); t = setInterval(tick, 15000) })
onUnmounted(() => clearInterval(t))
</script>
<template>
  <header id="top" class="hero dark">
    <div class="glow"></div>
    <figure class="photo" data-particle="portrait"><img :src="portrait" alt="Portrait of SuRiYa" fetchpriority="high" /></figure>
    <div class="place"><b>Tamil Nadu</b> <span>{{ time }}</span><small>India · IST</small></div>
    <div class="copy">
      <h1 class="title"><span>Infrastructure</span><span>you never have</span><span>to think about.</span></h1>
      <p class="sub">I build reliable, automated and secure cloud systems on AWS, from the pipeline to the production server behind it.</p>
      <div class="cta"><a class="btn fill" href="#contact">Let’s talk</a><a class="btn ghost" href="#work">See the work</a></div>
    </div>
  </header>
</template>
<style scoped>
.hero { min-height: 100svh; position: relative; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 7rem var(--gutter) 4rem; overflow: hidden; }
.glow { position: absolute; width: 60vw; height: 60vw; left: 5%; top: 10%; background: radial-gradient(closest-side, rgba(91,95,224,.28), transparent); filter: blur(30px); }
.photo { position: relative; justify-self: center; height: min(82svh, 58vw); aspect-ratio: 704 / 1200; }
.photo img { width: 100%; height: 100%; object-fit: contain; opacity: 0; filter: grayscale(1) contrast(1.2); }
:global(html.no-webgl) .photo img { opacity: 1; }
.place { position: absolute; left: var(--gutter); bottom: 5rem; font-size: .9rem; display: grid; gap: .1rem; }
.place span { font-family: var(--mono); color: var(--muted); }
.place small { color: var(--muted); }
.copy { position: relative; z-index: 1; padding-left: 2rem; }
.title { font-weight: 300; font-size: clamp(2.6rem, 5.6vw, 6rem); line-height: 1.02; letter-spacing: -.04em; }
.title span { display: block; overflow: hidden; animation: line 1.2s var(--ease-out) both; }
.title span:nth-child(2) { animation-delay: .12s; } .title span:nth-child(3) { animation-delay: .24s; color: var(--accent-light); }
.sub { margin: 2rem 0; max-width: 34rem; color: var(--muted); font-size: 1.1rem; }
.cta { display: flex; gap: .75rem; flex-wrap: wrap; }
@keyframes rise { from { opacity: 0; transform: translateY(60px) scale(.96); } }
@keyframes line { from { opacity: 0; transform: translateY(100%); } }
@media (max-width: 600px) { .place { display: none; } }
@media (min-width: 601px) and (max-width: 900px) { .photo { height: min(56svh, 90vw); } }
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; gap: 2.5rem; padding-top: 5.25rem; padding-bottom: 7rem; gap: 1.5rem; }
  .photo { height: min(37svh, 76vw); } .copy { padding-left: 0; } .place { position: static; order: 3; }
}
</style>
