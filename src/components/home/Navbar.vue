<script setup>
import {
    RiMenuLine,
    RiCloseLine,
    RiMoonLine,
    RiSunLine,
    RiTwitterFill,
    RiBlueskyFill,
    RiMastodonFill,
    RiRedditFill,
    RiGithubFill,
    RiCupFill,
} from "@remixicon/vue";
import { ref, onMounted } from "vue";

const mobileMenuOpen = ref(false);
const isDarkMode = ref(false);

const navigation = [
    { name: "Docs", href: "https://docs.beavernotes.com" },
    { name: "Blog", href: "https://blog.beavernotes.com" },
    { name: "Sync", path: "/Pricing" },
    { name: "GitHub", href: "https://github.com/Beaver-Notes/Beaver-Notes" },
    { name: "Get", path: "/Download" },
];

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/Beaver-Notes/Beaver-Notes",
        icon: RiGithubFill,
        color: "hover:text-neutral-800 dark:hover:text-neutral-100",
    },
    {
        name: "Reddit",
        href: "https://www.reddit.com/r/BeaverNotes/",
        icon: RiRedditFill,
        color: "hover:text-orange-500",
    },
    {
        name: "Mastodon",
        href: "https://mastodon.social/@Beavernotes",
        icon: RiMastodonFill,
        color: "hover:text-[#6364FF]",
    },
    {
        name: "BlueSky",
        href: "https://bsky.app/profile/beavernotes.com",
        icon: RiBlueskyFill,
        color: "hover:text-blue-500",
    },
    {
        name: "X/Twitter",
        href: "https://x.com/BeaverNotes",
        icon: RiTwitterFill,
        color: "hover:text-blue-400",
    },
    {
        name: "Donate",
        href: "https://github.com/sponsors/Beaver-Notes",
        icon: RiCupFill,
        color: "hover:text-blue-400",
    },
];

function toggleDarkMode() {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        isDarkMode.value = false;
        localStorage.setItem("theme", "light");
    } else {
        html.classList.add("dark");
        isDarkMode.value = true;
        localStorage.setItem("theme", "dark");
    }
}

onMounted(() => {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;

    if (savedTheme) {
        if (savedTheme === "dark") {
            html.classList.add("dark");
            isDarkMode.value = true;
        } else {
            html.classList.remove("dark");
            isDarkMode.value = false;
        }
    } else {
        if (systemPrefersDark) {
            html.classList.add("dark");
            isDarkMode.value = true;
        } else {
            html.classList.remove("dark");
            isDarkMode.value = false;
        }
    }

    // Listen for system preference changes when no saved theme
    window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
            if (!localStorage.getItem("theme")) {
                if (e.matches) {
                    html.classList.add("dark");
                    isDarkMode.value = true;
                } else {
                    html.classList.remove("dark");
                    isDarkMode.value = false;
                }
            }
        });
});

function closeMobileMenu() {
    mobileMenuOpen.value = false;
}
</script>

<style>
.menu-spring-enter-active {
    transition:
        opacity 300ms cubic-bezier(0.22, 1, 0.36, 1),
        transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-spring-leave-active {
    transition:
        opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),
        transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-spring-enter-from {
    opacity: 0;
    transform: translateY(-8px) scale(0.96);
}
.menu-spring-leave-to {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
}
</style>

<template>
    <div class="sticky top-3 z-10 px-3 sm:px-6">
        <div class="relative max-w-7xl mx-auto">
            <nav
                class="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-md border border-neutral-200/70 dark:border-neutral-700/60 shadow-md shadow-neutral-900/5 dark:shadow-neutral-900/30 rounded-2xl"
                aria-label="Global"
            >
                <div id="lights" class="hidden"></div>
                <div class="px-2">
                    <div
                        class="relative flex h-14 items-center justify-between"
                    >
                        <!-- Logo -->
                        <div class="flex items-center">
                            <router-link
                                to="/"
                                class="flex shrink-0 items-center"
                            >
                                <img
                                    class="h-8 w-auto"
                                    src="/src/assets/logo.png"
                                    alt="Beaver Notes"
                                />
                                <p
                                    class="ml-3 text-base font-bold text-neutral-900 dark:text-neutral-100"
                                >
                                    Beaver Notes
                                </p>
                            </router-link>
                        </div>

                        <!-- Desktop navigation -->
                        <div
                            class="hidden lg:flex lg:items-center lg:space-x-1"
                        >
                            <template
                                v-for="item in navigation"
                                :key="item.name"
                            >
                                <router-link
                                    v-if="item.path"
                                    :to="item.path"
                                    class="px-3 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 rounded-xl hover:bg-amber-400/10 transition-colors active:scale-[0.97]"
                                >
                                    {{ item.name }}
                                </router-link>
                                <a
                                    v-else
                                    :href="item.href"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="px-3 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 rounded-xl hover:bg-amber-400/10 transition-colors active:scale-[0.97]"
                                >
                                    {{ item.name }}
                                </a>
                            </template>
                        </div>

                        <!-- Right side actions -->
                        <div class="flex items-center space-x-1">
                            <!-- Dark mode toggle -->
                            <button
                                @click="toggleDarkMode"
                                class="p-2 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-400/10 transition-all active:scale-90 active:rotate-12"
                                :title="
                                    isDarkMode
                                        ? 'Switch to light mode'
                                        : 'Switch to dark mode'
                                "
                            >
                                <RiSunLine v-if="isDarkMode" class="h-5 w-5" />
                                <RiMoonLine v-else class="h-5 w-5" />
                            </button>

                            <!-- Mobile menu button -->
                            <button
                                type="button"
                                class="lg:hidden p-2 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-400/10 transition-all active:scale-90"
                                @click="mobileMenuOpen = !mobileMenuOpen"
                            >
                                <span class="sr-only">
                                    {{
                                        mobileMenuOpen
                                            ? "Close menu"
                                            : "Open menu"
                                    }}
                                </span>
                                <RiCloseLine
                                    v-if="mobileMenuOpen"
                                    class="h-6 w-6"
                                    aria-hidden="true"
                                />
                                <RiMenuLine
                                    v-else
                                    class="h-6 w-6"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <!-- Mobile dropdown menu -->
            <transition name="menu-spring">
                <div
                    v-if="mobileMenuOpen"
                    class="lg:hidden absolute left-0 right-0 top-full mt-2 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-md border border-neutral-200/70 dark:border-neutral-700/60 shadow-md shadow-neutral-900/5 dark:shadow-neutral-900/30 rounded-2xl overflow-hidden"
                >
                    <div class="px-4 py-3 space-y-1">
                        <template v-for="item in navigation" :key="item.name">
                            <router-link
                                v-if="item.path"
                                :to="item.path"
                                @click="closeMobileMenu"
                                class="block rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-400/10 dark:hover:bg-amber-400/10 transition-colors active:scale-[0.98]"
                            >
                                {{ item.name }}
                            </router-link>
                            <a
                                v-else
                                :href="item.href"
                                target="_blank"
                                rel="noopener noreferrer"
                                @click="closeMobileMenu"
                                class="block rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-400/10 dark:hover:bg-amber-400/10 transition-colors active:scale-[0.98]"
                            >
                                {{ item.name }}
                            </a>
                        </template>
                    </div>
                </div>
            </transition>
        </div>
    </div>
</template>
