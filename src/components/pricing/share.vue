<script setup>
// Mirrors the app's ShareModal: people with access, invite row, and the
// "Anyone with the link" block. Static demo data; nothing is sent anywhere.
import { ref } from "vue";
import { RiLinkM, RiCloseLine, RiRestartLine, RiSendPlaneLine } from "@remixicon/vue";
import UiButton from "@/components/ui/Button.vue";

const copied = ref(false);
let timer = null;
async function copy() {
    try {
        await navigator.clipboard.writeText("https://beaver.example/share/q4-plan");
    } catch {
        /* clipboard blocked: still confirm in the demo */
    }
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1800);
}

const roles = ["Editor", "Viewer"];
const people = ref([
    { name: "Ana Rossi", color: "#10b981", role: "Editor" },
    { name: "Sam Lee", color: "#0ea5e9", role: "Viewer" },
]);
function cycle(p) {
    p.role = roles[(roles.indexOf(p.role) + 1) % roles.length];
}
function remove(p) {
    people.value = people.value.filter((x) => x !== p);
}
function initials(n) {
    return n
        .split(" ")
        .map((s) => s[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}
</script>

<template>
    <div class="w-full space-y-3 text-left" role="group" aria-label="Sharing example">
        <!-- Invite row -->
        <div class="flex items-center gap-2">
            <div class="bg-input flex h-11 min-w-0 flex-1 items-center rounded-xl px-3 text-sm text-neutral-500">
                name@example.com
            </div>
            <UiButton color="bg-primary text-neutral-900 hover:bg-primary/90" class="!h-11 !w-11 shrink-0 !p-0" aria-label="Send invite" title="Send invite">
                <RiSendPlaneLine class="h-5 w-5" aria-hidden="true" />
            </UiButton>
        </div>

        <!-- People with access -->
        <section class="space-y-1.5">
            <h4 class="px-1 text-sm font-semibold text-neutral-700 dark:text-neutral-200">People with access</h4>
            <ul class="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950">
                <li class="flex min-h-[52px] items-center justify-between gap-2 px-3 py-1">
                    <div class="flex min-w-0 flex-1 items-center gap-2">
                        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-medium text-white" aria-hidden="true">Y</span>
                        <p class="min-w-0 truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            You
                            <span class="text-xs font-medium text-amber-600 dark:text-amber-400">(you)</span>
                        </p>
                    </div>
                    <span class="shrink-0 rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">Owner</span>
                </li>
                <li v-for="p in people" :key="p.name" class="flex min-h-[52px] items-center gap-2 px-3 py-1">
                    <span
                        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
                        :style="{ backgroundColor: p.color }"
                        aria-hidden="true"
                    >
                        {{ initials(p.name) }}
                    </span>
                    <p class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">{{ p.name }}</p>
                    <button
                        type="button"
                        class="shrink-0 rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                        :title="`Change ${p.name}'s role`"
                        @click="cycle(p)"
                    >
                        {{ p.role }}
                    </button>
                    <button
                        type="button"
                        class="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:text-red-500"
                        :aria-label="`Remove ${p.name}`"
                        @click="remove(p)"
                    >
                        <RiCloseLine class="h-[18px] w-[18px]" />
                    </button>
                </li>
            </ul>
        </section>

        <!-- Anyone with the link -->
        <div class="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950">
            <div class="flex items-center gap-3 px-3 py-2">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <RiLinkM class="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div class="min-w-0 flex-1">
                    <h4 class="text-sm font-semibold text-neutral-700 dark:text-neutral-200">Anyone with the link</h4>
                    <p class="truncate text-xs text-neutral-500 dark:text-neutral-400">beaver.example/share/q4-plan</p>
                </div>
                <UiButton class="!h-11 min-w-[5.5rem] shrink-0" @click="copy">
                    {{ copied ? "Copied" : "Copy link" }}
                </UiButton>
            </div>
            <div class="flex items-center gap-2 px-3 py-2">
                <div class="bg-input flex h-11 min-w-0 flex-1 items-center rounded-xl px-3 text-sm">Can view</div>
                <div class="bg-input flex h-11 min-w-0 flex-1 items-center rounded-xl px-3 text-sm">7 days</div>
                <UiButton class="!h-11 !w-11 shrink-0 !p-0" aria-label="Reset link" title="Reset link. The old link stops working.">
                    <RiRestartLine class="h-5 w-5" aria-hidden="true" />
                </UiButton>
            </div>
        </div>
    </div>
</template>
