<script setup>
// A small version of the app navbar's pill: rounded-full, bordered, with an
// amber highlight that slides to the active option.
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
    modelValue: { type: [String, Number], required: true },
    options: { type: Array, required: true }, // [{ value, label, icon? }]
    ariaLabel: { type: String, default: "" },
});
const emit = defineEmits(["update:modelValue"]);

const buttons = ref({});
const highlight = ref({ opacity: 0 });

function measure() {
    const el = buttons.value[props.modelValue];
    if (!el) return;
    highlight.value = {
        width: `${el.offsetWidth}px`,
        transform: `translateX(${el.offsetLeft}px)`,
        opacity: 1,
    };
}

onMounted(() => {
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts?.ready) document.fonts.ready.then(measure);
});
onBeforeUnmount(() => window.removeEventListener("resize", measure));
watch(
    () => [props.modelValue, props.options],
    () => nextTick(measure),
);
</script>

<template>
    <div
        class="relative inline-flex items-center rounded-2xl border bg-white p-1 shadow-app dark:bg-neutral-900"
        role="tablist"
        :aria-label="ariaLabel"
    >
        <span
            class="pointer-events-none absolute inset-y-1 left-0 rounded-xl bg-primary/15 ring-1 ring-white/60 transition-[transform,width,opacity] duration-300 ease-[var(--ease-snappy)] dark:bg-primary/20 dark:ring-white/10"
            :style="highlight"
            aria-hidden="true"
        />
        <button
            v-for="opt in options"
            :key="opt.value"
            :ref="(el) => (buttons[opt.value] = el)"
            type="button"
            role="tab"
            :aria-selected="modelValue === opt.value"
            class="relative z-10 inline-flex h-9 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors duration-[var(--motion-base)] active:scale-[0.97]"
            :class="
                modelValue === opt.value
                    ? 'text-brand-ink'
                    : 'text-muted hover:text-ink'
            "
            @click="emit('update:modelValue', opt.value)"
        >
            <component
                :is="opt.icon"
                v-if="opt.icon"
                class="h-4 w-4"
                aria-hidden="true"
            />
            {{ opt.label }}
        </button>
    </div>
</template>
