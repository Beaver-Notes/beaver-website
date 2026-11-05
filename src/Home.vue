<template>
    <div class="relative isolate px-6 lg:px-8">
        <div class="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div class="mb-8 justify-center hidden">
                <div
                    class="block sm:hidden text-sm relative rounded-full px-3 py-1 leading-6 text-neutral-600 dark:text-neutral-200 ring-1 ring-neutral-900/10 dark:ring-neutral-300/10 dark:hover:ring-neutral-300/20 hover:ring-neutral-900/20 hover:shadow-amber-400 hover:shadow-lg transition-shadow duration-300"
                >
                    🚧 Mobile app in the works
                    <a href="#/Download" class="font-semibold text-amber-500"
                        ><span
                            class="absolute inset-0"
                            aria-hidden="true"
                        ></span
                        >Join beta <span aria-hidden="true">&rarr;</span></a
                    >
                </div>
                <div
                    class="hidden sm:block text-sm relative rounded-full px-3 py-1 leading-6 text-neutral-600 dark:text-neutral-200 ring-1 ring-neutral-900/10 dark:ring-neutral-300/10 dark:hover:ring-neutral-300/20 hover:ring-neutral-900/20 hover:shadow-amber-400 hover:shadow-lg transition-shadow duration-300"
                >
                    🚧 Mobile app in the works
                    <a href="#/Download" class="font-semibold text-amber-500"
                        ><span
                            class="absolute inset-0"
                            aria-hidden="true"
                        ></span
                        >Join beta <span aria-hidden="true">&rarr;</span></a
                    >
                </div>
            </div>
            <div class="text-center hero-entrance" data-tour="hero">
                <h1
                    class="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
                    style="letter-spacing: -0.02em"
                >
                    <span class="block">A workspace that can't</span>
                    <span
                        class="flex items-center justify-center flex-wrap gap-x-1.5 sm:gap-x-2"
                    >
                        <span>read your</span>
                        <span
                            class="relative inline-flex items-center h-[1.3em] overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                            :style="{ width: pillWidth + 'px' }"
                        >
                            <span
                                v-for="(word, i) in carouselWords"
                                :key="word.text"
                                :ref="setWordRef(i)"
                                class="absolute left-0 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-0.5 sm:py-1 font-bold whitespace-nowrap text-4xl sm:text-6xl transition-opacity duration-300 ease-out"
                                :class="[
                                    carouselIndex === i
                                        ? 'opacity-100'
                                        : 'opacity-0 pointer-events-none',
                                    word.bg,
                                    word.textColor,
                                ]"
                            >
                                <component
                                    :is="word.icon"
                                    class="w-[0.68em] h-[0.68em] shrink-0"
                                />
                                <span>{{ word.text }}</span>
                            </span>
                        </span>
                    </span>
                </h1>
                <p
                    class="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-200"
                >
                    Sync across every device. Collaborate with your team. And
                    keep your data. Free forever, no account required.
                </p>
                <div
                    class="mt-5 flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <div
                        class="group flex justify-center items-center relative overflow-hidden"
                    >
                        <a
                            href="#/Download"
                            class="rounded-xl bg-amber-400 px-4 py-2 text-md font-semibold text-white shadow-sm transition duration-200 hover:bg-amber-400/90 hover:shadow-md"
                        >
                            Download now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div data-tour="sticker-board" class="mt-16 sm:mt-24">
        <StickerGrid />
    </div>
    <div
        data-tour="proof"
        class="mx-auto max-w-7xl px-6 lg:px-8 mt-16 sm:mt-24"
    >
        <p
            class="text-center text-sm font-semibold text-amber-500 mb-6"
        >
            Sync across every device.
        </p>
        <DeviceMockup />
    </div>
    <div class="mt-24">
        <Featured />
    </div>
    <div data-tour="tour" class="text-center mt-48 mx-4">
        <h1
            class="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
            style="letter-spacing: -0.02em"
        >
            A workspace that doesn't spy on you
        </h1>
        <p
            class="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-200 max-w-4xl mx-auto"
        >
            Notes, docs, and collaboration, encrypted end-to-end. No telemetry,
            no data harvesting, no account wall. Just your thoughts, everywhere
            you need them.
        </p>
        <Bento />
    </div>

    <div data-tour="roadmap" class="mx-auto max-w-6xl px-6 lg:px-8 py-24">
        <div class="max-w-2xl mx-auto text-center">
            <p class="text-sm font-semibold text-amber-500 mb-2">Roadmap</p>
            <h2
                class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
                style="letter-spacing: -0.02em"
            >
                What's next
            </h2>
            <p class="mt-4 text-neutral-600 dark:text-neutral-200">
                Workspaces, folders, and labels are being redesigned right now.
                Here's what's actively in progress beyond that.
            </p>
        </div>
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div
                v-for="item in roadmap"
                :key="item.title"
                class="shadow border dark:border-neutral-600 p-6 rounded-xl bg-white dark:bg-neutral-900 flex flex-col"
            >
                <div class="flex items-center justify-between mb-4">
                    <div
                        class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                    >
                        <component
                            :is="item.icon"
                            class="w-5 h-5 text-amber-500"
                        />
                    </div>
                    <span
                        class="inline-flex text-xs font-medium px-2 py-0.5 rounded-full"
                        :class="item.statusColor"
                    >
                        {{ item.status }}
                    </span>
                </div>
                <p
                    class="text-2xl font-bold text-left text-neutral-800 dark:text-white"
                    style="letter-spacing: -0.01em"
                >
                    {{ item.title }}
                </p>
                <p
                    class="mt-2 text-neutral-700 dark:text-neutral-100 text-left"
                >
                    {{ item.description }}
                </p>
            </div>
        </div>
        <div class="mt-10 text-center">
            <router-link
                to="/Roadmap"
                class="text-sm font-semibold text-amber-500 hover:text-amber-400 transition"
            >
                See the full roadmap &rarr;
            </router-link>
        </div>
    </div>

    <div data-tour="both" class="relative py-24 sm:py-32">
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
                Most apps force a trade. Give us your data and we'll sync your
                notes. Beaver skips the trade. Start free, sync when you're
                ready.
            </p>

            <div
                class="mt-5 flex flex-col sm:flex-row items-center justify-center gap-6"
            >
                <div
                    class="group flex justify-center items-center relative overflow-hidden"
                >
                    <a
                        href="#/Download"
                        class="rounded-xl bg-amber-400 px-4 py-2 text-md font-semibold text-white shadow-sm transition-all duration-150 hover:bg-amber-400/90 hover:shadow-md active:scale-[0.97]"
                    >
                        Download now
                    </a>
                </div>
            </div>
        </div>
    </div>

    <div data-tour="faq">
        <FAQ />
    </div>

    <div data-tour="final-cta" class="max-w-7xl mx-auto px-6 lg:px-8 text-center pb-24">
        <p
            class="text-lg text-neutral-600 dark:text-neutral-200 sm:text-xl"
        >
            Start free, sync when you're ready.
        </p>
        <div class="mt-5 flex justify-center">
            <a
                href="#/Download"
                class="rounded-xl bg-amber-400 px-4 py-2 text-md font-semibold text-white shadow-sm transition-all duration-150 hover:bg-amber-400/90 hover:shadow-md active:scale-[0.97]"
            >
                Download now
            </a>
        </div>
    </div>

    <Cookies />
