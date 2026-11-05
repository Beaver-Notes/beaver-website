<template>
    <div class="mx-auto max-w-6xl px-6 lg:px-8 pt-24 sm:pt-32 pb-24">
        <!-- Hero -->
        <div class="max-w-2xl mx-auto text-center hero-entrance">
            <p class="text-sm font-semibold text-amber-500 mb-2">Roadmap</p>
            <h1
                class="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
                style="letter-spacing: -0.02em"
            >
                Where Beaver is headed
            </h1>
            <p
                class="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-200"
            >
                Five stops, one trail — from September into 2027. Here is what
                we are building, in the order it lands.
            </p>
            <div class="mt-8 flex flex-col items-center gap-3">
                <BeaverCharacter class="w-24" />
                <span
                    class="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/30"
                >
                    <span
                        class="w-1.5 h-1.5 rounded-full bg-amber-400"
                    ></span>
                    Currently boarding: Beaver Sync · September
                </span>
            </div>
        </div>

        <!-- Trail -->
        <ol class="relative mt-20 max-w-5xl mx-auto">
            <div
                aria-hidden="true"
                class="absolute left-5 md:left-1/2 top-2 bottom-2 -translate-x-1/2 border-l-2 border-dashed border-amber-400/40"
            ></div>
            <template v-for="(stop, i) in stops" :key="stop.title">
                <li
                    v-if="stop.season"
                    class="relative flex justify-start md:justify-center pl-14 md:pl-0 py-3"
                >
                    <span
                        class="relative z-10 inline-flex text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    >
                        {{ stop.season }}
                    </span>
                </li>
                <li
                    class="relative pl-14 md:pl-0 md:w-1/2 md:py-3"
                    :class="
                        i % 2 === 0
                            ? 'md:pr-14'
                            : 'md:ml-auto md:pl-14'
                    "
                >
                    <span
                        aria-hidden="true"
                        class="absolute top-9 left-5 -translate-x-1/2 z-10 flex h-4 w-4 rounded-full bg-amber-400 ring-4 ring-amber-400/20"
                        :class="
                            i % 2 === 0
                                ? 'md:left-auto md:right-0 md:translate-x-1/2'
                                : 'md:left-0 md:translate-x-[-50%]'
                        "
                    ></span>
                    <div
                        class="shadow border dark:border-neutral-600 p-6 rounded-xl bg-white dark:bg-neutral-900 transition-shadow duration-300 hover:shadow-amber-400 hover:shadow-lg"
                    >
                        <div class="flex items-center justify-between mb-4">
                            <div
                                class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                            >
                                <component
                                    :is="stop.icon"
                                    class="w-5 h-5 text-amber-500"
                                />
                            </div>
                            <span
                                class="inline-flex text-xs font-medium px-2 py-0.5 rounded-full"
                                :class="stop.statusColor"
                            >
                                {{ stop.status }}
                            </span>
                        </div>
                        <p
                            class="text-2xl font-bold text-left text-neutral-800 dark:text-white"
                            style="letter-spacing: -0.01em"
                        >
                            {{ stop.title }}
                        </p>
                        <p
                            class="mt-2 text-neutral-700 dark:text-neutral-100 text-left"
                        >
                            {{ stop.description }}
                        </p>
                        <ul
                            class="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-300 text-left"
                        >
                            <li
                                v-for="h in stop.highlights"
                                :key="h"
                                class="flex gap-2"
                            >
                                <span class="text-amber-400">—</span>
                                <span>{{ h }}</span>
                            </li>
                        </ul>
                        <span
                            class="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full"
                            :class="stop.progressColor"
                        >
                            {{ stop.progress }}
                        </span>
                    </div>
                </li>
            </template>
            <li class="relative flex justify-start md:justify-center pl-14 md:pl-0 pt-6">
                <div class="relative z-10 flex flex-col items-center gap-2">
                    <BeaverCharacter class="w-16" state="greeting" :auto="false" />
                    <span class="text-sm text-neutral-500 dark:text-neutral-400">
                        See you down the trail.
                    </span>
                </div>
            </li>
        </ol>

        <!-- CTA -->
        <div class="relative py-24 sm:py-32">
            <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                <h2
                    class="text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl tracking-tight"
                    style="letter-spacing: -0.02em"
                >
                    Both. Not either.
                </h2>
                <p
                    class="mt-4 text-lg text-neutral-600 dark:text-neutral-200 sm:text-xl"
                >
                    Most apps force a trade. Give us your data and we'll sync
                    your notes. Beaver skips the trade. Start free, sync when
                    you're ready.
                </p>
                <div
                    class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="#/Download"
                        class="rounded-xl bg-amber-400 px-5 py-2.5 text-md font-semibold text-white shadow-sm transition-all duration-150 hover:bg-amber-400/90 hover:shadow-md active:scale-[0.97]"
                    >
                        Download now
                    </a>
                    <a
                        href="https://github.com/Beaver-Notes/Beaver-Notes"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-sm font-semibold text-amber-500 hover:text-amber-400 transition"
                    >
                        Follow along on GitHub &rarr;
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { markRaw } from "vue";
import {
    RiCloudyLine,
    RiBubbleChartLine,
    RiSparkling2Line,
    RiDatabase2Line,
    RiPlugLine,
} from "@remixicon/vue";
import BeaverCharacter from "@/components/ui/BeaverCharacter.vue";

