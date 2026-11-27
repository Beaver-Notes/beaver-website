<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import {
    RiMenuLine,
    RiCloseLine,
    RiMoonLine,
    RiSunLine,
    RiGithubFill,
    RiExternalLinkLine,
} from "@remixicon/vue";
import DownloadButton from "@/components/site/DownloadButton.vue";
import { links, stats } from "@/content/site.js";
import logo from "@/assets/logo.png";

const route = useRoute();
const open = ref(false);
const isDark = ref(false);

const nav = [
    { name: "Download", to: "/download" },
    { name: "Beaver Sync", to: "/sync" },
    { name: "Packages", to: "/packages" },
    { name: "Docs", href: links.docs },
    { name: "Blog", href: links.blog },
];

const activePath = computed(
    () => nav.find((n) => n.to && route.path.startsWith(n.to))?.to || "",
);

/* Sliding highlight, measured from the active link. */
const items = ref({});
const rail = ref(null);
const highlight = ref({ opacity: 0 });
function measure() {
    const el = items.value[activePath.value];
    if (!el || !rail.value) {
        highlight.value = { ...highlight.value, opacity: 0 };
        return;
    }
    highlight.value = {
        width: `${el.offsetWidth}px`,
        transform: `translateX(${el.offsetLeft}px)`,
        opacity: 1,
    };
}

function toggleTheme() {
    const html = document.documentElement;
    isDark.value = !html.classList.contains("dark");
    html.classList.toggle("dark", isDark.value);
    try {
        localStorage.setItem("theme", isDark.value ? "dark" : "light");
    } catch (e) {
        /* storage unavailable: the theme still applies for this visit */
    }
}

onMounted(() => {
    isDark.value = document.documentElement.classList.contains("dark");
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts?.ready) document.fonts.ready.then(measure);
});
onBeforeUnmount(() => window.removeEventListener("resize", measure));
watch(
    () => route.fullPath,
    () => {
        open.value = false;
        nextTick(measure);
    },
);
</script>

<template>
    <header class="pointer-events-none fixed inset-x-0 top-3 z-40 px-3">
        <div class="mx-auto flex max-w-7xl flex-col items-stretch gap-2">
            <div
                class="pointer-events-auto flex items-center gap-1 rounded-2xl border bg-white/90 p-1.5 shadow-xl backdrop-blur-[18px] dark:bg-neutral-900/90"
            >
                <router-link
                    to="/"
                    class="motion-press flex h-10 items-center gap-2 rounded-xl pl-2 pr-3 text-[15px] font-semibold tracking-tight text-ink"
                    aria-label="Beaver Notes home"
                >
                    <img :src="logo" alt="" class="h-6 w-6" />
                    <span class="hidden min-[400px]:inline">Beaver</span>
                </router-link>

                <nav
                    ref="rail"
                    class="relative ml-1 hidden items-center md:!hidden"
                    aria-label="Main"
                    aria-hidden="true"
                >
                    <span
                        class="pointer-events-none absolute inset-y-0 left-0 rounded-xl bg-primary/15 transition-[transform,width,opacity] duration-300 ease-[var(--ease-snappy)] dark:bg-primary/20"
                        :style="highlight"
                        aria-hidden="true"
                    />
                    <template v-for="item in nav" :key="item.name">
                        <router-link
                            v-if="item.to"
                            :ref="(el) => (items[item.to] = el?.$el)"
                            :to="item.to"
                            class="relative z-10 flex h-10 items-center rounded-xl px-3.5 text-sm font-medium transition-colors duration-[var(--motion-base)]"
                            :class="
                                activePath === item.to
                                    ? 'text-brand-ink'
                                    : 'text-muted hover:text-ink'
                            "
                        >
                            {{ item.name }}
                        </router-link>
                        <a
                            v-else
                            :href="item.href"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="relative z-10 flex h-10 items-center rounded-xl px-3.5 text-sm font-medium text-muted transition-colors duration-[var(--motion-base)] hover:text-ink"
                        >
                            {{ item.name }}
                        </a>
                    </template>
                </nav>

                <div class="ml-auto flex items-center gap-0.5">
                    <a
                        :href="links.github"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="hoverable hidden h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted transition-colors hover:text-ink lg:flex"
                    >
                        <RiGithubFill class="h-[18px] w-[18px]" aria-hidden="true" />
                        {{ stats.stars }}
                        <span class="sr-only">stars on GitHub</span>
                    </a>
                    <button
                        type="button"
                        class="hoverable motion-press flex h-10 w-10 items-center justify-center rounded-xl text-muted hover:text-ink"
                        :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
                        @click="toggleTheme"
                    >
                        <RiSunLine v-if="isDark" class="h-5 w-5" />
                        <RiMoonLine v-else class="h-5 w-5" />
                    </button>
                    <DownloadButton short class="ml-1 hidden sm:inline-flex text-white" />
                    <button
                        type="button"
                        class="hoverable motion-press hidden h-10 w-10 items-center justify-center rounded-xl text-muted hover:text-ink"
                        :aria-expanded="open"
                        aria-controls="mobile-menu"
                        :aria-label="open ? 'Close menu' : 'Open menu'"
                        @click="open = !open"
                    >
                        <RiCloseLine v-if="open" class="h-5 w-5" />
                        <RiMenuLine v-else class="h-5 w-5" />
                    </button>
                </div>
            </div>

            <!-- Mobile menu: a Card, like the app's popovers -->
            <transition
                enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-150 ease-out motion-reduce:transition-none"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95"
            >
                <div
                    v-if="open"
                    id="mobile-menu"
                    class="pointer-events-auto origin-top hidden rounded-2xl border bg-white p-1.5 shadow-xl dark:bg-neutral-900"
                    aria-hidden="true"
                >
                    <nav aria-label="Mobile" class="flex flex-col gap-0.5">
                        <template v-for="item in nav" :key="item.name">
                            <router-link
                                v-if="item.to"
                                :to="item.to"
                                class="hoverable flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-ink"
                                :class="activePath === item.to ? 'bg-primary/10 !text-brand-ink' : ''"
                            >
                                {{ item.name }}
                            </router-link>
                            <a
                                v-else
                                :href="item.href"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="hoverable flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-ink"
                            >
                                {{ item.name }}
                                <RiExternalLinkLine class="h-4 w-4 text-faint" aria-hidden="true" />
                            </a>
                        </template>
                        <a
                            :href="links.github"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="hoverable flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-ink"
                        >
                            GitHub
                            <RiExternalLinkLine class="h-4 w-4 text-faint" aria-hidden="true" />
                        </a>
                        <DownloadButton class="mt-1 w-full" />
                    </nav>
                </div>
            </transition>
        </div>
    </header>
</template>