</template>

<script>
import { markRaw } from "vue";
import {
    RiCloudyLine,
    RiBubbleChartLine,
    RiSparkling2Line,
    RiDatabase2Line,
    RiPlugLine,
    RiLightbulbLine,
    RiFileTextLine,
    RiLockLine,
    RiSeedlingLine,
} from "@remixicon/vue";
import Bento from "@/components/home/Bento.vue";
import StickerGrid from "@/components/home/StickerGrid.vue";
import Featured from "./components/home/Featured.vue";
import Cookies from "./components/home/Cookies.vue";
import DeviceMockup from "./components/home/DeviceMockup.vue";
import FAQ from "./components/home/FAQ.vue";

export default {
    components: {
        Cookies,
        Bento,
        StickerGrid,
        Featured,
        DeviceMockup,
        FAQ,
    },
    data() {
        return {
            carouselIndex: 0,
            carouselTimer: null,
            pillWidth: 0,
            wordRefs: [],
            carouselWords: [
                {
                    text: "thoughts",
                    icon: markRaw(RiLightbulbLine),
                    bg: "bg-amber-400/10",
                    textColor: "text-amber-500",
                },
                {
                    text: "files",
                    icon: markRaw(RiFileTextLine),
                    bg: "bg-blue-500/10",
                    textColor: "text-blue-500",
                },
                {
                    text: "secrets",
                    icon: markRaw(RiLockLine),
                    bg: "bg-red-500/10",
                    textColor: "text-red-500",
                },
                {
                    text: "ideas",
                    icon: markRaw(RiSeedlingLine),
                    bg: "bg-emerald-500/10",
                    textColor: "text-emerald-500",
                },
                {
                    text: "data",
                    icon: markRaw(RiDatabase2Line),
                    bg: "bg-purple-500/10",
                    textColor: "text-purple-500",
                },
            ],
            roadmap: [
                {
                    title: "Beaver Sync",
                    description:
                        "Real-time collaboration, workspaces, history and encrypted cloud storage.",
                    status: "Launches September",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    icon: markRaw(RiCloudyLine),
                },
                {
                    title: "Graph view",
                    description:
                        "Watch your notes take shape. See how every idea connects, without digging through folders to find out.",
                    status: "Coming later this year",
                    statusColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    icon: markRaw(RiBubbleChartLine),
                },
                {
                    title: "AI",
                    description:
                        "On-device search and transcription are coming in septmber. Optional cloud with BYOK or zero-retention EU providers.",
                    status: "Coming early 2027",
                    statusColor:
                        "bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300",
                    icon: markRaw(RiSparkling2Line),
                },
                {
                    title: "Databases",
                    description:
                        "Notion-style databases with natural-language formulas supported. You can still write your own.",
                    status: "Coming January",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    icon: markRaw(RiDatabase2Line),
                },
                {
                    title: "Plugins",
                    description:
                        "Sandboxed editor plugins and workspace integrations, permissioned like apps on your phone.",
                    status: "Coming November",
                    statusColor:
                        "bg-amber-400/10 text-amber-500 dark:text-amber-400",
                    icon: markRaw(RiPlugLine),
                },
            ],
        };
    },
    methods: {
        setWordRef(i) {
            return (el) => {
                this.wordRefs[i] = el;
            };
        },
        measurePill() {
            const el = this.wordRefs[this.carouselIndex];
            if (el) this.pillWidth = el.offsetWidth;
        },
    },
    mounted() {
        this.$nextTick(() => this.measurePill()); // set initial width, no animation
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return; // static headline for reduced-motion users
        this.carouselTimer = setInterval(() => {
            if (this.carouselIndex < this.carouselWords.length - 1) {
                this.carouselIndex++;
                this.measurePill();
            } else {
                clearInterval(this.carouselTimer);
            }
        }, 2000);
    },
    beforeUnmount() {
        clearInterval(this.carouselTimer);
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

@keyframes title-pulse {
    0% {
        transform: scale(0.94);
    }
    55% {
        transform: scale(1.02);
    }
    100% {
        transform: scale(1);
    }
}
.title-pulse {
    animation: title-pulse 450ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
    .hero-entrance,
    .title-pulse {
        animation: none;
    }
}
</style>
