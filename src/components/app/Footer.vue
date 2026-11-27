<script setup>
import { computed } from "vue";
import { links } from "@/content/site.js";
import BeaverCharacter from "../ui/BeaverCharacter.vue";

const columns = computed(() =>
    [
        {
            title: "Resources",
            items: [
                { name: "Docs", href: links.docs },
                { name: "Blog", href: links.blog },
                { name: "GitHub", href: links.github },
                { name: "Roadmap", href: links.github + "/projects" },
            ],
        },
        {
            title: "Community",
            items: [
                { name: "Reddit", href: links.reddit },
                { name: "Mastodon", href: links.mastodon },
                { name: "Bluesky", href: links.bluesky },
                { name: "X", href: links.x },
            ],
        },
        {
            title: "Legal",
            items: [
                { name: "Privacy", to: "/privacy" },
                { name: "Terms", to: "/terms" },
                { name: "Contact", href: "mailto:danielerolli@proton.me" },
            ],
        },
    ]
        .map((col) => ({
            ...col,
            items: col.items.filter((item) => item.href || item.to === "/privacy" || item.to === "/terms"),
        }))
        .filter((col) => col.items.length),
);
</script>

<template>
    <footer class="border-t border-line">
        <div class="wrap py-14">
            <div class="grid gap-10 lg:grid-cols-[1.2fr_3fr]">
                <div>
                    <BeaverCharacter
                        class="size-32"
                        :poses="['greeting', 'happy', 'love', 'wink']"
                    />
                    <p class="body max-w-[16rem]">
                        Open-source notes, encrypted on your device. MIT
                        licensed.
                    </p>
                </div>
                <nav
                    class="grid grid-cols-2 gap-8 sm:grid-cols-3"
                    aria-label="Footer"
                >
                    <div v-for="col in columns" :key="col.title">
                        <p class="text-sm font-medium text-ink">
                            {{ col.title }}
                        </p>
                        <ul class="mt-3 space-y-2">
                            <li v-for="item in col.items" :key="item.name">
                                <router-link
                                    v-if="item.to"
                                    :to="item.to"
                                    class="text-sm text-muted transition-colors hover:text-ink"
                                >
                                    {{ item.name }}
                                </router-link>
                                <a
                                    v-else
                                    :href="item.href"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="text-sm text-muted transition-colors hover:text-ink"
                                >
                                    {{ item.name }}
                                </a>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
            <p class="mt-14 text-sm text-faint">
                © 2026 Beaver Notes. Proudly open source.
            </p>
        </div>
    </footer>
</template>
