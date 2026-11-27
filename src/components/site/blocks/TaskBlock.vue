<script setup>
// Mirrors the editor's task list: 18px checkbox, amber when checked.
import { ref } from "vue";
import { RiCheckLine } from "@remixicon/vue";

const props = defineProps({
    items: { type: Array, required: true }, // [{ text, done }] or strings
});
const state = ref(
    props.items.map((i) => (typeof i === "string" ? { text: i, done: false } : { ...i })),
);
</script>

<template>
    <ul class="m-0 list-none space-y-1.5 p-0 text-left">
        <li v-for="(t, i) in state" :key="i">
            <label class="flex cursor-pointer items-start gap-2 text-[15px] text-ink">
                <input v-model="t.done" type="checkbox" class="peer sr-only" />
                <span
                    class="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border-2 border-neutral-300 transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-secondary dark:border-neutral-600"
                    aria-hidden="true"
                >
                    <RiCheckLine v-if="t.done" class="h-3.5 w-3.5 text-white" />
                </span>
                <span :class="t.done ? 'text-muted line-through decoration-neutral-400' : ''">{{ t.text }}</span>
            </label>
        </li>
    </ul>
</template>
