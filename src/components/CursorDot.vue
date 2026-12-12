<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const dot = ref(null)
let raf, x = -100, y = -100, tx = -100, ty = -100, on = false
const move = (e) => { tx = e.clientX; ty = e.clientY; dot.value?.classList.toggle('big', !!e.target.closest?.('a, button')); if (!on) { x = tx; y = ty; on = true; dot.value.style.opacity = 1 } }
const leave = () => { on = false; if (dot.value) dot.value.style.opacity = 0 }
const loop = () => {
  x += (tx - x) * 0.3; y += (ty - y) * 0.3
  if (dot.value) dot.value.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
  raf = requestAnimationFrame(loop)
}
onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches) return
  document.documentElement.classList.add('has-cursor')
  window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave)
  raf = requestAnimationFrame(loop)
})
onUnmounted(() => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); document.documentElement.classList.remove('has-cursor') })
</script>
<template><div ref="dot" class="cursor-dot" aria-hidden="true"></div></template>
<style>
.cursor-dot { position: fixed; left: 0; top: 0; width: 12px; height: 12px; border-radius: 50%; background: #fff; mix-blend-mode: difference; z-index: 100; pointer-events: none; opacity: 0; transition: opacity .3s, width .3s, height .3s; }
html.has-cursor, html.has-cursor * { cursor: none !important; }
.cursor-dot.big { width: 22px; height: 22px; }
</style>
