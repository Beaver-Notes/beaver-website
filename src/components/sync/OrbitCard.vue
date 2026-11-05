<template>
  <div
    data-canvas-card
    role="img"
    aria-label="Twenty-six named multiplayer cursors circling on an invisible sphere, growing and sharpening as they pass the front, blurring and fading as they slip behind, around a thin violet ring that slowly breathes. Now and then one of them types, clicks, or nudges itself a little off course."
    :style="viewTransitionName ? { viewTransitionName } : undefined"
    class="relative mx-auto w-full cursor-grab select-none overflow-hidden active:cursor-grabbing"
  >
    <canvas ref="canvasRef" class="h-full w-full cursor-none" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { Orbit } from "../../lib/engine";

const props = defineProps({
  bare: { type: Boolean, default: false },
  viewTransitionName: { type: String, default: undefined },
  inTransition: { type: Boolean, default: false },
});

const canvasRef = ref(null);

let engine = null;
let io = null;
let onScreen = false;
let hidden = false;
let inTransition = props.inTransition;
let reduced = false;

let resizeTimer = 0;
let dragTimer = 0;
let claimed = false;
let startX = 0;
let startY = 0;
let lastClientX = 0;
let lastClientY = 0;
let havePointer = false;
let raf = 0;

const sync = () => {
  if (!engine || reduced) return;
  if (onScreen && !hidden && !inTransition) engine.start();
  else engine.stop();
};

watch(
  () => props.inTransition,
  (v) => {
    inTransition = v;
    sync();
  },
);

function frac(canvas, e) {
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
}

let onMove, onScroll, onLeave, onVis, onResize;
let onDown, onDrag, onUp;

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  raf = requestAnimationFrame(() => {
    if (!canvasRef.value) return;
    engine = new Orbit(canvas);
    if (!engine.ok) return;
    if (reduced) engine.renderStill();
    else sync();

    // Best-effort: pick up a custom font already loaded on the page via
    // the --font-neue-montreal CSS variable, if the host app defines one.
    if (document.fonts?.load) {
      const probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden";
      probe.style.fontFamily = "var(--font-neue-montreal)";
      probe.textContent = "Ag";
      document.body.appendChild(probe);
      const fam = getComputedStyle(probe)
        .fontFamily.split(",")[0]
        .replace(/["']/g, "")
        .trim();
      probe.remove();
      if (fam) {
        document.fonts
          .load(`600 1em "${fam}"`)
          .then(() => engine?.setFont(`"${fam}", sans-serif`), () => {});
      }
    }
  });

  io = new IntersectionObserver(
    (es) => {
      onScreen = es[0]?.isIntersecting ?? false;
      sync();
    },
    { threshold: 0.2 },
  );
  io.observe(canvas);

  onVis = () => {
    hidden = document.hidden;
    sync();
  };
  document.addEventListener("visibilitychange", onVis);

  onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => engine?.resize(), 120);
  };
  window.addEventListener("resize", onResize);

  const push = () => {
    if (!havePointer) return;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    engine?.setPointer({
      x: (lastClientX - r.left) / r.width,
      y: (lastClientY - r.top) / r.height,
    });
  };

  onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    havePointer = true;
    push();
  };
  onScroll = () => push();
  onLeave = () => {
    engine?.setPointer(null);
    engine?.dragEnd();
  };
  // Tracked on the window, not the canvas — see the original spec's note
  // on why this matters: the card needs to see the pointer approaching,
  // not "teleport in" the instant it crosses the canvas boundary.
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("blur", onLeave);

  onDown = (e) => {
    const p = frac(canvas, e);
    if (!p) return;
    startX = p.x;
    startY = p.y;
    claimed = e.pointerType === "mouse";
    dragTimer = performance.now();
    if (claimed) {
      canvas.setPointerCapture(e.pointerId);
      engine?.dragStart(p);
    }
  };
  onDrag = (e) => {
    const p = frac(canvas, e);
    if (!p) return;
    if (!claimed) {
      const dx = Math.abs(p.x - startX);
      const dy = Math.abs(p.y - startY);
      if (dx < 0.02 && dy < 0.02) return;
      if (dx <= dy) return;
      claimed = true;
      canvas.setPointerCapture(e.pointerId);
      engine?.dragStart({ x: startX, y: startY });
    }
    const now = performance.now();
    const dt = Math.min(Math.max((now - dragTimer) / 1000, 1 / 240), 0.1);
    dragTimer = now;
    engine?.dragMove(p, dt);
    e.preventDefault();
  };
  onUp = (e) => {
    if (claimed && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    claimed = false;
    engine?.dragEnd();
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onDrag);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
});

onUnmounted(() => {
  cancelAnimationFrame(raf);
  io?.disconnect();
  if (onVis) document.removeEventListener("visibilitychange", onVis);
  if (onResize) window.removeEventListener("resize", onResize);
  if (onMove) window.removeEventListener("pointermove", onMove);
  if (onScroll) window.removeEventListener("scroll", onScroll);
  if (onLeave) window.removeEventListener("blur", onLeave);

  const canvas = canvasRef.value;
  if (canvas) {
    if (onDown) canvas.removeEventListener("pointerdown", onDown);
    if (onDrag) canvas.removeEventListener("pointermove", onDrag);
    if (onUp) {
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    }
  }
  window.clearTimeout(resizeTimer);
  engine?.destroy();
});
</script>
