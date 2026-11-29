<script setup>
import { onMounted } from "vue";
import { RiMailLine, RiGithubLine, RiBookOpenLine, RiBugLine } from "@remixicon/vue";
import { links } from "@/content/site.js";

onMounted(() => {
    document.title = "Support — Beaver Notes";
});

const channels = [
    {
        title: "Email support",
        description: "Questions, account issues, or anything private. We usually reply within a few days.",
        href: "mailto:danielerolli@proton.me?subject=Beaver%20Notes%20Support",
        label: "danielerolli@proton.me",
        icon: RiMailLine,
        external: false,
    },
    {
        title: "Documentation",
        description: "Guides for installation, features, sync, and troubleshooting.",
        href: links.docs,
        label: "Read the docs",
        icon: RiBookOpenLine,
        external: true,
    },
    {
        title: "GitHub issues",
        description: "Report bugs or request features in the public issue tracker.",
        href: `${links.github}/issues`,
        label: "Open an issue",
        icon: RiBugLine,
        external: true,
    },
    {
        title: "Community",
        description: "Follow updates and talk with other Beaver Notes users.",
        href: links.reddit,
        label: "Join the community",
        icon: RiGithubLine,
        external: true,
    },
];
</script>

<template>
    <div class="bg-bg">
        <section class="wrap py-16 sm:py-24">
            <div class="mx-auto max-w-3xl">
                <p class="text-sm font-medium text-brand-ink">Support</p>
                <h1 class="h2 mt-3">How can we help?</h1>
                <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                    Need help with Beaver Notes or Beaver Sync? Pick the channel that fits best.
                </p>

                <div class="mt-10 grid gap-4 sm:grid-cols-2">
                    <a
                        v-for="c in channels"
                        :key="c.title"
                        :href="c.href"
                        :target="c.external ? '_blank' : undefined"
                        :rel="c.external ? 'noopener noreferrer' : undefined"
                        class="group rounded-2xl border border-line bg-surface p-5 transition-[border-color,transform] duration-150 hover:border-primary/30 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                    >
                        <component
                            :is="c.icon"
                            class="h-5 w-5 text-brand-ink"
                            aria-hidden="true"
                        />
                        <h2 class="mt-4 text-base font-semibold text-ink">{{ c.title }}</h2>
                        <p class="mt-2 text-sm leading-relaxed text-muted">{{ c.description }}</p>
                        <p class="mt-4 text-sm font-medium text-brand-ink group-hover:underline underline-offset-4">
                            {{ c.label }}
                        </p>
                    </a>
                </div>

                <div class="mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-6">
                    <h2 class="text-base font-semibold text-ink">Before contacting support</h2>
                    <ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                        <li>Include your app version, operating system, and what you expected to happen.</li>
                        <li>For sync issues, mention whether you use Beaver Sync, iCloud, Dropbox, or another folder sync.</li>
                        <li>For bugs, steps to reproduce help us fix the issue faster.</li>
                    </ul>
                </div>
            </div>
        </section>
    </div>
</template>
