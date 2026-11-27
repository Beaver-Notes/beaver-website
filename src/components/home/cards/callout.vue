<template>
  <div class="space-y-3 text-sm text-neutral-800 dark:text-[color:var(--selected-dark-text)]">
    <div class="blueCallout rounded-r-lg border-l-4 border-blue-400 bg-blue-500/10 px-3 py-2">
      <p class="!m-0 font-medium text-blue-700 dark:text-blue-300">Note</p>
      <p class="!m-0 mt-0.5 text-neutral-700 dark:text-neutral-300">Link related notes with <code class="rounded bg-black/5 px-1 py-0.5 text-xs dark:bg-white/10">@@</code> and organize them with labels.</p>
    </div>
    <div class="yellowCallout rounded-r-lg border-l-4 border-yellow-400 bg-yellow-500/10 px-3 py-2">
      <p class="!m-0 font-medium text-yellow-700 dark:text-yellow-300">Tip</p>
      <p class="!m-0 mt-0.5 text-neutral-700 dark:text-neutral-300">Type <code class="rounded bg-black/5 px-1 py-0.5 text-xs dark:bg-white/10">::yellow</code> to insert a callout.</p>
    </div>
    <div class="redCallout rounded-r-lg border-l-4 border-red-400 bg-red-500/10 px-3 py-2">
      <p class="!m-0 font-medium text-red-700 dark:text-red-300">Warning</p>
      <p class="!m-0 mt-0.5 text-neutral-700 dark:text-neutral-300">Deleting a notebook moves its notes out of the notebook.</p>
    </div>
  </div>
</template>
