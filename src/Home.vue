<script setup>
import { onMounted } from "vue";
import {
    RiGithubFill,
    RiLockLine,
    RiFolderLine,
    RiCloudyLine,
    RiTeamLine,
    RiHistoryLine,
    RiDatabase2Line,
    RiSparkling2Line,
    RiPlugLine,
    RiBubbleChartLine,
} from "@remixicon/vue";
import CipherDemo from "@/components/home/CipherDemo.vue";
import DeviceMockup from "@/components/home/DeviceMockup.vue";
import FeatureBento from "@/components/home/FeatureBento.vue";
import FAQ from "@/components/home/FAQ.vue";
import Featured from "@/components/home/Featured.vue";
import BtnLink from "@/components/site/BtnLink.vue";
import StatusTag from "@/components/site/StatusTag.vue";
import DownloadButton from "@/components/site/DownloadButton.vue";
import FinalCta from "@/components/site/FinalCta.vue";
import { syncCta, status, stats, links } from "@/content/site.js";

onMounted(() => {
    document.title = "Beaver Notes: open-source notes, encrypted on your device";
});

/* ── What's next. Statuses come from content/site.js ─────────── */
const next = [
    {
        icon: RiDatabase2Line,
        title: "Databases",
        text: "Notion-style tables and boards, with formulas you can describe in plain language.",
        status: status.databases,
    },
    {
        icon: RiSparkling2Line,
        title: "On-device AI",
        text: "Semantic search and transcription that run on your machine. Cloud AI stays optional.",
        status: status.ai,
    },
    {
        icon: RiPlugLine,
        title: "Plugins",
        text: "Sandboxed editor plugins and integrations, with permissions you approve.",
        status: status.plugins,
    },
    {
        icon: RiBubbleChartLine,
        title: "Graph view",
        text: "See how your notes connect.",
        status: status.graph,
    },
];
</script>

