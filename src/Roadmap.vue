<script setup>
import { onMounted } from "vue";
import {
    RiCloudyLine,
    RiDatabase2Line,
    RiPlugLine,
    RiSparkling2Line,
} from "@remixicon/vue";
import BeaverCharacter from "@/components/ui/BeaverCharacter.vue";
import StatusTag from "@/components/site/StatusTag.vue";
import FinalCta from "@/components/site/FinalCta.vue";
import { status, links } from "@/content/site.js";

onMounted(() => {
    document.title = "Beaver Notes roadmap";
});

// Statuses come from content/site.js so Home, Sync and this page never disagree.
const stops = [
    {
        icon: RiCloudyLine,
        title: "Beaver Sync",
        status: status.sync,
        text: "Hosted, zero-knowledge sync and collaboration.",
        points: [
            "Real-time editing on every plan",
            "Encrypted Sync between devices",
            "Workspaces, version history and encrypted storage",
        ],
    },
    {
        icon: RiDatabase2Line,
        title: "Databases",
        status: status.databases,
        text: "Databases for anything you can track",
        points: [
            "Tables, boards, calendars and more",
            "Import from Notion and Obsidian",
        ],
    },
    {
        icon: RiSparkling2Line,
        title: "AI",
        status: status.ai,
        text: "On-device AI first, cloud only if you choose it.",
        points: [
            "Semantic search and transcription that run on your machine",
            "Small on device model",
            "Coming to Beaver Sync plan with zero data retention, or bring your own provider",
            "Entirely Opt-in",
        ],
    },
    {
        icon: RiPlugLine,
        title: "Plugins",
        status: status.plugins,
        text: "Sandboxed plugins and integrations, with permissions you approve.",
        points: [
            "Editor plugins add blocks and interface inside the editor",
            "Integrations connect your workspace to outside tools",
        ],
    },
];
</script>

<template>
    <section class="wrap pb-20 pt-16 sm:pt-24">
        <div class="flex">
            <div class="hero-entrance max-w-3xl">
                <h1 class="display">Where Beaver is headed.</h1>
                <p class="lead mt-6 max-w-xl">
                    What we're building next, and how far along each piece is.
                    Want to follow along? Everything happens in the open on
                    <a
                        :href="links.github"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-ink underline underline-offset-4"
                        >GitHub</a
                    >.
                </p>
            </div>

            <div class="right-0">
                <BeaverCharacter state="wink"/>
            </div>
        </div>

        <ul class="mt-16 border-t border-line">
            <li
                v-for="stop in stops"
                :key="stop.title"
                class="grid gap-4 border-b last:border-b-0 border-line py-8 md:grid-cols-[1fr_2fr] md:gap-12"
            >
                <div>
                    <div class="flex items-center gap-3">
                        <component
                            :is="stop.icon"
                            class="h-5 w-5 text-muted"
                            aria-hidden="true"
                        />
                        <h2 class="h3">{{ stop.title }}</h2>
                    </div>
                    <StatusTag :status="stop.status" class="mt-3" />
                </div>
                <div>
                    <p class="text-[17px] leading-relaxed text-ink">
                        {{ stop.text }}
                    </p>
                    <ul
                        v-if="stop.points.length"
                        class="body mt-3 list-disc space-y-1.5 pl-5"
                    >
                        <li v-for="p in stop.points" :key="p">{{ p }}</li>
                    </ul>
                </div>
            </li>
        </ul>
    </section>

    <FinalCta />
</template>
