<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import UiButton from "@/components/ui/Button.vue";

const props = defineProps({
    to: { type: String, default: "" },
    href: { type: String, default: "" },
    variant: { type: String, default: "primary" }, // primary | secondary | ghost
    size: { type: String, default: "md" }, // md | lg
});

const isExternal = computed(() => /^https?:\/\//.test(props.href));
const tag = computed(() => (props.to ? RouterLink : "a"));
const linkAttrs = computed(() => {
    if (props.to) return { to: props.to, role: "link" };
    return {
        href: props.href,
        role: "link",
        ...(isExternal.value
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {}),
    };
});

// Passed to Button's `color` prop, which replaces its variant classes.
// Primary keeps the app's amber but uses dark text: white on amber-400 is 1.7:1.
const colors = {
    primary: "bg-primary text-neutral-900 hover:bg-primary/90",
    secondary: "bg-input text-ink",
    ghost: "hoverable hover:text-ink"
};
const sizes = {
    md: "text-[15px]",
    lg: "!h-12 !px-6 text-base",
};
</script>

<template>
    <UiButton
        :tag="tag"
        :color="colors[variant]"
        :class="[sizes[size], 'font-medium whitespace-nowrap']"
        v-bind="linkAttrs"
    >
        <span class="inline-flex items-center justify-center gap-2">
            <slot />
        </span>
    </UiButton>
</template>
