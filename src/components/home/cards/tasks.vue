<template>
  <div class="text-sm text-neutral-800 dark:text-[color:var(--selected-dark-text)]">
    <p class="!m-0 mb-2 font-medium text-neutral-900 dark:text-white">Launch checklist</p>
    <ul class="!m-0 !list-none !p-0 space-y-1.5">
      <li v-for="item in items" :key="item.text" class="flex items-start gap-2">
        <span
          class="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border-2"
          :class="item.done ? 'border-primary bg-primary' : 'border-neutral-300 dark:border-neutral-600'"
          aria-hidden="true"
        >
          <svg v-if="item.done" viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-white">
            <path d="M10.0007 15.1709L19.1931 5.97852L20.6073 7.39273L10.0007 17.9993L3.63672 11.6354L5.05093 10.2212L10.0007 15.1709Z" />
          </svg>
        </span>
        <span :class="item.done ? 'text-neutral-400 line-through dark:text-neutral-500' : ''">{{ item.text }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
const items = [
  { text: 'Draft release notes', done: true },
  { text: 'Link related research notes', done: true },
  { text: 'Attach meeting recording', done: false },
  { text: 'Share with the team', done: false },
];
</script>
