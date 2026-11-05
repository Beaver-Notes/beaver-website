<template>
  <!-- Mirrors WorkspaceSwitcher expanded pill + workspace list -->
  <div
    class="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-2 text-left dark:border-neutral-800 dark:bg-neutral-900"
  >
    <div
      class="flex h-10 w-full items-center gap-2 rounded-xl px-1.5"
    >
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
      >
        <RiFolderLine class="h-4 w-4" />
      </span>
      <span
        class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-700 dark:text-neutral-300"
      >
        {{ active.name }}
      </span>
      <span
        class="shrink-0 rounded-full bg-neutral-200 px-1.5 py-1 text-[11px] font-medium leading-none text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400"
      >
        {{ active.role }}
      </span>
    </div>
    <div class="mt-1 space-y-0.5 border-t border-neutral-200 pt-1.5 dark:border-neutral-800">
      <button
        v-for="ws in workspaces"
        :key="ws.name"
        type="button"
        class="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left text-sm transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
        @click="active = ws"
      >
        <span
          class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold uppercase"
          :class="
            ws.name === active.name
              ? 'bg-primary/10 text-primary'
              : 'bg-neutral-200/70 text-neutral-500 dark:bg-neutral-700/70 dark:text-neutral-400'
          "
        >
          {{ ws.name[0] }}
        </span>
        <span class="min-w-0 flex-1 truncate text-neutral-700 dark:text-neutral-300">
          {{ ws.name }}
        </span>
        <RiCheckLine
          v-if="ws.name === active.name"
          class="h-4 w-4 shrink-0 text-primary"
        />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { RiFolderLine, RiCheckLine } from "@remixicon/vue";

const workspaces = [
  { name: "Field Research", role: "owner" },
  { name: "Lab Notes", role: "editor" },
  { name: "Personal", role: "owner" },
];

const active = ref(workspaces[0]);
</script>
