<template>
  <div class="stage" ref="stageEl" :class="{ reduced }" @click="onClick">

    <!-- SIDE RIG: walk/run/jump -->
    <div class="actor side-actor" ref="srig" style="opacity:0">
      <div class="flip" ref="sflip">
        <div class="lean" ref="slean">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="9650 0 3550 4500" fill="none">
            <defs><path id="sb" d="M10823 1283C10823 647.873 11337.9 133 11973 133C12608.1 133 13123 647.873 13123 1283V3353C13123 3756.17 12796.2 4083 12393 4083H11553C11149.8 4083 10823 3756.17 10823 3353V1283Z" /></defs>
            <path d="M10087.9 2792.83C9782.97 2480.97 9540.39 2035.33 9796.05 1703.03C10009.1 1426.16 10488.8 1530.19 10743.8 1789.31L12232.4 3301.64L11271.3 4003.17L10087.9 2792.83Z" fill="#B55E28" class="tail" ref="sTail" />
            <path d="M11588 3016H12367.2V4110.76C12367.2 4325.93 12192.8 4500.36 11977.6 4500.36C11762.4 4500.36 11588 4325.93 11588 4110.76V3016Z" fill="#DD7B2C" class="foot-b" ref="sfB" />
            <path d="M11453 3016H12232.2V4110.76C12232.2 4325.93 12057.8 4500.36 11842.6 4500.36C11627.4 4500.36 11453 4325.93 11453 4110.76V3016Z" fill="#EFA432" class="foot-f" ref="sfF" />
            <use href="#sb" fill="#EFA432" />
            <mask id="sm" fill="white"><use href="#sb" /></mask>
            <path d="M11553 4083H12393C12796.2 4083 13123 3756.17 13123 3353V1283C13123 647.873 12608.1 133 11973 133C11337.9 133 10823 647.873 10823 1283V3353C10823 3756.17 11149.8 4083 11553 4083Z" stroke-width="24.2747" stroke="#CB862A" mask="url(#sm)" />
            <path d="M11717.1 659.898C11552.2 659.849 11422.5 529.759 11422.5 364.222C11422.5 186.823 11570.6 38.2805 11747.4 38.3322L11780.8 38.3421C11945.8 38.3903 12075.4 168.481 12075.4 334.018C12075.4 511.416 11927.3 659.959 11750.5 659.908L11717.1 659.898Z" fill="#B36028" class="ear" ref="sEar" />
            <ellipse cx="12833" cy="1185.5" rx="95" ry="157.5" fill="#562001" />
            <path d="M13079 1438.33C13079 1402.25 13108.3 1373 13144.3 1373H13158.7C13194.7 1373 13224 1402.25 13224 1438.33V1496.5C13224 1536.54 13191.5 1569 13151.5 1569C13111.5 1569 13079 1536.54 13079 1496.5V1438.33Z" fill="#B45F28" />
            <path d="M12928 1569.5C12928 1490.25 12992.2 1426 13071.5 1426H13080.6C13158.3 1426 13221.9 1487.92 13224 1565.64C13226.2 1646.38 13161.4 1713 13080.6 1713H13071.5C12992.2 1713 12928 1648.75 12928 1569.5Z" fill="#FAE5B8" />
            <rect x="12716" y="810" width="200" height="124" rx="62" fill="#B75C25" />
            <path d="M12791.9 2588.75C12796.5 2410.99 12960.8 2281.86 13135.1 2317.01V2920.2V3222.34C13135.1 3222.34 13139.4 3290.94 13135.1 3331.91C13133.2 3350.44 13135 3384.45 13124.4 3434.38C13113.8 3484.3 13100.8 3536.24 13100.8 3536.24C12936.9 3544.91 12797.5 3417.93 12793 3253.81C12789.7 3137.5 12787 3006.95 12787 2901C12787 2807.21 12789.2 2694.15 12791.9 2588.75Z" fill="#FAE3B7" />
            <path d="M13094.6 3259.46L13132.9 3202.31L13132.9 3225.24L13105.7 3271.89L13094.6 3259.46Z" fill="#EFA432" />
            <path d="M13105.7 3154L13132.9 3202.31L13122.6 3217.56L13094.6 3166.62L13105.7 3154Z" fill="#EFA432" />
            <g class="arm-s" ref="aS" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path ref="aos" stroke="#CB862A" stroke-width="596" />
              <path ref="afs" stroke="#EFA432" stroke-width="560" />
            </g>
          </svg>
        </div>
      </div>
    </div>

    <!-- FRONT RIG: full body -->
    <div class="actor front-actor" ref="rig" style="opacity:0">
      <div class="lean" ref="lean">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="-1350 -60 5900 4650" fill="none">
          <defs>
            <linearGradient id="fog" gradientUnits="userSpaceOnUse" x1="0" y1="2345" x2="0" y2="2750">
              <stop offset="0" stop-color="#CB862A" stop-opacity="0" />
              <stop offset="1" stop-color="#CB862A" />
            </linearGradient>
          </defs>
          <g>
            <rect class="foot-l" ref="fL" x="931" y="2549" width="680" height="2082" rx="340" fill="#F0A431" stroke="#CB862A" stroke-width="10" />
            <rect class="foot-r" ref="fR" x="1642" y="2549" width="680" height="2082" rx="340" fill="#F0A431" stroke="#CB862A" stroke-width="10" />
          </g>
          <g>
            <g class="arm-l" ref="aL" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path ref="aol" stroke="#CB862A" stroke-width="676" />
              <path ref="afl" stroke="#EFA432" stroke-width="640" />
            </g>
            <g class="arm-r" ref="aR" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path ref="aor" stroke="#CB862A" stroke-width="676" />
              <path ref="afr" stroke="#EFA432" stroke-width="640" />
            </g>
          </g>
          <g>
            <path d="M160 1500H3060V3239C3060 3681 2702 4039 2260 4039H960C518 4039 160 3681 160 3239Z" fill="#EFA432" />
            <path d="M160 2345V3239C160 3681 518 4039 960 4039H2260C2702 4039 3060 3681 3060 3239V2345" stroke="url(#fog)" stroke-width="20" fill="none" />
          </g>
          <g transform="translate(-1322 -5201)">
            <g><rect x="2136.27" y="7757.95" width="1705.46" height="1329.87" rx="664.934" fill="#FAE3B7" /></g>
            <g><rect width="266.341" height="38.0142" transform="matrix(0.640813 -0.767697 0.764386 0.644759 2889 8804.73)" fill="#EFA432" /></g>
            <g><rect width="266.341" height="38.0142" transform="matrix(0.640813 0.767697 -0.764386 0.644759 2918.05 8600.26)" fill="#EFA432" /></g>
          </g>
        </svg>
        <div class="vh">
          <BeaverCharacter :state="headState" :auto="false" />
        </div>


      </div>
    </div>

    <!-- Particles: hearts, sparks, wood chips, confetti -->
    <div class="fxlayer">
      <span v-for="p in fx" :key="p.id" class="fx" :class="p.kind" :style="p.style">{{ p.glyph }}</span>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import BeaverCharacter from './BeaverCharacter.vue';

