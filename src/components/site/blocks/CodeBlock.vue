<script setup>
// Mirrors the app's CodeBlockComponent: language chip, copy button, gutter
// line numbers, lowlight highlighting. Static content, real highlighting.
import { ref, computed } from "vue";
import { RiClipboardLine, RiCheckLine } from "@remixicon/vue";
import { createLowlight, common } from "lowlight";
import { toHtml } from "hast-util-to-html";

const props = defineProps({
    code: { type: String, required: true },
    lang: { type: String, default: "" },
});

const lowlight = createLowlight(common);
const copied = ref(false);
const lineCount = computed(() => props.code.split("\n").length);

const html = computed(() => {
    try {
        const tree = props.lang
            ? lowlight.highlight(props.lang, props.code)
            : lowlight.highlightAuto(props.code);
        return toHtml(tree).trim();
    } catch {
        return props.code.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    }
});

function copy() {
    navigator.clipboard
        .writeText(props.code)
        .then(() => {
            copied.value = true;
            setTimeout(() => (copied.value = false), 1500);
        })
        .catch(() => {});
}
</script>

<template>
    <div class="relative text-left">
        <div
            class="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-xl border border-neutral-200 bg-white px-2 py-1 dark:border-neutral-700 dark:bg-neutral-900"
        >
            <span class="text-xs text-neutral-500 dark:text-neutral-400">{{ lang || "auto" }}</span>
            <span class="mx-0.5 h-4 border-r border-neutral-200 dark:border-neutral-700" />
            <button
                type="button"
                class="flex items-center justify-center rounded-lg p-0.5 text-neutral-500 transition-colors hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10"
                aria-label="Copy code"
                @click="copy"
            >
                <RiCheckLine v-if="copied" class="h-4 w-4 text-green-500" />
                <RiClipboardLine v-else class="h-4 w-4" />
            </button>
        </div>
        <pre
            class="beaver-code m-0 grid overflow-auto rounded-xl bg-neutral-100 p-0 pr-4 text-sm leading-snug dark:bg-neutral-800"
            style="grid-template-columns: auto minmax(0, 1fr)"
        ><span class="sticky left-0 z-[1] mr-3 select-none border-r border-neutral-300/50 bg-neutral-100 px-3 text-right font-mono text-xs leading-snug text-neutral-400 dark:border-neutral-600/50 dark:bg-neutral-800 dark:text-neutral-500" aria-hidden="true"><span v-for="n in lineCount" :key="n" class="block">{{ n }}</span></span><code class="hljs min-w-0 py-2 pr-16 font-mono text-sm" v-html="html"></code></pre>
    </div>
</template>

<style>
@import "highlight.js/styles/github.css";
.hljs {
    background: transparent !important;
}
:root.dark .hljs {
    color: #e6edf3;
}
:root.dark .hljs-keyword,
:root.dark .hljs-selector-tag,
:root.dark .hljs-literal,
:root.dark .hljs-section,
:root.dark .hljs-link {
    color: #ff7b72;
}
:root.dark .hljs-string,
:root.dark .hljs-meta .hljs-string {
    color: #a5d6ff;
}
:root.dark .hljs-title,
:root.dark .hljs-title.function_ {
    color: #d2a8ff;
}
:root.dark .hljs-number,
:root.dark .hljs-built_in,
:root.dark .hljs-attr {
    color: #79c0ff;
}
:root.dark .hljs-comment,
:root.dark .hljs-quote {
    color: #8b949e;
}
</style>
