<script setup>
import { work, more } from '../data'
</script>
<template>
  <section id="work" class="sec dark">
    <p class="chapter" v-reveal>(03) Selected work</p>
    <h2 class="h2" v-reveal>Problems I’ve <b>owned</b> and closed.</h2>
    <div class="cards">
      <article v-for="(w, i) in work" :key="w.title" class="card" v-reveal="(i % 2) * 100">
        <p class="tag">{{ w.tag }}</p>
        <h3>{{ w.title }}</h3>
        <p class="muted">{{ w.body }}</p>
        <ul class="chips"><li v-for="s in w.stack" :key="s">{{ s }}</li></ul>
      </article>
    </div>
    <h3 class="sub" v-reveal>Also built</h3>
    <ul class="more">
      <li v-for="(m, i) in more" :key="m.t" v-reveal="i * 80"><b>{{ m.t }}</b><span class="muted">{{ m.d }}</span></li>
    </ul>
  </section>
</template>
<style scoped>
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-top: 4rem; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: clamp(1.5rem, 3vw, 2.5rem); display: grid; gap: 1rem; align-content: start; transition: border-color .4s, transform .5s var(--ease-out); }
.card:hover { border-color: var(--accent); transform: translateY(-4px); }
.tag { font-family: var(--mono); font-size: .75rem; color: var(--accent-light); text-transform: uppercase; letter-spacing: .06em; }
h3 { font-size: clamp(1.4rem, 2.2vw, 2rem); font-weight: 500; letter-spacing: -.025em; line-height: 1.2; }
.chips { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .5rem; }
.chips li { font-size: .8rem; padding: .25rem .8rem; border: 1px solid var(--line); border-radius: 100px; }
.sub { margin-top: 6rem; font-size: 1.1rem; font-family: var(--mono); font-weight: 400; color: var(--muted); }
.more { margin-top: 1.5rem; border-top: 1px solid var(--line); }
.more li { display: grid; grid-template-columns: 1fr 1.6fr; gap: 2rem; padding: 1.5rem 0; border-bottom: 1px solid var(--line); }
.more b { font-weight: 500; font-size: 1.15rem; }
@media (max-width: 900px) { .more li { grid-template-columns: 1fr; gap: .5rem; } }
@media (max-width: 640px) { .cards { grid-template-columns: 1fr; } }
</style>
