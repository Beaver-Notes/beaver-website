<script setup>
// Mirrors the app's AudioComponent: pill player with time, scrub bar and speed.
import { ref, computed, onBeforeUnmount } from "vue";
import { RiPlayFill, RiPauseFill } from "@remixicon/vue";

defineProps({ label: { type: String, default: "recording.m4a" } });

const total = 9;
const t = ref(3);
const playing = ref(false);
let timer = null;
const pct = computed(() => (t.value / total) * 100);
const fmt = (n) => `00:${String(Math.floor(n)).padStart(2, "0")}`;

function toggle() {
    playing.value = !playing.value;
    clearInterval(timer);
    if (playing.value) {
        if (t.value >= total) t.value = 0;
        timer = setInterval(() => {
            t.value += 0.25;
            if (t.value >= total) {
                t.value = total;
                playing.value = false;
                clearInterval(timer);
            }
        }, 250);
    }
}
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
    <div
        class="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-1.5 dark:border-neutral-800 dark:bg-neutral-900"
        :title="label"
    >
        <div class="flex min-w-0 items-center gap-3">
            <button
                type="button"
                :aria-label="playing ? 'Pause' : 'Play'"
                class="flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-700 transition hover:bg-black/5 active:scale-95 dark:text-neutral-200 dark:hover:bg-white/10"
                @click="toggle"
            >
                <RiPauseFill v-if="playing" class="size-4" />
                <RiPlayFill v-else class="size-4" />
            </button>
            <p class="m-0 shrink-0 text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                {{ fmt(t) }}/{{ fmt(total) }}
            </p>
            <div class="flex h-3 min-w-12 flex-1 items-center" role="progressbar" :aria-valuenow="Math.round(t)" aria-valuemin="0" :aria-valuemax="total">
                <div class="relative h-1 w-full rounded-full bg-neutral-200 dark:bg-neutral-700">
                    <div class="absolute inset-y-0 left-0 rounded-full bg-primary" :style="{ width: pct + '%' }" />
                    <div class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" :style="{ left: pct + '%' }" />
                </div>
            </div>
            <span class="flex size-8 items-center justify-center text-xs font-semibold tabular-nums text-neutral-500 dark:text-neutral-400">1x</span>
        </div>
    </div>
</template>
