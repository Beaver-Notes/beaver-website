<script setup>
// Mirrors the app's MermaidBlock: neutral bordered block, rendered diagram.
import { VueMermaidRender } from "vue-mermaid-render";

defineProps({ content: { type: String, required: true } });
</script>

<template>
    <div
        class="pointer-events-none min-h-20 w-full max-w-full overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-900"
    >
        <VueMermaidRender :content="content" />
    </div>
</template>
