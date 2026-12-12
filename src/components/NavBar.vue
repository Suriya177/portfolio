<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '../data'
const hidden = ref(false)
// shown only on the home (hero) screen, hidden everywhere else, even when scrolling up
const onScroll = () => { hidden.value = window.scrollY > window.innerHeight * 0.5 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', onScroll))
const links = [['About', '#about'], ['Work', '#work'], ['Experience', '#experience'], ['Contact', '#contact']]
</script>
<template>
  <nav class="nav" :class="{ hidden }" aria-label="Main">
    <a href="#top" class="name">{{ profile.name }}</a>
    <span class="role">{{ profile.role }}</span>
    <span class="live"><i></i> Open to opportunities</span>
    <ul>
      <li v-for="[l, h] in links" :key="h"><a :href="h">{{ l }}</a></li>
    </ul>
  </nav>
</template>
<style scoped>
.nav { position: fixed; inset: 0 0 auto 0; z-index: 50; display: grid; grid-template-columns: 1fr 1.4fr 1.2fr auto; align-items: center; gap: 1rem; padding: 1.5rem var(--gutter); color: var(--sand); background: rgba(10,10,10,.72); backdrop-filter: blur(14px); transition: transform .5s var(--ease-out); font-size: .95rem; }
.name { font-weight: 500; }
.role, .live { opacity: .75; }
.live { display: inline-flex; align-items: center; gap: .5rem; }
.live i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--live); box-shadow: 0 0 0 0 var(--live); animation: pulse 2s infinite; }
ul { display: flex; gap: 2rem; }
li a { opacity: .75; transition: opacity .3s; }
li a:hover { opacity: 1; }
.nav.hidden { transform: translateY(-100%); }
@keyframes pulse { 70% { box-shadow: 0 0 0 .5rem transparent; } }
@media (max-width: 900px) { .nav { grid-template-columns: 1fr auto; } .role, .live { display: none; } ul { gap: 1.1rem; font-size: .85rem; } }
@media (max-width: 480px) { ul li:nth-child(3) { display: none; } }
</style>
