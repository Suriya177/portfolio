<script setup>
import { services, skills } from '../data'
</script>
<template>
  <section id="services" class="sec light alt">
    <p class="chapter" v-reveal>(02) What I do</p>
    <h2 class="h2" v-reveal>From the first commit to <b>the last log line.</b></h2>
    <ol class="list">
      <li v-for="(s, i) in services" :key="s.t" v-reveal="(i % 3) * 80">
        <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3>{{ s.t }}</h3>
        <p class="muted">{{ s.d }}</p>
      </li>
    </ol>
    <dl class="skills" v-reveal>
      <div v-for="[k, v] in skills" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div>
    </dl>
  </section>
</template>
<style scoped>
.alt { padding-top: 0; }
.list { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 4rem; border-top: 1px solid var(--line); }
.list li { padding: 2rem 1.75rem 2.5rem 0; border-bottom: 1px solid var(--line); display: grid; gap: .75rem; align-content: start; transition: background .4s; }
.n { font-family: var(--mono); font-size: .8rem; color: var(--accent); }
h3 { font-size: 1.6rem; font-weight: 600; letter-spacing: -.02em; }
.skills { margin-top: 5rem; border-top: 1px solid var(--fg); }
.skills div { display: grid; grid-template-columns: 14rem 1fr; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--line); }
dt { font-weight: 600; } dd { color: var(--muted); }
@media (max-width: 900px) { .list { grid-template-columns: 1fr 1fr; } .list li { padding-right: 1.25rem; } .skills div { grid-template-columns: 10rem 1fr; } }
@media (max-width: 600px) { .list { grid-template-columns: 1fr; } .skills div { grid-template-columns: 1fr; gap: .25rem; } }
</style>