export default {
    components: {
        BeaverCharacter,
    },
    data() {
        return {
            stops: [
                {
                    season: "Fall 2026",
                    title: "Beaver Sync",
                    description:
                        "Real-time collaboration, workspaces, history and encrypted cloud storage.",
                    status: "Launches September",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    progress: "In beta",
                    progressColor:
                        "bg-green-500/10 text-green-600 dark:text-green-400",
                    icon: markRaw(RiCloudyLine),
                    highlights: [
                        "Real-time multiplayer editing on every plan",
                        "Workspaces, version history and encrypted cloud storage",
                        "Zero-knowledge — even we can't read your notes",
                    ],
                },
                {
                    title: "Databases",
                    description:
                        "Notion-style databases with natural-language formulas. You can still write your own.",
                    status: "Coming October",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    progress: "Building",
                    progressColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    icon: markRaw(RiDatabase2Line),
                    highlights: [
                        "Flexible databases for anything you track",
                        "Describe a formula in plain language, edit it after",
                        "Or skip straight to writing your own",
                    ],
                },
                {
                    title: "Graph view",
                    description:
                        "Watch your notes take shape. See how every idea connects, without digging through folders to find out.",
                    status: "Later this year",
                    statusColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    progress: "Planned",
                    progressColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    icon: markRaw(RiBubbleChartLine),
                    highlights: [
                        "See how every idea connects at a glance",
                        "Find related notes without digging through folders",
                    ],
                },
                {
                    season: "Winter",
                    title: "Plugins",
                    description:
                        "Sandboxed editor plugins and workspace integrations, permissioned like apps on your phone.",
                    status: "Coming January",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    progress: "Planned",
                    progressColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    icon: markRaw(RiPlugLine),
                    highlights: [
                        "Sandboxed and permissioned like apps on your phone",
                        "Editor plugins add blocks and UI where you write",
                        "Integrations connect the workspace to outside tools",
                    ],
                },
                {
                    season: "2027",
                    title: "AI",
                    description:
                        "On-device search and transcription today. Optional cloud with BYOK or zero-retention EU providers.",
                    status: "Early 2027",
                    statusColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    progress: "Planned",
                    progressColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    icon: markRaw(RiSparkling2Line),
                    highlights: [
                        "On-device search and transcription, nothing leaves your machine",
                        "Optional cloud with zero data retention",
                        "Bring your own provider — or skip AI entirely",
                    ],
                },
            ],
        };
    },
};
</script>

<style>
.hero-entrance {
    animation: hero-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes hero-in {
    from {
        opacity: 0;
        transform: translateY(16px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
