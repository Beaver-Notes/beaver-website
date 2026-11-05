<template>
    <div
        contenteditable="false"
        class="prose prose-sm max-w-none outline-none text-neutral-800 dark:text-white font-sans text-left"
    >
        <h1 class="text-lg font-semibold mb-2">Bubble Sort Algorithm</h1>
        <p class="mb-2">
            A bubble sort algorithm, is a simple sorting technique that
            repeatedly steps through the list, compares adjacent elements, and
            swaps them if they are in the wrong order.
        </p>
        <!-- Mirrors CodeBlockComponent: floating toolbar + gutter line numbers -->
        <div class="relative">
            <div
                class="absolute right-2 top-2 z-10 flex items-center gap-1 border rounded-xl px-2 py-1 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700"
            >
                <span class="text-xs text-neutral-500 dark:text-neutral-400">{{
                    selectedLanguage || "auto"
                }}</span>
                <span class="border-r h-4 mx-0.5" />
                <button
                    class="flex items-center justify-center rounded-md p-0.5 text-neutral-500 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10 transition-colors"
                    aria-label="Copy code"
                    @click="copyCode"
                >
                    <RiClipboardLine v-if="!copied" class="w-4 h-4" />
                    <RiCheckLine v-else class="w-4 h-4 text-green-500" />
                </button>
            </div>
            <pre
                class="grid overflow-auto text-sm leading-snug rounded-xl bg-neutral-100 dark:bg-neutral-800 p-0 pr-4"
                style="grid-template-columns: auto minmax(0, 1fr)"
            ><span
                    class="sticky left-0 z-[1] select-none text-right font-mono text-xs leading-snug px-3 mr-3 border-r border-neutral-300/50 dark:border-neutral-600/50 text-neutral-400 dark:text-neutral-500 bg-neutral-100 dark:bg-neutral-800"
                    aria-hidden="true"
                ><span v-for="n in lineCount" :key="n" class="block">{{ n }}</span></span><code class="hljs text-sm font-mono min-w-0 py-2" v-html="highlightedCode"></code></pre>
        </div>
    </div>
    <div
        class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white dark:to-neutral-900 pointer-events-none"
    ></div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { RiClipboardLine, RiCheckLine } from "@remixicon/vue";
import { createLowlight, common } from "lowlight";
import { toHtml } from "hast-util-to-html";

const lowlight = createLowlight(common);

const code = ref(`def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`);

const selectedLanguage = ref<string | null>("py");
const copied = ref(false);

const lineCount = computed(() => code.value.split("\n").length);

const highlightedCode = computed(() => {
    try {
        const tree = selectedLanguage.value
            ? lowlight.highlight(selectedLanguage.value, code.value)
            : lowlight.highlightAuto(code.value);
        return toHtml(tree).trim();
    } catch (error) {
        return `<code>${code.value}</code>`;
    }
});

function copyCode() {
    navigator.clipboard.writeText(code.value).then(() => {
        copied.value = true;
        setTimeout(() => (copied.value = false), 1500);
    });
}
</script>

<style>
@import "highlight.js/styles/github.css";

.hljs {
    background: transparent !important;
}

@media (prefers-color-scheme: dark) {
    @import "highlight.js/styles/github-dark.css";
}
</style>
