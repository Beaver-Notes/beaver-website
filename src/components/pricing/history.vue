<script setup>
// Mirrors the app's HistoryPanel (components/note/HistoryPanel.vue): header with
// title and meta, a bar timeline with a floating version bubble, and an
// inspector with the selected version, its chips, a snippet and actions.
// Cropped to the History tab, and fully static: no data leaves this page.
import { ref, computed } from "vue";
import { RiArrowRightSLine, RiCheckLine } from "@remixicon/vue";

const heights = [
    38, 52, 30, 64, 44, 72, 36, 58, 48, 80, 34, 66, 42, 54, 90, 40, 62, 46, 70,
    32, 56, 76, 50, 100,
];
const milestoneEvery = 6;
const count = heights.length;

const versions = heights.map((h, i) => ({
    no: i + 1,
    words: 120 + Math.round(h * 2.3) + i * 7,
    author: ["You", "Ana", "You", "Sam"][i % 4],
    when: i === count - 1 ? "Just now" : `${count - 1 - i} edits ago`,
    snippet: [
        "Draft outline for the Q4 plan with three goals.",
        "Added owners next to each goal and moved the review to Thursday.",
        "Rewrote the intro. Cut the two paragraphs about last quarter.",
        "Added a checklist for the launch and linked the contract note.",
    ][i % 4],
}));

const selected = ref(count - 1);
const current = computed(() => versions[selected.value]);
const isLatest = computed(() => selected.value === count - 1);
const bubbleLeft = computed(
    () => `clamp(2.4rem, ${((selected.value + 0.5) / count) * 100}%, calc(100% - 2.4rem))`,
);

function step(delta) {
    // The older-version arrow moves left, as in the app.
    selected.value = Math.min(count - 1, Math.max(0, selected.value + delta));
}
function initials(name) {
    return name.slice(0, 1).toUpperCase();
}
const hue = (name) => ({ You: 32, Ana: 210, Sam: 150 })[name] ?? 210;
</script>

