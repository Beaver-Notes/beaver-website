<template>
    <div class="relative h-full">
        <!-- Navigation bar container -->
        <div
            class="relative left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        >
            <!-- Tool Buttons -->
            <div
                class="bg-neutral-800 rounded-2xl shadow-lg px-2 py-1 flex items-center gap-2"
            >
                <button
                    v-for="tool in tools"
                    :key="tool.name"
                    @click="selectTool(tool.name)"
                    :class="[
                        'w-10 h-10 flex items-center justify-center rounded-md transition text-white hover:bg-neutral-700',
                        activeTool === tool.name
                            ? 'bg-neutral-700 text-amber-400'
                            : '',
                    ]"
                >
                    <component :is="tool.icon" class="w-6 h-6" />
                </button>

                <!-- Undo / Redo -->
                <button
                    @click="drawModeRef?.undo()"
                    class="w-10 h-10 text-white rounded-md transition hover:bg-neutral-700"
                >
                    <RiArrowGoBackLine class="w-6 h-6" />
                </button>
                <button
                    @click="drawModeRef?.redo()"
                    class="w-10 h-10 text-white rounded-md transition hover:bg-neutral-700"
                >
                    <RiArrowGoForwardLine class="w-6 h-6" />
                </button>
            </div>
        </div>

        <!-- Canvas -->
        <div class="relative mt-3">
            <div class="dotted-bg dark:hidden absolute inset-0"></div>
            <div class="dotted-bg-dark hidden dark:block absolute inset-0"></div>
            <DrawMode
                ref="drawModeRef"
                :node="node"
                :interactive="true"
                :resizable="false"
                class="relative"
            />
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import {
    RiFocus3Line,
    RiBallPenLine,
    RiMarkPenLine,
    RiEraserLine,
    RiArrowGoBackLine,
    RiArrowGoForwardLine,
} from "@remixicon/vue";
import DrawMode from "./DrawMode.vue";

const drawModeRef = ref(null);

const node = reactive({
    attrs: {
        linesV2: [],
        lines: [],
        height: 220,
        paperType: "plain",
    },
});

const tools = [
    { name: "select", icon: RiFocus3Line },
    { name: "pen", icon: RiBallPenLine },
    { name: "highlighter", icon: RiMarkPenLine },
    { name: "eraser", icon: RiEraserLine },
];

const activeTool = ref("pen");

function selectTool(name) {
    activeTool.value = name;
    drawModeRef.value?.setTool(name === "select" ? "lasso" : name);
}
</script>

<style scoped>
.dotted-bg {
    background-image: radial-gradient(#d1d5db 2px, transparent 2px);
    background-size: 20px 20px;
}

.dotted-bg-dark {
    background-image: radial-gradient(#6b7280 2px, transparent 2px);
    background-size: 20px 20px;
}

:deep(.drawing-container svg) {
    border: none !important;
    border-radius: 0 !important;
}
</style>
