<script setup>
// Mirrors the app's MathBlock: bordered neutral block with KaTeX output.
import { ref, onMounted, watch } from "vue";
import katex from "katex";
import "katex/dist/katex.min.css";

const props = defineProps({ latex: { type: String, required: true } });
const out = ref(null);

function render() {
    if (!out.value) return;
    katex.render(props.latex, out.value, {
        displayMode: true,
        throwOnError: false,
        fleqn: true,
        output: "htmlAndMathml",
    });
}
onMounted(render);
watch(() => props.latex, render);
</script>

<template>
    <div
        class="min-h-20 max-w-full overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-900"
    >
        <p ref="out" class="m-0 select-none pl-2 text-ink" :aria-label="latex" />
    </div>
</template>