<template>
    <section
        class="w-full overflow-hidden rounded-[18px] border border-stone-200 bg-white text-left text-sm text-stone-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_28px_-10px_rgba(0,0,0,0.16)] dark:border-[#363431] dark:bg-[#1c1b1a] dark:text-[#f5f4f2] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_12px_28px_-10px_rgba(0,0,0,0.6)]"
        aria-label="Note history example"
    >
        <header class="flex items-center gap-3 px-4 pb-3 pt-3.5">
            <div class="min-w-0">
                <h3 class="m-0 text-[15px] font-semibold">Note History</h3>
                <p class="m-0 text-xs text-[#68625c] dark:text-[#a8a29c]">
                    {{ count }} versions · last edited just now
                </p>
            </div>
        </header>

        <div
            class="grid border-t border-stone-200 dark:border-[#363431] sm:grid-cols-[minmax(0,1fr)_13.5rem]"
        >
            <!-- Timeline -->
            <div class="flex min-w-0 flex-col justify-center py-5 pl-4 pr-2 sm:pl-5">
                <div class="flex items-center gap-1">
                    <button
                        type="button"
                        class="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-[#68625c] transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-[#a8a29c] dark:hover:bg-[#262524] dark:hover:text-[#f5f4f2]"
                        aria-label="Older version"
                        @click="step(-1)"
                    >
                        <RiArrowRightSLine class="h-5 w-5 -scale-x-100" />
                    </button>

                    <div class="relative min-w-0 flex-1 pt-[38px]">
                        <span
                            class="absolute left-0 top-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-stone-900 px-2.5 py-[3px] text-xs font-semibold text-white transition-[left] duration-[400ms] ease-[var(--ease-spring)] dark:bg-[#f5f4f2] dark:text-[#1c1b1a]"
                            :style="{ left: bubbleLeft }"
                            aria-hidden="true"
                        >
                            Version {{ current.no }}
                        </span>
                        <div
                            class="mb-1 flex h-16 items-end gap-[3px]"
                            role="group"
                            aria-label="Version timeline"
                        >
                            <button
                                v-for="(h, i) in heights"
                                :key="i"
                                type="button"
                                class="flex-1 rounded-sm transition-colors duration-200"
                                :class="
                                    i === selected
                                        ? 'bg-primary outline outline-[3px] outline-primary/20'
                                        : (i + 1) % milestoneEvery === 0
                                          ? 'bg-[#68625c]/70 hover:bg-[#68625c] dark:bg-[#a8a29c]/60 dark:hover:bg-[#a8a29c]'
                                          : 'bg-stone-200 hover:bg-stone-300 dark:bg-[#363431] dark:hover:bg-[#4a4743]'
                                "
                                :style="{ height: h + '%' }"
                                :aria-label="`Version ${i + 1}`"
                                :aria-pressed="i === selected"
                                @click="selected = i"
                            />
                        </div>
                        <div
                            class="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#68625c] dark:text-[#a8a29c]"
                        >
                            <span>Oldest</span>
                            <button
                                type="button"
                                class="-m-0.5 rounded-md px-1.5 py-0.5 transition-colors hover:text-stone-900 dark:hover:text-[#f5f4f2]"
                                :class="!isLatest ? '!font-semibold text-primary' : ''"
                                @click="selected = count - 1"
                            >
                                Latest
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        class="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-[#68625c] transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-[#a8a29c] dark:hover:bg-[#262524] dark:hover:text-[#f5f4f2]"
                        aria-label="Newer version"
                        @click="step(1)"
                    >
                        <RiArrowRightSLine class="h-5 w-5" />
                    </button>
                </div>
            </div>

            <!-- Inspector -->
            <div
                :key="selected"
                class="flex min-w-0 flex-col gap-2.5 border-t border-stone-200 bg-stone-100 p-4 dark:border-[#363431] dark:bg-[#262524] sm:border-l sm:border-t-0"
            >
                <div class="flex items-center gap-2.5">
                    <span
                        class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
                        :style="{ background: `hsl(${hue(current.author)} 50% 40%)` }"
                        aria-hidden="true"
                    >
                        {{ initials(current.author) }}
                    </span>
                    <div class="min-w-0">
                        <h4 class="m-0 text-[15px] font-semibold">
                            Version {{ current.no }}
                        </h4>
                        <small class="text-xs text-[#68625c] dark:text-[#a8a29c]">
                            {{ current.author }} · {{ current.when }}
                        </small>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    <span
                        class="inline-flex items-center rounded-full bg-white px-[9px] py-0.5 text-xs font-semibold text-[#68625c] dark:bg-[#1c1b1a] dark:text-[#a8a29c]"
                    >
                        {{ current.words }} words
                    </span>
                    <span
                        v-if="isLatest"
                        class="inline-flex items-center rounded-full bg-primary/20 px-[9px] py-0.5 text-xs font-semibold text-brand-ink dark:bg-primary/30"
                    >
                        Current
                    </span>
                </div>
                <p class="m-0 line-clamp-3 text-[#68625c] dark:text-[#a8a29c]">
                    {{ current.snippet }}
                </p>
                <div class="mt-auto pt-1">
                    <p
                        v-if="isLatest"
                        class="m-0 text-xs leading-[1.45] text-[#68625c] dark:text-[#a8a29c]"
                    >
                        This is the current version. Pick an earlier one on the
                        timeline and it opens in the editor.
                    </p>
                    <div v-else class="flex gap-2">
                        <button
                            type="button"
                            class="inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-[10px] px-3.5 font-medium text-[#68625c] transition-colors hover:bg-white hover:text-stone-900 dark:text-[#a8a29c] dark:hover:bg-[#1c1b1a] dark:hover:text-[#f5f4f2]"
                            @click="selected = count - 1"
                        >
                            Back to current
                        </button>
                        <button
                            type="button"
                            class="inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-primary bg-primary px-3.5 font-medium text-neutral-900 transition active:scale-[0.97]"
                        >
                            <RiCheckLine class="hidden h-4 w-4" aria-hidden="true" />
                            Restore
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
