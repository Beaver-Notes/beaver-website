<script setup>
// Status chip. Same shape as the app's #label chips on note cards:
// rounded-lg, tinted background, small text.
import { computed } from "vue";
import { statusLabel } from "@/content/site.js";

// status: "available" | "beta" | "soon"
const props = defineProps({
    status: { type: String, default: "soon" },
    label: { type: String, default: "" },
});

const tone = computed(
    () =>
        ({
            available:
                "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
            beta: "bg-primary/10 text-brand-ink",
            soon: "bg-neutral-500/10 text-muted",
        })[props.status] || "bg-neutral-500/10 text-muted",
);
</script>

<template>
    <span
        class="inline-flex w-fit items-center rounded-lg px-1.5 py-0.5 text-xs font-medium sm:text-sm"
        :class="tone"
    >
        {{ label || statusLabel[status] }}
    </span>
</template>
