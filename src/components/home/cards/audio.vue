<template>
    <div
        contenteditable="true"
        class="prose prose-sm max-w-none outline-none text-neutral-800 dark:text-white font-sans text-left"
    >
        <h1 class="text-lg font-semibold mb-2">Butterfly Life Cycle</h1>
        <p class="mb-2">
            This note outlines the four major stages in a butterfly’s life. It
            begins with the egg, followed by the
            <mark
                class="bg-yellow-200/60 dark:bg-yellow-300/30 dark:text-[color:var(--selected-dark-text)]"
                >larva (caterpillar)</mark
            >, which grows rapidly before entering the
            <mark
                class="bg-green-200/50 dark:bg-green-300/30 dark:text-[color:var(--selected-dark-text)]"
                >pupa (chrysalis)</mark
            >
            stage.
        </p>
    </div>
    <div class="w-full flex justify-center">
        <!-- Mirrors Beaver-Notes AudioComponent: pill player, time, scrub bar, speed -->
        <div
            class="mt-2 mb-2 w-full rounded-xl border bg-neutral-50 dark:bg-neutral-900 px-3 py-1.5"
            title="field-recording.mp3"
        >
            <div class="flex items-center gap-3 min-w-0">
                <button
                    type="button"
                    aria-label="Play"
                    class="flex items-center justify-center shrink-0 rounded-full size-8 text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10 active:scale-95 transition"
                >
                    <RiPlayFill class="size-4" />
                </button>
                <p
                    class="shrink-0 tabular-nums text-xs text-neutral-500 dark:text-neutral-400"
                >
                    00:03/00:09
                </p>
                <div
                    class="group h-3 flex flex-1 items-center cursor-pointer min-w-12"
                    role="progressbar"
                    aria-valuenow="3"
                    aria-valuemin="0"
                    aria-valuemax="9"
                >
                    <div
                        class="relative h-1 w-full rounded-full bg-neutral-200 dark:bg-neutral-700"
                    >
                        <div
                            class="absolute inset-y-0 left-0 rounded-full bg-primary"
                            style="width: 33%"
                        ></div>
                        <div
                            class="absolute top-1/2 size-3 rounded-full bg-primary cursor-grab -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-125"
                            style="left: 33%"
                        ></div>
                    </div>
                </div>
                <button
                    type="button"
                    aria-label="Playback speed 1x"
                    class="flex items-center justify-center rounded-full text-neutral-500 hover:bg-black/5 size-8 tabular-nums text-xs font-semibold dark:text-neutral-400 dark:hover:bg-white/10 transition-colors"
                >
                    1x
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { RiPlayFill } from "@remixicon/vue";
</script>
