<template>
  <transition name="cookie-spring">
    <div
      v-if="visible"
      class="fixed bottom-6 right-6 max-w-xs p-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-xl shadow-lg text-neutral-800 dark:text-neutral-200 z-20"
    >
      <p class="text-lg font-bold">No need to worry about cookies</p>
      <p class="text-sm">
        Beaver uses Umami to anonymously track usage, so we can see how popular
        the app is without collecting any personal information.
      </p>
      <button
        @click="accept"
        class="w-full mt-2 inline-block rounded-xl bg-amber-400 p-2 text-sm font-semibold text-white hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500 active:scale-[0.97] transition-transform"
      >
        Got it
      </button>
    </div>
  </transition>
</template>

<script>
export default {
  data() {
    return {
      visible: false,
    };
  },
  mounted() {
    // Check if consent already given
    if (!localStorage.getItem("beaverCookieConsent")) {
      this.visible = true;
    }
  },
  methods: {
    accept() {
      localStorage.setItem("beaverCookieConsent", "true");
      this.visible = false;
    },
  },
};
</script>

<style>
.cookie-spring-enter-active {
  transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}
.cookie-spring-leave-active {
  transition: opacity 250ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 250ms cubic-bezier(0.22, 1, 0.36, 1);
}
.cookie-spring-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.95);
}
.cookie-spring-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}
</style>
