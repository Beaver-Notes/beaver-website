<script setup>
import { ref, onMounted } from "vue";

const visible = ref(false);

onMounted(() => {
    try {
        if (!localStorage.getItem("beaverCookieConsent")) visible.value = true;
    } catch {
        visible.value = true;
    }
});

function accept() {
    try {
        localStorage.setItem("beaverCookieConsent", "true");
    } catch {
        /* storage blocked: just hide it for this visit */
    }
    visible.value = false;
}
</script>

<template>
    <transition name="cookie-spring">
        <div
            v-if="visible"
            role="region"
            aria-label="Analytics notice"
            class="fixed inset-x-3 bottom-3 z-20 mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-neutral-200 bg-white/90 p-3 pl-4 shadow-xl backdrop-blur-[18px] dark:border-neutral-800 dark:bg-neutral-900/90"
        >
            <p class="min-w-0 flex-1 text-sm text-neutral-600 dark:text-neutral-300">
                We use Umami to count visits anonymously. No personal data is collected.
            </p>
            <button
                type="button"
                class="h-10 shrink-0 rounded-xl bg-primary px-4 text-sm font-medium text-neutral-900 transition-[transform,background-color] hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.97] dark:focus-visible:ring-offset-neutral-900"
                @click="accept"
            >
                Got it
            </button>
        </div>
    </transition>
</template>

<style>
.cookie-spring-enter-active {
    transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}
.cookie-spring-leave-active {
    transition: opacity 250ms cubic-bezier(0.22, 1, 0.36, 1), transform 250ms cubic-bezier(0.22, 1, 0.36, 1);
}
.cookie-spring-enter-from,
.cookie-spring-leave-to {
    opacity: 0;
    transform: translateY(12px) scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
    .cookie-spring-enter-active,
    .cookie-spring-leave-active {
        transition: none;
    }
}
</style>
