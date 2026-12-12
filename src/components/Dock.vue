<script setup>
const items = [['Top', '#top'], ['About', '#about'], ['Work', '#work'], ['Contact', '#contact']]
</script>
<template>
  <nav class="dock" aria-label="Quick navigation">
    <a v-for="[l, h] in items" :key="h" :href="h">{{ l }}</a>
  </nav>
</template>
<style scoped>
.dock { position: fixed; left: 50%; bottom: 1.5rem; transform: translateX(-50%); z-index: 60; display: flex; gap: 4px; padding: 4px; border: 1px solid rgba(238,236,232,.18); border-radius: 100px; background: rgba(10,10,10,.8); backdrop-filter: blur(12px); animation: in .7s var(--ease-out) .6s backwards; }
a { padding: .5rem 1rem; border-radius: 100px; font-size: .85rem; color: rgba(238,236,232,.7); transition: background .3s, color .3s; }
a:hover { background: var(--sand); color: var(--ink); }
@keyframes in { from { opacity: 0; transform: translate(-50%, 140%); } }
@media (max-width: 480px) { a { padding: .45rem .75rem; } }
</style>
