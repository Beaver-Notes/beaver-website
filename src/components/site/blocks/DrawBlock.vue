<script setup>
// The app's real draw mode (DrawMode.vue) with the editor's tool bar, on top of
// a faint pre-drawn sketch so the block doesn't look empty. Draw on it.
import { reactive, ref } from "vue";
import {
    RiFocus3Line,
    RiBallPenLine,
    RiMarkPenLine,
    RiEraserLine,
    RiArrowGoBackLine,
    RiArrowGoForwardLine,
} from "@remixicon/vue";
import DrawMode from "@/components/home/cards/paper/DrawMode.vue";

const props = defineProps({
    sketch: { type: String, default: "graph" }, // graph | system | cell
    height: { type: Number, default: 200 },
});

const drawRef = ref(null);
const node = reactive({ attrs: { linesV2: [], lines: [], height: props.height, paperType: "plain" } });
const tools = [
    { name: "select", label: "Select", icon: RiFocus3Line },
    { name: "pen", label: "Pen", icon: RiBallPenLine },
    { name: "highlighter", label: "Highlighter", icon: RiMarkPenLine },
    { name: "eraser", label: "Eraser", icon: RiEraserLine },
];
const active = ref("pen");
function pick(name) {
    active.value = name;
    drawRef.value?.setTool(name === "select" ? "lasso" : name);
}
</script>

<template>
    <div class="text-left">
        <div class="mb-2 flex justify-center">
            <div class="flex items-center gap-1 rounded-2xl bg-neutral-800 px-1.5 py-1 shadow-lg" role="toolbar" aria-label="Drawing tools">
                <button
                    v-for="tool in tools"
                    :key="tool.name"
                    type="button"
                    :aria-label="tool.label"
                    :aria-pressed="active === tool.name"
                    class="flex h-9 w-9 items-center justify-center rounded-xl text-white transition hover:bg-neutral-700"
                    :class="active === tool.name ? 'bg-neutral-700 !text-primary' : ''"
                    @click="pick(tool.name)"
                >
                    <component :is="tool.icon" class="h-5 w-5" />
                </button>
                <button type="button" aria-label="Undo" class="flex h-9 w-9 items-center justify-center rounded-xl text-white transition hover:bg-neutral-700" @click="drawRef?.undo()">
                    <RiArrowGoBackLine class="h-5 w-5" />
                </button>
                <button type="button" aria-label="Redo" class="flex h-9 w-9 items-center justify-center rounded-xl text-white transition hover:bg-neutral-700" @click="drawRef?.redo()">
                    <RiArrowGoForwardLine class="h-5 w-5" />
                </button>
            </div>
        </div>

        <div class="draw-surface relative overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800" :style="{ height: height + 'px' }">
            <div class="dotted absolute inset-0" aria-hidden="true" />

            <!-- Pre-drawn sketch, behind the live canvas -->
            <svg
                class="pointer-events-none absolute inset-0 h-full w-full text-neutral-400 dark:text-neutral-500"
                viewBox="0 0 400 200"
                preserveAspectRatio="xMidYMid meet"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <template v-if="sketch === 'graph'">
                    <path d="M50 160 V30 M50 160 H350" />
                    <path d="M44 38 l6 -8 l6 8 M342 154 l8 6 l-8 6" />
                    <path d="M62 150 C 110 150, 140 40, 200 60 S 290 150, 340 70" class="text-primary" stroke="rgb(251 191 36)" stroke-width="3" />
                    <path d="M200 60 L 200 160" stroke-dasharray="4 6" />
                    <circle cx="200" cy="60" r="5" fill="rgb(251 191 36)" stroke="none" />
                    <path d="M228 82 l30 -22 m-4 0 h4 v4" />
                </template>
                <template v-else-if="sketch === 'system'">
                    <rect x="30" y="70" width="90" height="56" rx="10" />
                    <rect x="155" y="70" width="90" height="56" rx="10" />
                    <rect x="280" y="30" width="90" height="48" rx="10" />
                    <rect x="280" y="118" width="90" height="48" rx="10" />
                    <path d="M120 98 H155 M245 90 L280 60 M245 106 L280 136" />
                    <path d="M148 92 l7 6 l-7 6 M272 56 l8 4 l-4 8 M272 130 l8 6 l-8 4" />
                </template>
                <template v-else>
                    <ellipse cx="200" cy="100" rx="130" ry="76" />
                    <circle cx="200" cy="100" r="26" />
                    <circle cx="200" cy="100" r="9" fill="rgb(251 191 36)" stroke="none" />
                    <path d="M120 60 q10 -8 20 0 M262 130 q10 8 20 0 M150 140 h16 M240 62 h16" />
                    <path d="M330 40 l-28 24 m0 0 h8 m-8 0 v-8" />
                </template>
            </svg>

            <DrawMode ref="drawRef" :node="node" :interactive="true" :resizable="false" class="relative" />
        </div>
    </div>
</template>

<style scoped>
.dotted {
    background-image: radial-gradient(#d4d4d4 1.5px, transparent 1.5px);
    background-size: 20px 20px;
}
:global(:root.dark) .dotted {
    background-image: radial-gradient(#525252 1.5px, transparent 1.5px);
}
:deep(.drawing-container svg) {
    border: none !important;
    border-radius: 0 !important;
}
</style>
