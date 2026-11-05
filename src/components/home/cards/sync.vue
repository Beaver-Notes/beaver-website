<template>
  <!-- Mirrors MobileSyncStrip: status pill with icon + phase text + sync-now + progress -->
  <div
    class="mx-auto w-full rounded-2xl bg-white/95 px-3 py-2 shadow-lg ring-1 ring-black/5 backdrop-blur-xl dark:bg-neutral-900/95 dark:ring-white/10"
  >
    <p
      class="mb-1.5 text-left text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500"
    >
      Live · press Sync now
    </p>
    <div role="status" aria-live="polite" class="flex w-full items-center gap-2">
      <RiCheckLine
        v-if="idle"
        class="h-4 w-4 shrink-0 text-green-500"
      />
      <RiLoopRightLine
        v-else
        class="h-4 w-4 shrink-0 animate-spin text-primary motion-reduce:animate-none"
      />
      <span
        class="min-w-0 flex-1 truncate text-left text-sm text-neutral-800 dark:text-neutral-200"
      >
        {{ status }}
      </span>
      <span
        class="shrink-0 text-xs text-neutral-500 dark:text-neutral-400"
      >
        {{ stamp }}
      </span>
      <button
        type="button"
        :disabled="syncing"
        class="shrink-0 rounded-xl px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10 active:scale-95 disabled:cursor-default disabled:opacity-40"
        @click="run"
      >
        {{ syncing ? "Syncing…" : "Sync now" }}
      </button>
    </div>
    <div class="mt-1.5 h-1 rounded bg-primary/20">
      <div
        class="h-1 rounded bg-primary transition-all duration-300"
        :style="{ width: progress + '%' }"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from "vue";
import { RiLoopRightLine, RiCheckLine } from "@remixicon/vue";

const phases = ["Encrypting changes…", "Pushing 3 notes…", "Fetching updates…"];
const syncing = ref(false);
const idle = computed(() => !syncing.value);
const status = ref("Up to date");
const stamp = ref("just now");
const progress = ref(100);

let timer = null;
let step = 0;

function run() {
  if (syncing.value) return;
  syncing.value = true;
  step = 0;
  progress.value = 6;
  status.value = phases[0];
  timer = setInterval(() => {
    step += 1;
    progress.value = Math.min(100, progress.value + 24);
    status.value = phases[step % phases.length];
    if (progress.value >= 100) {
      clearInterval(timer);
      timer = null;
      syncing.value = false;
      status.value = "Up to date";
      stamp.value = "just now";
    }
  }, 500);
}

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>
