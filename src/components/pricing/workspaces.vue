<template>
  <!-- Mirrors WorkspaceSwitcher: trigger pill + popover with accounts and workspaces -->
  <div class="w-full text-left">
    <div
      class="flex h-10 w-full items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 dark:border-neutral-750 dark:bg-neutral-900"
    >
      <span
        class="flex h-6 w-6 items-center justify-center rounded-md text-sm leading-none"
        :style="{ backgroundColor: `${active.color}20`, color: active.color }"
      >
        {{ active.emoji }}
      </span>
      <span class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {{ active.name }}
      </span>
      <RiExpandUpDownLine class="h-3.5 w-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
    </div>

    <div
      class="mt-2 min-w-[240px] rounded-2xl border border-neutral-200 bg-white p-1.5 py-2 shadow-app-md dark:border-neutral-750 dark:bg-neutral-900"
    >
      <div class="select-none px-2.5 pb-1.5 text-xs font-bold text-neutral-500 dark:text-neutral-400">
        Accounts
      </div>
      <div class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm">
        <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs uppercase leading-none text-primary">A</span>
        <span class="min-w-0 flex-1 truncate font-medium text-primary">Aya Sato</span>
        <span class="shrink-0 rounded-full bg-neutral-200 px-1.5 py-1 text-xs font-medium leading-none text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400">Team</span>
        <RiCheckLine class="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
      </div>
      <div class="pl-3">
        <button
          v-for="ws in workspaces"
          :key="ws.name"
          type="button"
          class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors"
          :class="ws.name === active.name ? 'bg-primary/10' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'"
          @click="active = ws"
        >
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-sm leading-none"
            :style="{ backgroundColor: `${ws.color}20`, color: ws.color }"
          >{{ ws.emoji }}</span>
          <span
            class="min-w-0 flex-1 truncate"
            :class="ws.name === active.name ? 'font-medium text-primary' : 'text-neutral-700 dark:text-neutral-300'"
          >{{ ws.name }}</span>
          <span
            v-if="ws.local"
            class="shrink-0 rounded-full bg-neutral-200 px-1.5 py-1 text-xs font-medium leading-none text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400"
          >Local</span>
          <RiCheckLine v-if="ws.name === active.name" class="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        </button>
      </div>
      <div class="my-1 border-t border-neutral-200 px-2 dark:border-neutral-700" />
      <div class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-neutral-500 dark:text-neutral-400">
        <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-neutral-100 dark:bg-neutral-800">
          <RiAddLine class="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        New workspace
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { RiExpandUpDownLine, RiCheckLine, RiAddLine } from "@remixicon/vue";

const workspaces = [
  { name: "Field Research", emoji: "🔬", color: "#10b981" },
  { name: "Lab Notes", emoji: "🧪", color: "#7c3aed" },
  { name: "Personal", emoji: "📓", color: "#64748b", local: true },
];

const active = ref(workspaces[0]);
</script>
