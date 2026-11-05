<template>
  <!-- Mirrors PresenceAvatars: stacked peer avatars + live author carets -->
  <div
    class="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900"
  >
    <p
      class="mb-2 text-left text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500"
    >
      Live · click an avatar to spotlight their edit
    </p>
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center -space-x-2">
        <button
          v-for="p in peers"
          :key="p.name"
          type="button"
          :title="p.name"
          :aria-pressed="selected === p.short"
          :aria-label="`Spotlight ${p.name}`"
          class="relative flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-offset-1 dark:ring-neutral-900"
          :class="selected && selected !== p.short ? 'opacity-40 saturate-50' : ''"
          :style="{
            backgroundColor: p.color,
            boxShadow: selected === p.short ? `0 0 0 2px ${p.color}` : undefined,
          }"
          @click="toggle(p.short)"
        >
          {{ p.initials }}
        </button>
        <span
          title="2 more"
          class="relative flex h-7 w-7 items-center justify-center rounded-full bg-neutral-200 text-[11px] font-medium tabular-nums text-neutral-600 ring-2 ring-white dark:bg-neutral-700 dark:text-neutral-300 dark:ring-neutral-900"
        >
          +2
        </span>
      </div>
      <span class="truncate text-xs text-neutral-500 dark:text-neutral-400">
        {{ typing }} is typing…
      </span>
    </div>
    <div
      class="mt-3 rounded-xl bg-white p-3 pt-5 text-left text-[13px] leading-7 text-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
    >
      <p>
        <span
          class="relative rounded-sm px-0.5 transition-opacity"
          :class="selected && selected !== 'Aya' ? 'opacity-30' : ''"
          style="background-color: #10b98122"
        >
          <span
            class="absolute -left-px top-0 h-full w-0.5 rounded"
            style="background-color: #10b981"
          ></span>
          <span
            class="absolute -top-4 left-0 whitespace-nowrap rounded px-1 text-[10px] font-semibold leading-4 text-white"
            style="background-color: #10b981"
            >Aya</span
          >
          Spring migration
        </span>
        peaks in
        <span
          class="relative rounded-sm px-0.5 transition-opacity"
          :class="selected && selected !== 'Priya' ? 'opacity-30' : ''"
          style="background-color: #7c3aed22"
        >
          <span
            class="absolute -left-px top-0 h-full w-0.5 rounded"
            style="background-color: #7c3aed"
          ></span>
          <span
            class="absolute -top-4 left-0 whitespace-nowrap rounded px-1 text-[10px] font-semibold leading-4 text-white"
            style="background-color: #7c3aed"
            >Priya</span
          >
          late April
        </span>
        across
        <span
          class="relative rounded-sm px-0.5 transition-opacity"
          :class="selected && selected !== 'Tom' ? 'opacity-30' : ''"
          style="background-color: #0ea5e922"
        >
          <span
            class="absolute -left-px top-0 h-full w-0.5 rounded"
            style="background-color: #0ea5e9"
          ></span>
          <span
            class="absolute -top-4 left-0 whitespace-nowrap rounded px-1 text-[10px] font-semibold leading-4 text-white"
            style="background-color: #0ea5e9"
            >Tom</span
          >
          the valley
        </span>.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const peers = [
  { name: "Priya Nair", short: "Priya", initials: "PN", color: "#7c3aed" },
  { name: "Tom Becker", short: "Tom", initials: "TB", color: "#0ea5e9" },
  { name: "Aya Sato", short: "Aya", initials: "AS", color: "#10b981" },
];

const selected = ref(null);

function toggle(short) {
  selected.value = selected.value === short ? null : short;
}

const names = ["Priya", "Tom", "Aya"];
const typing = ref(names[0]);
let idx = 0;
let interval = null;

onMounted(() => {
  interval = setInterval(() => {
    idx = (idx + 1) % names.length;
    typing.value = names[idx];
  }, 2400);
});

onBeforeUnmount(() => {
  if (interval) clearInterval(interval);
});
</script>
