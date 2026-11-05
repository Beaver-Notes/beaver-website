<template>
  <!-- Mirrors ShareModal: anyone-with-link + collaborators + guest -->
  <div
    class="w-full space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left dark:border-neutral-800 dark:bg-neutral-900"
  >
    <p
      class="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500"
    >
      Live · copy the link, tap a role to change it
    </p>
    <div class="flex items-center gap-3">
      <div
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
      >
        <RiLink class="h-4 w-4" />
      </div>
      <div class="min-w-0 flex-1">
        <p class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Anyone with the link
        </p>
        <p class="truncate text-xs text-neutral-500 dark:text-neutral-400">
          beaver.notes/s/migration-notes
        </p>
      </div>
      <button
        type="button"
        class="flex shrink-0 items-center gap-1 rounded-xl bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-white transition active:scale-95 dark:bg-white dark:text-neutral-900"
        @click="copy"
      >
        <RiCheckLine v-if="copied" class="h-3.5 w-3.5" />
        {{ copied ? "Copied" : "Copy link" }}
      </button>
    </div>
    <div class="space-y-1 border-t border-neutral-200 pt-2 dark:border-neutral-800">
      <div
        v-for="person in people"
        :key="person.email"
        class="flex items-center gap-2.5 rounded-xl px-1 py-1"
      >
        <span
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
          :style="{ backgroundColor: person.color }"
        >
          {{ person.initials }}
        </span>
        <span class="min-w-0 flex-1 truncate text-[13px] font-medium text-neutral-800 dark:text-neutral-100">
          {{ person.name }}
        </span>
        <button
          type="button"
          :title="`Change ${person.name}'s role`"
          class="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium transition active:scale-95"
          :class="pillClass(person.role)"
          @click="cycle(person)"
        >
          {{ person.role }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { RiLink, RiCheckLine } from "@remixicon/vue";

const copied = ref(false);
let copyTimer = null;

async function copy() {
  try {
    await navigator.clipboard.writeText(
      "https://beaver.notes/s/migration-notes",
    );
  } catch {
    // Clipboard unavailable (permissions, insecure context) — still confirm.
  }
  copied.value = true;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => (copied.value = false), 2000);
}

const roles = ["Editor", "Viewer", "Guest"];

const people = ref([
  { name: "Priya Nair", email: "priya", initials: "PN", color: "#7c3aed", role: "Editor" },
  { name: "Tom Becker", email: "tom", initials: "TB", color: "#0ea5e9", role: "Viewer" },
  { name: "sofia@partner.org", email: "sofia", initials: "S", color: "#78716c", role: "Guest" },
]);

function cycle(person) {
  const i = roles.indexOf(person.role);
  person.role = roles[(i + 1) % roles.length];
}

function pillClass(role) {
  if (role === "Editor")
    return "bg-green-500/10 text-green-600 hover:bg-green-500/20 dark:text-green-400";
  if (role === "Viewer")
    return "bg-amber-400/10 text-amber-600 hover:bg-amber-400/20 dark:text-amber-400";
  return "bg-neutral-200/70 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-700/70 dark:text-neutral-300";
}
</script>
