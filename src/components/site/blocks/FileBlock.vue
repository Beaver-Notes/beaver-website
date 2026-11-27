<script setup>
// Mirrors the app's FileEmbedComponent: icon box, name, kind and size, actions.
import { RiDownloadLine, RiEyeLine, RiFileLine } from "@remixicon/vue";

defineProps({
    name: { type: String, required: true },
    kind: { type: String, default: "PDF document" },
    size: { type: String, default: "" },
});
</script>

<template>
    <div
        class="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left dark:border-neutral-800 dark:bg-neutral-900"
    >
        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800">
            <RiFileLine class="h-6 w-6 text-neutral-500 dark:text-neutral-400" aria-hidden="true" />
        </div>
        <div class="min-w-0 flex-1">
            <div class="truncate text-sm font-medium text-ink">{{ name }}</div>
            <div class="flex gap-2 text-xs">
                <span class="truncate text-neutral-500 dark:text-neutral-400">{{ kind }}</span>
                <span v-if="size" class="text-neutral-400 dark:text-neutral-500">{{ size }}</span>
            </div>
        </div>
        <span class="bg-input hidden rounded-xl px-3 py-1 sm:block" aria-hidden="true"><RiDownloadLine class="h-5 w-5" /></span>
        <span class="bg-input hidden rounded-xl px-3 py-1 sm:block" aria-hidden="true"><RiEyeLine class="h-5 w-5" /></span>
    </div>
</template>