<template>
    <!-- Hero -->
    <div class="pt-32">
        <section class="wrap pb-20 pt-16 sm:pt-24">
            <div class="hero-entrance mx-auto max-w-3xl text-center">
                <h1 class="display">Notes that only you can read.</h1>
                <p class="lead mx-auto mt-6 max-w-xl">
                    Beaver is an open-source workspace for notes, docs and
                    teams. Everything is encrypted on your device. Sync is
                    optional, and even then we can't read your notes.
                </p>
                <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <DownloadButton size="lg" />
                    <BtnLink :to="syncCta.to" variant="secondary" size="lg">
                        {{ syncCta.label }}
                    </BtnLink>
                </div>
                <p class="mt-4 text-sm text-faint">
                    Free and open source. No account needed.
                </p>
            </div>
            <div class="hero-entrance-delay relative mt-14 sm:mt-16 sm:pb-6">
                <DeviceMockup />
            </div>
        </section>
    </div>

    <!-- Credibility -->
    <section class="border-y border-line">
        <div
            class="wrap flex flex-col gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
        >
            <p>
                Open source under the MIT license since {{ stats.since }}. Read
                every line, including the encryption.
            </p>
            <a
                :href="links.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 font-medium text-ink hover:underline"
            >
                <RiGithubFill class="h-4 w-4" aria-hidden="true" />
                {{ stats.stars }} stars on GitHub
            </a>
        </div>
    </section>

    <!-- The editor, as a bento -->
    <section class="section">
        <div class="wrap">
            <div class="max-w-2xl">
                <h2 class="h2">A full editor, not a notepad.</h2>
                <p class="lead mt-4">
                    Write, draw, calculate and diagram in the same note.
                    Everything works offline, because your notes live on your
                    device first.
                </p>
            </div>
            <div class="mt-12">
                <FeatureBento />
            </div>
        </div>
    </section>

    <!-- Zero-knowledge, shown rather than told -->
    <section class="section border-t border-line bg-surface">
        <div class="wrap">
            <div class="max-w-2xl">
                <h2 class="h2">Type a note. Watch what the server would see.</h2>
                <p class="lead mt-4">
                    This runs in your browser with the same kind of encryption
                    Beaver Sync uses. The key is made in this tab and never
                    leaves it.
                </p>
            </div>
            <div class="mt-10">
                <CipherDemo />
            </div>
        </div>
    </section>

    <!-- Two ways to sync. The conversion section. -->
    <section class="section border-t border-line">
        <div class="wrap">
            <div class="max-w-2xl">
                <h2 class="h2">Use it alone for free. Sync when you're ready.</h2>
                <p class="lead mt-4">
                    Your notes are encrypted on your device either way. The only
                    question is how they reach your other devices and the people
                    you work with.
                </p>
            </div>

            <div class="mt-12 grid overflow-hidden rounded-2xl border bg-white shadow-app dark:bg-neutral-900 lg:grid-cols-2">
                <div class="p-7 sm:p-9">
                    <div class="flex items-center gap-3">
                        <RiFolderLine class="h-5 w-5 text-muted" aria-hidden="true" />
                        <h3 class="h3">Folder sync</h3>
                        <span class="text-sm text-muted">Free</span>
                    </div>
                    <p class="body mt-4">
                        Point Beaver at a folder in iCloud, Dropbox, OneDrive or
                        on a NAS. Notes are encrypted before they leave your
                        device, and the cloud you already use does the syncing.
                    </p>
                    <ul class="mt-6 space-y-3 text-[15px] text-ink">
                        <li class="flex gap-3">
                            <RiLockLine class="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                            No account and no server
                        </li>
                        <li class="flex gap-3">
                            <RiCloudyLine class="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                            Works with the storage you already pay for
                        </li>
                    </ul>
                    <div class="mt-8">
                        <BtnLink to="/download" variant="secondary">
                            Download Beaver
                        </BtnLink>
                    </div>
                </div>

                <div class="border-t border-line p-7 sm:p-9 lg:border-l lg:border-t-0">
                    <div class="flex flex-wrap items-center gap-3">
                        <RiCloudyLine class="h-5 w-5 text-brand-ink" aria-hidden="true" />
                        <h3 class="h3">Beaver Sync</h3>
                        <StatusTag :status="status.sync" />
                    </div>
                    <p class="body mt-4">
                        Hosted, zero-knowledge sync with real-time editing,
                        shared workspaces and version history. Your notes are
                        encrypted with post-quantum cryptography before they
                        reach our servers, so we can't read them.
                    </p>
                    <ul class="mt-6 space-y-3 text-[15px] text-ink">
                        <li class="flex gap-3">
                            <RiTeamLine class="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                            Edit together in real time, with guests when you need them
                        </li>
                        <li class="flex gap-3">
                            <RiHistoryLine class="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                            Version history, from 30 days to a year
                        </li>
                    </ul>
                    <div class="mt-8 flex flex-wrap items-center gap-3">
                        <BtnLink :to="syncCta.to">{{ syncCta.label }}</BtnLink>
                        <span class="text-sm text-muted">From $4 a month</span>
                    </div>
                </div>
            </div>
        </div>
    </section>



    <!-- Coming next -->
    <section class="section border-t border-line">
        <div class="wrap">
            <div class="flex flex-wrap items-end justify-between gap-6">
                <div class="max-w-2xl">
                    <h2 class="h2">What's coming next.</h2>
                    <p class="lead mt-4">
                        Workspaces, folders and labels are being redesigned
                        right now. After that:
                    </p>
                </div>
                <BtnLink to="/roadmap" variant="ghost">See the full roadmap</BtnLink>
            </div>
            <dl class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="item in next" :key="item.title" class="border-t border-line pt-5">
                    <dt class="flex items-center gap-2.5">
                        <component :is="item.icon" class="h-[18px] w-[18px] text-muted" aria-hidden="true" />
                        <span class="text-[15px] font-semibold text-ink">{{ item.title }}</span>
                    </dt>
                    <dd class="mt-3">
                        <p class="body">{{ item.text }}</p>
                        <StatusTag :status="item.status" class="mt-4" />
                    </dd>
                </div>
            </dl>
        </div>
    </section>

    <!-- Press and reviews -->
    <section class="section border-t border-line">
        <Featured />
    </section>

    <section class="border-t border-line">
        <FAQ />
    </section>

    <FinalCta />
</template>