const stageEl = ref(null);
const rig = ref(null), lean = ref(null);
const srig = ref(null), sflip = ref(null), slean = ref(null);
const aL = ref(null), aR = ref(null), aS = ref(null);
const aol = ref(null), afl = ref(null), aor = ref(null), afr = ref(null), aos = ref(null), afs = ref(null);
const fL = ref(null), fR = ref(null);
const sfF = ref(null), sfB = ref(null), sTail = ref(null), sEar = ref(null);
const reduced = ref(false);
const headState = ref('happy');
const fx = ref([]);

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (items) => items[Math.floor(Math.random() * items.length)];
const chance = (p) => Math.random() < p;
const W = () => rig.value?.offsetWidth || 260;
const H = () => rig.value?.offsetHeight || 300;
const SW = () => stageEl.value?.clientWidth || 600;
const sideW = () => srig.value?.offsetWidth || 170;
const edge = () => SW() / 2 + sideW();
const tf = (x = 0, y = 0, r = 0, sx = 1, sy = 1) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;
const armT = (side, angle) => `rotate(${side === 'right' ? angle : -angle}deg)`;
const REST = { L: armT('left', 0), R: armT('right', 0) };
const ease = 'cubic-bezier(.2,.7,.3,1)';

let raf = 0, last = 0, dead = false, paused = false, offscreen = false, hiddenTab = false;
let token = 0, current = null, observer = null, mountedAt = 0, lastPet = 0, directorRunning = false;
const timers = new Set();
const wait = (ms) => new Promise(resolve => {
  const id = setTimeout(() => { timers.delete(id); resolve(); }, ms);
  timers.add(id);
});
function animate(el, frames, duration, easing = ease) {
  if (!el) return Promise.resolve();
  return el.animate(frames, { duration, easing, fill: 'forwards' }).finished.catch(() => {});
}
function show(which) {
  if (rig.value) rig.value.style.opacity = which === 'front' ? '1' : '0';
  if (srig.value) srig.value.style.opacity = which === 'side' ? '1' : '0';
}
function mood(name = 'happy') { headState.value = name; }
function burst(kind = 'spark', count = 3) {
  for (let i = 0; i < count; i++) {
    const id = `${Date.now()}-${Math.random()}`;
    fx.value.push({ id, kind, glyph: kind === 'heart' ? '♥' : '✦', style: { left: `${42 + Math.random() * 16}%`, bottom: '42%', '--dx': `${rand(-30, 30)}px`, '--dy': `${rand(-55, -25)}px`, '--fy': `${rand(-95, -60)}px`, '--r': `${rand(-90, 90)}deg`, '--d': '1.2s' } });
    const timer = setTimeout(() => { timers.delete(timer); fx.value = fx.value.filter(x => x.id !== id); }, 1500);
    timers.add(timer);
  }
}
function cancelAnimations() {
  token++;
  current = null;
  [rig, lean, srig, sflip, slean, aL, aR, aS, fL, fR, sfF, sfB, sTail, sEar].forEach(r => r.value?.getAnimations().forEach(a => a.cancel()));
}
async function frontEntrance() {
  show('front'); mood('happy');
  await Promise.all([
    animate(rig.value, [{ transform: tf(0, H() * 1.08) }, { transform: tf(0, -H() * .035, 0, .97, 1.04), offset: .72 }, { transform: tf() }], 900),
    animate(aL.value, [{ transform: REST.L }, { transform: armT('left', 28), offset: .45 }, { transform: REST.L }], 900),
    animate(aR.value, [{ transform: REST.R }, { transform: armT('right', 28), offset: .45 }, { transform: REST.R }], 900),
  ]);
}
async function wave() {
  mood('excited');
  const arm = aR.value;
  if (!arm) return;
  await animate(arm, [
    { transform: REST.R }, { transform: armT('right', 62), offset: .2 },
    { transform: armT('right', 48), offset: .38 }, { transform: armT('right', 68), offset: .55 },
    { transform: armT('right', 48), offset: .72 }, { transform: REST.R },
  ], 1150);
  mood('happy');
}
async function nod() {
  await animate(lean.value, [{ transform: tf() }, { transform: tf(0, 0, 2), offset: .35 }, { transform: tf(0, 0, -1), offset: .65 }, { transform: tf() }], 750);
}
async function curiousTilt() {
  mood('thinking');
  await animate(lean.value, [{ transform: tf() }, { transform: tf(0, 0, -5), offset: .35 }, { transform: tf(0, 0, -5), offset: .72 }, { transform: tf() }], 1500);
  mood('happy');
}
async function peek() {
  mood('searching'); show('front');
  const dir = chance(.5) ? -1 : 1;
  await animate(rig.value, [{ transform: tf(dir * SW() * .44) }, { transform: tf(dir * SW() * .3, 0, -dir * 5), offset: .3 }, { transform: tf(dir * SW() * .3, 0, -dir * 5), offset: .7 }, { transform: tf(dir * SW() * .44) }], 2200);
  show('none');
}
async function stroll() {
  show('side');
  const dir = chance(.5) ? 1 : -1;
  if (sflip.value) sflip.value.style.transform = `scaleX(${dir})`;
  const distance = edge() * 2;
  const duration = Math.max(2200, Math.min(4200, distance / Math.max(1, SW()) * 2600));
  const steps = [
    { transform: `translateX(${-dir * edge()}px) translateY(0px)` },
    { transform: `translateX(${dir * edge()}px) translateY(0px)` },
  ];
  await animate(srig.value, steps, duration, 'linear');
  show('none');
}
async function play(action, arg) {
  if (dead || paused || reduced.value) return;
  cancelAnimations();
  const mine = token;
  current = action;
  const valid = () => !dead && mine === token;
  try {
    if (['wave', 'ponder', 'pet', 'thanks', 'launch', 'platform'].includes(action) && rig.value?.style.opacity !== '1') {
      await frontEntrance();
      if (!valid()) return;
    }
    if (action === 'arrive') {
      await frontEntrance(); if (!valid()) return;
      await nod(); if (!valid()) return;
      await wave();
    } else if (action === 'wave') await wave();
    else if (action === 'ponder') await curiousTilt();
    else if (action === 'peek') await peek();
    else if (action === 'stroll') await stroll();
    else if (action === 'pet') await wave();
    else if (action === 'thanks' || action === 'launch') {
      mood('love'); burst('heart', 4);
      await Promise.all([wave(), animate(lean.value, [{ transform: tf() }, { transform: tf(0, -H() * .035, 0, 1.04, .96), offset: .5 }, { transform: tf() }], 850)]);
    } else if (action === 'platform') {
      mood(arg?.ready ? 'happy' : 'thinking');
      await nod();
      if (!arg?.ready) await curiousTilt();
    }
  } finally {
    if (valid()) { current = null; mood('happy'); }
  }
}

