<template>
  <!-- Mirrors UnlockCard: vault lock, key input, unlock -->
  <div
    class="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center dark:border-neutral-750 dark:bg-neutral-900"
  >
    <RiLockLine class="mx-auto h-6 w-6 text-neutral-400 dark:text-neutral-500" />
    <p class="mt-2 text-sm font-bold text-neutral-800 dark:text-neutral-100">
      Zero-knowledge vault
    </p>
    <p class="mt-0.5 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
      AES-256-GCM + XChaCha20 · ML-KEM post-quantum
    </p>
    <div
      class="mx-auto mt-3 flex max-w-[220px] items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 dark:border-neutral-700 dark:bg-neutral-950"
    >
      <span
        v-for="n in 8"
        :key="n"
        class="h-2 w-2 rounded-full bg-neutral-800 dark:bg-neutral-200"
      ></span>
    </div>
    <button
      type="button"
      class="mt-3 w-full rounded-xl bg-primary py-2 text-sm font-medium text-neutral-900 motion-press transition hover:bg-primary/90"
    >
      Unlock
    </button>
    <p class="mt-2 text-[11px] text-neutral-400 dark:text-neutral-500">
      Your key never leaves this device.
    </p>
  </div>
</template>

<script setup>
import { RiLockLine } from "@remixicon/vue";
</script>
