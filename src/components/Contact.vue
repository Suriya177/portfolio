<script setup>
import { profile } from '../data'
</script>
<template>
  <footer id="contact" class="sec dark">
    <p class="chapter" v-reveal>(07) Contact</p>
    <h2 class="huge" v-reveal>Let’s build something <b>reliable.</b></h2>
    <a class="mail" :href="`mailto:${profile.email}`" v-reveal="100">{{ profile.email }} <span>↗</span></a>
    <div class="row" v-reveal="150">
      <a class="btn ghost" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn ghost" :href="profile.github" target="_blank" rel="noopener">GitHub</a>
    </div>
    <div class="namefield" data-particle="name" aria-hidden="true"></div>
    <p class="fine muted">© {{ new Date().getFullYear() }} {{ profile.name }} · {{ profile.location }}</p>
  </footer>
</template>
<style scoped>
.namefield { width: min(86vw, 1100px); aspect-ratio: 4 / 1; margin: 6rem auto 0; }
.huge { font-size: var(--display); font-weight: 300; line-height: .95; letter-spacing: -.05em; max-width: 12ch; }
.huge b { font-weight: 600; color: var(--accent-light); }
.mail { display: inline-flex; gap: .75rem; margin: 3.5rem 0 2rem; font-size: clamp(1.25rem, 3vw, 2.5rem); border-bottom: 1px solid var(--line); padding-bottom: .5rem; transition: color .3s, border-color .3s; word-break: break-all; }
.mail:hover { color: var(--accent-light); border-color: var(--accent-light); }
.row { display: flex; gap: .75rem; flex-wrap: wrap; }
.fine { margin-top: 3rem; font-size: .85rem; }
@media (max-width: 900px) { footer.sec { padding-bottom: 8rem; } }
</style>
