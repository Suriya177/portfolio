<script setup>
import { profile } from '../data'
</script>
<template>
  <div class="marquee dark" aria-hidden="true">
    <div class="track"><span v-for="i in 12" :key="i">{{ profile.name }} <em>•</em></span></div>
  </div>
</template>
<style scoped>
.marquee { overflow: hidden; border-block: 1px solid var(--line); padding: 1.4rem 0; }
.track { display: flex; width: max-content; animation: scroll 40s linear infinite; }
span { font-size: clamp(2.5rem, 7vw, 6rem); font-weight: 300; letter-spacing: -.04em; padding-right: 2rem; white-space: nowrap; color: transparent; -webkit-text-stroke: 1px rgba(238,236,232,.45); }
em { font-style: normal; color: var(--accent); -webkit-text-stroke: 0; padding-left: 2rem; }
@keyframes scroll { to { transform: translateX(-50%); } }
</style>
