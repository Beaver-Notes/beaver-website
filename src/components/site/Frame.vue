<script setup>
// Product UI sits in the app's Card (rounded-2xl, neutral-50 / neutral-900, border).
// The optional header uses the same tinted bar as the app's note-card action row.
import UiCard from "@/components/ui/Card.vue";

defineProps({
    title: { type: String, default: "" },
    flush: { type: Boolean, default: false }, // no body padding
});
</script>

<template>
    <UiCard padding="p-0" class="shadow-app">
        <div
            v-if="title || $slots.header"
            class="flex items-center justify-between gap-3 border-b bg-neutral-500/5 px-4 py-2.5 text-xs font-medium text-muted dark:bg-white/5"
        >
            <slot name="header">{{ title }}</slot>
        </div>
        <div :class="flush ? '' : 'p-5 sm:p-6'">
            <slot />
        </div>
    </UiCard>
</template>