const ambientActions = [
  { id: 'wave', weight: 1.0, cooldown: 45000 },
  { id: 'ponder', weight: 1.25, cooldown: 30000 },
  { id: 'peek', weight: .7, cooldown: 42000 },
  { id: 'stroll', weight: .28, cooldown: 65000 },
];
const lastAction = Object.create(null);
async function director() {
  if (directorRunning || dead || paused || reduced.value) return;
  directorRunning = true;
  try {
    while (!dead && !paused && !reduced.value) {
      const now = performance.now();
      const available = ambientActions.filter(a => now - (lastAction[a.id] || 0) > a.cooldown);
      const pool = available.length ? available : ambientActions.filter(a => a.id !== 'stroll');
      let n = Math.random() * pool.reduce((sum, a) => sum + a.weight, 0);
      const chosen = pool.find(a => (n -= a.weight) <= 0) || pool[0];
      lastAction[chosen.id] = now;
      await play(chosen.id);
      if (dead || paused) break;
      await wait(rand(9000, 16000));
    }
  } finally {
    directorRunning = false;
    if (!dead && !paused && !reduced.value && !current) director();
  }
}
function cue(name, arg = {}) {
  if (dead || reduced.value || paused) return;
  if (name === 'cta:click') play('thanks');
  else if (name === 'launch') play('launch', arg);
  else if (name === 'platform') play('platform', arg);
}
defineExpose({ cue });
function onClick(e) {
  if (reduced.value || !e.target.closest('.front-actor')) return;
  const now = performance.now();
  if (now - lastPet < 3500) return;
  lastPet = now;
  play('pet');
}
function setPaused(value) {
  if (paused === value) return;
  paused = value;
  if (value) cancelAnimations();
  else if (!current) director();
}
function onVisibility() {
  hiddenTab = document.hidden;
  setPaused(hiddenTab || offscreen);
}
onMounted(() => {
  // Give the arm strokes a relaxed resting curve before the first gesture.
  aol.value?.setAttribute('d', 'M293 2366 C340 2570 490 2740 760 2840');
  afl.value?.setAttribute('d', 'M293 2366 C340 2570 490 2740 760 2840');
  aor.value?.setAttribute('d', 'M2927 2366 C2880 2570 2730 2740 2460 2840');
  afr.value?.setAttribute('d', 'M2927 2366 C2880 2570 2730 2740 2460 2840');
  aos.value?.setAttribute('d', 'M11760 2350 C11800 2550 11900 2700 12000 2800');
  afs.value?.setAttribute('d', 'M11760 2350 C11800 2550 11900 2700 12000 2800');
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced.value) { show('front'); return; }
  show('none');
  director();
  observer = new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    setPaused(offscreen || hiddenTab);
  }, { threshold: .05 });
  observer.observe(stageEl.value);
  document.addEventListener('visibilitychange', onVisibility);
});
onUnmounted(() => {
  dead = true; cancelAnimations();
  timers.forEach(clearTimeout); timers.clear();
  observer?.disconnect();
  document.removeEventListener('visibilitychange', onVisibility);
});
</script>

