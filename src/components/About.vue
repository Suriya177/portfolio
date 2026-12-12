<script setup>
import { profile, stats } from '../data'
</script>
<template>
  <section id="about" class="sec light">
    <p class="chapter" v-reveal>(01) About me</p>
    <h2 class="h2" v-reveal>AI-powered, <b>cloud-minded</b>, always automating.</h2>
    <div class="grid">
      <p class="lead" v-reveal="100">{{ profile.summary }}</p>
      <ul class="stats">
        <li v-for="(s, i) in stats" :key="s.label" v-reveal="i * 80"><b>{{ s.n }}</b><span>{{ s.label }}</span></li>
      </ul>
    </div>
  </section>
</template>
<style scoped>
.grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(2rem, 6vw, 6rem); margin-top: 4rem; align-items: start; }
.lead { font-size: clamp(1.15rem, 1.8vw, 1.6rem); line-height: 1.5; letter-spacing: -.01em; }
.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--line); border: 1px solid var(--line); }
.stats li { background: var(--card); padding: 1.75rem 1.5rem; display: grid; gap: .5rem; }
.stats b { font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 300; letter-spacing: -.04em; color: var(--accent); line-height: 1; }
.stats span { font-size: .9rem; color: var(--muted); }
@media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
</style>
