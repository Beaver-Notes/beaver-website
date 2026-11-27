<script setup>
// Mirrors the app's PresenceAvatars (card variant) with its "N people here"
// popover list, plus the live author carets from the editor. Static demo data.
import { ref, onMounted, onBeforeUnmount } from "vue";

const peers = [
    { name: "Ana Rossi", short: "Ana", initials: "AR", color: "#10b981", where: "Editing the intro" },
    { name: "Sam Lee", short: "Sam", initials: "SL", color: "#0ea5e9", where: "Editing the checklist" },
    { name: "Lea Novak", short: "Lea", initials: "LN", color: "#a855f7", where: "Viewing" },
];

const selected = ref(null);
function toggle(short) {
    selected.value = selected.value === short ? null : short;
}

const typing = ref(peers[0].short);
let idx = 0;
let timer = null;
onMounted(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => {
        idx = (idx + 1) % 2;
        typing.value = peers[idx].short;
    }, 2400);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
    <div class="w-full space-y-3 text-left" aria-label="Live presence example" role="group">
        <!-- Card-variant trigger row -->
        <div
            class="flex h-9 w-full items-center -space-x-1.5 rounded-xl border border-neutral-200/50 bg-neutral-50/80 px-2 dark:border-neutral-800 dark:bg-neutral-800/40"
        >
            <button
                v-for="(p, i) in peers"
                :key="p.short"
                type="button"
                :title="p.name"
                :aria-pressed="selected === p.short"
                :aria-label="`Spotlight ${p.name}`"
                class="relative flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white shadow-sm ring-2 ring-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-secondary dark:ring-neutral-900"
                :class="selected && selected !== p.short ? 'opacity-40' : ''"
                :style="{ backgroundColor: p.color, zIndex: peers.length - i }"
                @click="toggle(p.short)"
            >
                {{ p.initials }}
            </button>
            <span
                class="relative z-0 flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium tabular-nums text-neutral-500 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-900"
            >
                +2
            </span>
            <span class="ml-auto flex shrink-0 items-center gap-1.5 pl-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                <span class="relative flex h-2 w-2">
                    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none"></span>
                    <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                <span class="tabular-nums">5 online</span>
            </span>
        </div>

        <!-- The "people here" list -->
        <div class="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <h4 class="border-b border-neutral-100 px-3 pb-2 pt-2.5 text-xs font-semibold text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                5 people here
            </h4>
            <ul class="py-1">
                <li
                    v-for="p in peers"
                    :key="p.short"
                    class="flex items-center gap-2.5 px-3 py-1.5"
                >
                    <span
                        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                        :style="{ backgroundColor: p.color }"
                        aria-hidden="true"
                    >
                        {{ p.initials }}
                    </span>
                    <div class="min-w-0 flex-1">
                        <p class="truncate text-[13px] font-medium text-neutral-800 dark:text-neutral-100">{{ p.name }}</p>
                        <p class="truncate text-xs text-neutral-500 dark:text-neutral-400">{{ p.where }}</p>
                    </div>
                </li>
            </ul>
        </div>

        <!-- Live carets in the note -->
        <div class="rounded-xl bg-neutral-500/5 p-3 pt-5 text-[13px] leading-7 text-neutral-700 dark:bg-white/5 dark:text-neutral-300">
            <p>
                <span
                    class="relative rounded-sm px-0.5 transition-opacity"
                    :class="selected && selected !== 'Ana' ? 'opacity-30' : ''"
                    style="background-color: #10b98122"
                >
                    <span class="absolute -left-px top-0 h-full w-0.5 rounded" style="background-color: #10b981"></span>
                    <span class="absolute -top-4 left-0 whitespace-nowrap rounded px-1 text-[10px] font-semibold leading-4 text-white" style="background-color: #10b981">Ana</span>
                    Launch review
                </span>
                moves to
                <span
                    class="relative rounded-sm px-0.5 transition-opacity"
                    :class="selected && selected !== 'Sam' ? 'opacity-30' : ''"
                    style="background-color: #0ea5e922"
                >
                    <span class="absolute -left-px top-0 h-full w-0.5 rounded" style="background-color: #0ea5e9"></span>
                    <span class="absolute -top-4 left-0 whitespace-nowrap rounded px-1 text-[10px] font-semibold leading-4 text-white" style="background-color: #0ea5e9">Sam</span>
                    Thursday
                </span>.
            </p>
            <p class="mt-3 text-xs text-neutral-500 dark:text-neutral-400" aria-live="off">{{ typing }} is typing…</p>
        </div>
    </div>
</template>
