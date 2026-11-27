<script setup>
defineProps({
    title: { type: String, required: true },
    lead: { type: String, default: "" },
    as: { type: String, default: "h2" },
});
</script>

<template>
    <div class="max-w-2xl">
        <component :is="as" class="h2">{{ title }}</component>
        <p v-if="lead" class="lead mt-4">{{ lead }}</p>
        <div v-if="$slots.default" class="mt-6 flex flex-wrap items-center gap-3">
            <slot />
        </div>
    </div>
</template>
