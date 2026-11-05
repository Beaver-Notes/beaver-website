<template>
  <!-- Mirrors HistoryPanel: version scrubber + selected version card -->
  <div
    class="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left dark:border-neutral-800 dark:bg-neutral-900"
  >
    <div class="flex items-center gap-2 px-1">
      <div class="relative h-1.5 flex-1 rounded bg-neutral-200 dark:bg-neutral-700">
        <div class="absolute inset-y-0 left-0 rounded bg-primary/40" style="width: 25%"></div>
      </div>
    </div>
    <div class="mt-1 flex justify-between px-0.5">
      <button
        v-for="(v, i) in versions"
        :key="v.t"
        type="button"
        :title="v.t"
        :aria-label="`Version ${v.t}`"
        class="h-3 w-3 rounded-full transition-all"
        :class="
          i === selected
            ? 'scale-125 bg-primary'
            : 'bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-600'
        "
        @click="selected = i"
      ></button>
    </div>
    <div
      class="mt-2.5 flex items-center gap-3 rounded-xl bg-white p-2.5 dark:bg-neutral-950"
    >
      <div class="min-w-0 flex-1">
        <p class="truncate text-[13px] font-medium text-neutral-800 dark:text-neutral-100">
          {{ versions[selected].t }}
        </p>
        <p class="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
          {{ versions[selected].words }} words
          <span v-if="selected < versions.length - 1" class="text-green-600 dark:text-green-400">
            · +{{ versions[selected].words - versions[selected + 1].words }}
          </span>
        </p>
      </div>
      <button
        type="button"
        class="shrink-0 rounded-xl bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-primary transition active:scale-95"
      >
        Restore
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const versions = [
  { t: "Today · 14:32", words: 812 },
  { t: "Today · 09:15", words: 790 },
  { t: "Yesterday · 18:40", words: 764 },
  { t: "Monday · 12:02", words: 701 },
];

const selected = ref(0);
</script>
