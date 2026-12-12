<script setup>
import portrait from '../assets/cutout.webp'
import { profile } from '../data'
</script>
<template>
  <header id="top" class="hero dark">
    <div class="glow"></div>
    <figure class="photo" data-particle="portrait"><img :src="portrait" :alt="`Portrait of ${profile.fullName}`" fetchpriority="high" /></figure>
    <div class="copy">
      <h1 class="title"><span class="hi">Hi, I’m</span><span class="nm">{{ profile.fullName }}</span></h1>
      <p class="role">{{ profile.role }}</p>
      <span class="rule" aria-hidden="true"></span>
      <p class="sub">Building reliable systems.<br />Automating possibilities.</p>
      <div class="cta">
        <a class="go" href="#contact" aria-label="Contact me">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M5 3h8v8" /></svg>
        </a>
        <a class="btn ghost" href="#contact">Let’s talk</a>
      </div>
    </div>
    <div class="place">
      <span class="globe" aria-hidden="true"></span>
      <span><b>{{ profile.city }}</b><small>Available Worldwide</small></span>
    </div>
    <a class="scroll" href="#about" aria-label="Scroll to explore"><span>Scroll to explore</span><i><b></b></i></a>
  </header>
</template>
<style scoped>
.hero { min-height: 100svh; position: relative; padding: 7rem var(--gutter) 4rem; overflow: hidden; display: flex; align-items: center; }
.glow { position: absolute; width: 60vw; height: 60vw; left: 15%; top: 0; background: radial-gradient(closest-side, rgba(91,95,224,.14), transparent); filter: blur(30px); pointer-events: none; }
/* the particle portrait fills this frame: big, centred, running off the bottom edge like the v1.0 template */
.photo { position: absolute; left: 47%; top: 8svh; transform: translateX(-50%); height: min(104svh, 92vw); aspect-ratio: 704 / 1200; }
.photo img { width: 100%; height: 100%; object-fit: contain; opacity: 0; filter: grayscale(1) contrast(1.2); }
:global(html.no-webgl) .photo img { opacity: .9; }
.copy { position: relative; z-index: 1; padding-left: clamp(0rem, 5vw, 6rem); margin-top: -2rem; }
.title { font-weight: 300; line-height: 1; letter-spacing: -.04em; }
.title span { display: block; animation: line 1.2s var(--ease-out) both; }
.hi { font-size: clamp(2rem, 3.4vw, 3.6rem); }
.nm { font-size: clamp(3.4rem, 6.6vw, 7rem); font-weight: 400; animation-delay: .12s !important; }
.role { margin: 1.25rem 0 0 .4rem; font-size: clamp(1.1rem, 1.7vw, 1.75rem); font-weight: 300; color: rgba(238,236,232,.85); letter-spacing: -.01em; animation: line 1.2s var(--ease-out) .24s both; }
.rule { display: block; width: 3rem; height: 1px; background: rgba(238,236,232,.45); margin: 2.4rem 0 2.2rem .4rem; }
.sub { margin-left: .4rem; max-width: 34rem; color: var(--muted); font-size: clamp(1.05rem, 1.5vw, 1.5rem); font-weight: 300; line-height: 1.35; }
.cta { display: flex; align-items: center; gap: .6rem; margin: 2.6rem 0 0 .4rem; }
.go { display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; border: 1px solid rgba(238,236,232,.3); transition: background .3s, color .3s, transform .3s var(--ease-out); }
.go:hover { background: var(--sand); color: var(--ink); transform: rotate(45deg); }
.cta .btn { padding: .6rem 1.1rem; font-size: .85rem; }
.place { position: absolute; left: var(--gutter); bottom: 3.2rem; display: flex; align-items: center; gap: 1rem; font-size: .85rem; z-index: 1; }
.place b { display: block; font-weight: 500; }
.place small { display: block; color: var(--muted); font-size: .78rem; }
/* dotted globe: a dot grid slowly turning inside a lit sphere */
.globe { width: 4rem; height: 4rem; border-radius: 50%; flex: none; background:
    radial-gradient(circle at 32% 28%, rgba(169,171,255,.55), transparent 55%),
    radial-gradient(circle, rgba(238,236,232,.75) 1px, transparent 1.5px) 0 0 / 6px 6px,
    #0b0b12;
  box-shadow: inset -10px -8px 18px rgba(0,0,0,.85), 0 0 24px rgba(91,95,224,.25); animation: spin 18s linear infinite; }
.scroll { position: absolute; right: var(--gutter); bottom: 3.2rem; display: flex; align-items: center; gap: 1rem; font-size: .85rem; color: var(--muted); z-index: 1; }
.scroll i { width: 1.4rem; height: 2.2rem; border: 1px solid rgba(238,236,232,.45); border-radius: 1rem; display: grid; justify-items: center; padding-top: .45rem; }
.scroll b { width: 2px; height: .4rem; border-radius: 2px; background: var(--sand); animation: wheel 1.8s ease-in-out infinite; }
@keyframes line { from { opacity: 0; transform: translateY(40px); } }
@keyframes spin { to { background-position: 0 0, 6px 0, 0 0; } }
@keyframes wheel { 0% { opacity: 0; transform: translateY(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translateY(.7rem); } }
@media (max-width: 900px) {
  .hero { align-items: flex-end; padding-top: 5.25rem; padding-bottom: 8rem; }
  .photo { left: 50%; top: 9svh; height: min(66svh, 110vw); }
  .copy { padding-left: 0; margin: 0; }
  .nm { font-size: clamp(3rem, 14vw, 4.6rem); }
  .place { bottom: 2rem; } .scroll { display: none; }
}
@media (max-width: 600px) { .place { display: none; } }
</style>
