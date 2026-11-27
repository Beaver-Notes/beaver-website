<script setup>
import { onMounted } from "vue";
import { RiChat3Line, RiRssLine, RiBookLine } from "@remixicon/vue";
import BtnLink from "@/components/site/BtnLink.vue";
import { links, syncCta } from "@/content/site.js";
import redditImg from "@/assets/welcome/reddit.png";
import blogImg from "@/assets/welcome/blog.png";
import docsImg from "@/assets/welcome/docs.png";

onMounted(() => {
    document.title = "Welcome to Beaver";
});

const items = [
    {
        icon: RiBookLine,
        title: "Read the docs",
        text: "Guides for setting up encryption, importing notes and getting the most from the editor.",
        href: links.docs,
        img: docsImg,
        alt: "Beaver Notes documentation",
    },
    {
        icon: RiChat3Line,
        title: "Join the community",
        text: "Ask questions, share setups and hear about new features first on Reddit.",
        href: links.reddit,
        img: redditImg,
        alt: "Beaver Notes community on Reddit",
    },
    {
        icon: RiRssLine,
        title: "Follow the blog",
        text: "Release notes and what we're working on, written by the people building it.",
        href: links.blog,
        img: blogImg,
        alt: "Beaver Notes blog",
    },
];
</script>

<template>
    <section class="wrap pb-24 pt-16 sm:pt-24">
        <div class="hero-entrance max-w-3xl">
            <h1 class="display">Your download has started.</h1>
            <p class="lead mt-6 max-w-xl">
                While Beaver downloads, here are three good places to start.
            </p>
        </div>

        <div class="mt-14 grid gap-10 md:grid-cols-3">
            <a
                v-for="item in items"
                :key="item.title"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="group block"
            >
                <div class="h-44 overflow-hidden rounded-2xl border border-line">
                    <img
                        :src="item.img"
                        :alt="item.alt"
                        class="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                    />
                </div>
                <h2 class="h3 mt-5 flex items-center gap-2.5">
                    <component :is="item.icon" class="h-[18px] w-[18px] text-muted" aria-hidden="true" />
                    {{ item.title }}
                </h2>
                <p class="body mt-2">{{ item.text }}</p>
            </a>
        </div>

        <div class="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
            <p class="max-w-md text-[17px] text-ink">
                Want your notes on every device? Add Beaver Sync whenever you're ready.
            </p>
            <BtnLink :to="syncCta.to" variant="secondary">{{ syncCta.label }}</BtnLink>
        </div>
    </section>
</template>
