<script setup>
import { awards, offClock } from '../data'
</script>
<template>
  <section id="awards" class="sec light">
    <p class="chapter" v-reveal>(05) Recognition</p>
    <h2 class="h2" v-reveal>Awards <b>& achievements.</b></h2>
    <ul class="aw">
      <li v-for="([d, t, s], i) in awards" :key="d + t" v-reveal="(i % 4) * 60">
        <span class="d">{{ d }}</span><b>{{ t }}</b><span class="muted">{{ s }}</span>
      </li>
    </ul>
    <div class="off" v-reveal>
      <p class="chapter">(06) Off the clock</p>
      <p class="big">{{ offClock.interests.join(' · ') }}</p>
      <p class="muted">Languages: {{ offClock.languages }}</p>
    </div>
  </section>
</template>
<style scoped>
.aw { margin-top: 4rem; border-top: 1px solid var(--fg); }
.aw li { display: grid; grid-template-columns: 8rem 1.1fr 1.5fr; gap: 1.5rem; padding: 1.25rem 0; border-bottom: 1px solid var(--line); transition: padding-left .4s var(--ease-out); }
.aw li:hover { padding-left: .75rem; }
.d { font-family: var(--mono); font-size: .85rem; color: var(--accent-text, #5358df); padding-top: .2rem; }
.off { margin-top: 7rem; }
.big { font-size: clamp(1.8rem, 4.5vw, 4rem); font-weight: 300; letter-spacing: -.03em; line-height: 1.1; margin-bottom: 1rem; max-width: 20ch; }
@media (max-width: 800px) { .aw li { grid-template-columns: 1fr; gap: .15rem; } }
</style>
