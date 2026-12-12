<script setup>
import { experience, leadership } from '../data'
</script>
<template>
  <section id="experience" class="sec dark top0">
    <p class="chapter" v-reveal>(04) Experience</p>
    <h2 class="h2" v-reveal>Where I’ve <b>shipped.</b></h2>
    <ol class="tl">
      <li v-for="(e, i) in experience" :key="e.role + e.when" v-reveal="i * 60">
        <span class="when">{{ e.when }}</span>
        <div>
          <h3>{{ e.role }}</h3>
          <p class="org">{{ e.org }}</p>
          <ul><li v-for="p in e.pts" :key="p" class="muted">{{ p }}</li></ul>
        </div>
      </li>
    </ol>
    <div class="lead" v-reveal>
      <p class="chapter">Leadership</p>
      <h3>{{ leadership.role }}</h3>
      <p class="org">{{ leadership.when }}</p>
      <ul><li v-for="p in leadership.pts" :key="p" class="muted">{{ p }}</li></ul>
    </div>
  </section>
</template>
<style scoped>
.top0 { padding-top: 0; }
.tl { margin-top: 4rem; border-top: 1px solid var(--line); }
.tl > li { display: grid; grid-template-columns: 14rem 1fr; gap: 2rem; padding: 2rem 0; border-bottom: 1px solid var(--line); }
.when { font-family: var(--mono); font-size: .85rem; color: var(--accent-light); padding-top: .4rem; }
h3 { font-size: clamp(1.4rem, 2.4vw, 2.1rem); font-weight: 500; letter-spacing: -.025em; }
.org { color: var(--sand); opacity: .8; margin-bottom: .75rem; }
li li { padding-left: 1rem; position: relative; margin-bottom: .35rem; } li li::before { content: '–'; position: absolute; left: 0; }
.lead { margin-top: 6rem; background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: clamp(1.5rem, 3vw, 3rem); }
.lead .chapter { margin-bottom: 1.25rem; }
@media (max-width: 800px) { .tl > li { grid-template-columns: 1fr; gap: .25rem; } }
</style>
