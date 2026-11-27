<script setup>
const quotes = [
    {
        text: "In my brief usage, Beaver Notes seems like a solid note-taking option… I suggest you try it, as it offers plenty of valuable features.",
        source: "It's FOSS",
        href: "https://news.itsfoss.com/beaver-notes/",
    },
    {
        text: "After tens and tens of notes taking apps that I've tested over the years, I think I found the perfect one. One that allows you to take notes in a simple manner, private, but modern looking and with markdown support.",
        source: "Tromjaro developer, on the Tromjaro forum",
        href: "https://forum.tromjaro.com/t/tromjaro-2024-01-07-and-a-longish-article/207",
    },
    {
        text: "For me, it usually boils down to two things: too simple/too confusing or too cluttered/too complex. The Beaver Notes program falls somewhere in between.",
        source: "GNU/Linux.ch (translated from German with DeepL)",
        href: "https://gnulinux.ch/serie-strukturierte-notizen-beaver-notes",
    },
];

const badge =
    "https://openalternative.co/beaver-notes?utm_source=openalternative&utm_medium=badge&utm_campaign=embed&utm_content=tool-beaver-notes";
const ph =
    "https://www.producthunt.com/products/beaver-notes?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-beaver-notes";
</script>

<template>
    <div class="wrap">
        <h2 class="h2 max-w-2xl">What people who test a lot of apps say.</h2>
        <div class="mt-12 grid gap-10 md:grid-cols-3">
            <figure v-for="q in quotes" :key="q.source" class="flex flex-col">
                <blockquote class="text-[17px] leading-relaxed text-ink">
                    “{{ q.text }}”
                </blockquote>
                <figcaption class="mt-5 text-sm">
                    <a
                        :href="q.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-muted underline underline-offset-4 hover:text-ink"
                    >
                        {{ q.source }}
                    </a>
                </figcaption>
            </figure>
        </div>
        <div class="mt-14 flex flex-wrap items-center gap-6">
            <a :href="badge" target="_blank" rel="noopener noreferrer" class="dark:hidden">
                <img
                    src="https://openalternative.co/beaver-notes/badge.svg?theme=light&width=250&height=54"
                    width="250"
                    height="54"
                    alt="Beaver Notes on OpenAlternative"
                    loading="lazy"
                />
            </a>
            <a :href="badge" target="_blank" rel="noopener noreferrer" class="hidden dark:block">
                <img
                    src="https://openalternative.co/beaver-notes/badge.svg?theme=dark&width=250&height=54"
                    width="250"
                    height="54"
                    alt="Beaver Notes on OpenAlternative"
                    loading="lazy"
                />
            </a>
            <a :href="ph" target="_blank" rel="noopener noreferrer" class="dark:hidden">
                <img
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1046776&theme=light"
                    width="250"
                    height="54"
                    alt="Beaver Notes on Product Hunt"
                    loading="lazy"
                />
            </a>
            <a :href="ph" target="_blank" rel="noopener noreferrer" class="hidden dark:block">
                <img
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1046776&theme=dark"
                    width="250"
                    height="54"
                    alt="Beaver Notes on Product Hunt"
                    loading="lazy"
                />
            </a>
        </div>
    </div>
</template>