<style scoped>
.stage {
  position: relative;
  width: 100%;
  height: clamp(320px, 46vw, 520px);
  overflow: hidden;
  background: transparent;
}

/* Centring uses the individual `translate` property so the animated `transform`
   (Web Animations) never overrides it. */
.actor { position: absolute; left: 50%; bottom: 0; translate: -50% 0; transform-origin: 50% 100%; }
.front-actor { width: clamp(220px, 30vw, 380px); aspect-ratio: 5900/4650; z-index: 3; }
.side-actor { width: clamp(140px, 18vw, 230px); aspect-ratio: 3550/4500; z-index: 2; }
.lean, .flip { position: relative; width: 100%; height: 100%; transform-origin: 50% 100%; }
.lean > svg { width: 100%; height: 100%; overflow: visible; display: block; }
.vh { position: absolute; left: 14.407%; top: -7.312%; width: 72.169%; height: 67.634%; pointer-events: none; }
.vh :deep(.beaver-character) { display: block; width: 100%; height: 100%; }
.vh :deep(svg) { width: 100%; height: 100%; display: block; overflow: visible; }
.vh :deep(svg > g:first-of-type) { transform: none !important; }
.vh :deep(path[stroke="#CB862A"]) { stroke: none; }
.arm-l, .arm-r, .arm-s { transform-box: view-box; }
.arm-l { transform-origin: 293px 2366px; }
.arm-r { transform-origin: 2927px 2366px; }
.arm-s { transform-origin: 11760px 2350px; }
.tail, .ear { transform-box: fill-box; } .tail { transform-origin: 95% 85%; } .ear { transform-origin: 50% 90%; }
.foot-f, .foot-b { transform-box: fill-box; transform-origin: 50% 0; }

/* ── particles ── */
.fxlayer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 7; }
.fx { position: absolute; opacity: 0; animation: fxfly var(--d, 1.3s) cubic-bezier(.2,.7,.3,1) forwards; }
.fx.heart { color: #e85b6a; font-size: 1.1rem; }
.fx.spark { color: #f0a431; font-size: 1rem; }
.fx.chip { width: 7px; height: 4px; border-radius: 1px; background: #b36028; }
.fx.chip:nth-child(2n) { background: #cb862a; }
.fx.confetti { width: 7px; height: 10px; border-radius: 2px; background: var(--c, #f0a431); }
@keyframes fxfly {
  0%   { transform: translate(0, 0) rotate(0) scale(.6); opacity: 0; }
  12%  { opacity: 1; }
  45%  { transform: translate(calc(var(--dx) * .75), var(--dy)) rotate(calc(var(--r) * .5)) scale(1); }
  100% { transform: translate(var(--dx), var(--fy)) rotate(var(--r)) scale(1); opacity: 0; }
}



@media (max-width: 680px) {
  .stage { height: 300px; }
  .front-actor { width: min(72vw, 300px); }
  .side-actor { width: min(42vw, 180px); }
}
@media (prefers-reduced-motion: reduce) {
}
</style>
