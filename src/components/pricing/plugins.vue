<template>
  <!-- Sandboxed plugins: editor plugins can't touch the app, integrations connect outward -->
  <div
    class="w-full space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left dark:border-neutral-800 dark:bg-neutral-900"
  >
    <div
      v-for="item in items"
      :key="item.name"
      class="flex items-center gap-3 rounded-xl bg-white p-2.5 dark:bg-neutral-950"
    >
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
      >
        <component :is="item.icon" class="h-4 w-4" />
      </span>
      <div class="min-w-0 flex-1">
        <p class="truncate text-[13px] font-medium text-neutral-800 dark:text-neutral-100">
          {{ item.name }}
        </p>
        <p class="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400">
          <RiCheckLine class="h-3 w-3 shrink-0 text-green-500" />
          {{ item.permission }}
        </p>
        <p class="flex items-center gap-1 text-[11px] text-neutral-400 dark:text-neutral-500">
          <RiCloseLine class="h-3 w-3 shrink-0" />
          {{ item.denied }}
        </p>
      </div>
      <span
        class="relative h-5 w-9 shrink-0 rounded-full bg-green-500/80"
        role="switch"
        aria-checked="true"
      >
        <span
          class="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow"
        ></span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { RiFunctions, RiGithubFill, RiCheckLine, RiCloseLine } from "@remixicon/vue";

const items = [
  {
    name: "Mermaid Diagrams",
    permission: "Adds blocks in the editor",
    denied: "No access to the rest of the app",
    icon: RiFunctions,
  },
  {
    name: "GitHub Issues",
    permission: "Pulls issues into a database",
    denied: "Adds no editor UI",
    icon: RiGithubFill,
  },
];
</script>
