<template>
  <!-- Notion-style database: properties + rows -->
  <div
    class="w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-left dark:border-neutral-700 dark:bg-neutral-950"
  >
    <div
      class="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-neutral-200 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:border-neutral-800 dark:text-neutral-500"
    >
      <span>Name</span>
      <span>Status</span>
      <span class="w-14 text-right">Due</span>
    </div>
    <div
      v-for="row in rows"
      :key="row.name"
      class="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-neutral-100 px-3 py-2 text-xs last:border-0 dark:border-neutral-800/60"
    >
      <span class="truncate font-medium text-neutral-800 dark:text-neutral-100">
        {{ row.name }}
      </span>
      <span
        class="rounded-full px-2 py-0.5 text-[11px] font-medium"
        :class="row.pill"
      >
        {{ row.status }}
      </span>
      <span class="w-14 text-right tabular-nums text-neutral-500 dark:text-neutral-400">
        {{ row.due }}
      </span>
    </div>
  </div>
</template>

<script setup>
const rows = [
  {
    name: "Migration routes",
    status: "In progress",
    due: "Mar 12",
    pill: "bg-amber-400/10 text-amber-600 dark:text-amber-400",
  },
  {
    name: "Lab inventory",
    status: "Done",
    due: "Mar 08",
    pill: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  {
    name: "Reading list",
    status: "Todo",
    due: "Mar 20",
    pill: "bg-neutral-200/70 text-neutral-600 dark:bg-neutral-700/70 dark:text-neutral-300",
  },
];
</script>
