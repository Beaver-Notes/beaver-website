<script setup>
import { RiAddLine } from "@remixicon/vue";

const faqItems = [
    {
        question: "Is Beaver Notes really free?",
        answer: "Yes. The app, every editing feature, encryption, import and export have no paywall and no trial clock. The only paid part is optional: Beaver Sync, for people who want hosted sync, version history and shared workspaces instead of managing sync themselves.",
    },
    {
        question: "Do I need an account?",
        answer: "No. Beaver runs without an account or a sign-up wall, and your notes stay on your device unless you turn on sync. You only need an account for Beaver Sync.",
    },
    {
        question: "Can you read my notes if I use Beaver Sync?",
        answer: "No. Notes are encrypted on your device before they are uploaded, so our servers only ever hold data we can't decrypt. That is what zero-knowledge means. Sync uses ML-KEM-768 with AES-256-GCM.",
    },
    {
        question: "What if I forget my passphrase?",
        answer: "When you set up encryption, Beaver gives you a 256-bit recovery code. Keep it somewhere safe. Without your passphrase or the recovery code, nobody, including us, can open your notes. That is the point of the design, and it also means recovery is up to you.",
    },
    {
        question: "How do I get my notes onto more than one device?",
        answer: "There are two ways. Point Beaver at a folder in iCloud, Dropbox, OneDrive or on a NAS, and it syncs there for free with no account. Or use Beaver Sync if you also want version history and real-time collaboration.",
    },
    {
        question: "Can I move my notes in from another app?",
        answer: "Yes. Beaver imports from Notion, Obsidian, Evernote, Apple Notes, Bear, Simplenote and plain Markdown folders. If you are upgrading from an older Beaver install, migrating is one click.",
    },
    {
        question: "What happens to my notes if I stop using Beaver?",
        answer: "You can export everything at any time as Markdown, HTML or a full backup. Nothing is locked in.",
    },
    {
        question: "Is it fully open source?",
        answer: "Yes, under the MIT license, including the encryption code. It isn't open core. You can read it, build it yourself or audit it.",
    },
    {
        question: "How is the encryption set up?",
        answer: "Notes, folders, labels and attachments are encrypted at rest on your device with AES-256-GCM and XChaCha20-Poly1305. Your passphrase is stretched with Argon2id. The scheme is documented, not just claimed, and security reports get a response within 72 hours.",
    },
    {
        question: "Does it work offline?",
        answer: "Completely. Beaver is local-first: your notes live on your device, so there is nothing to wait for when you lose your connection.",
    },
    {
        question: "Can I use Beaver with a team?",
        answer: "Yes. Shared notes, team workspaces with permissions and real-time editing come with Beaver Sync.",
    },
];
</script>

<template>
    <div class="wrap section">
        <div class="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
                <h2 class="h2">Questions, answered.</h2>
                <p class="lead mt-4 max-w-sm">
                    Can't find yours? Ask in the
                    <a
                        href="https://www.reddit.com/r/BeaverNotes/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-ink underline underline-offset-4"
                        >community</a
                    >.
                </p>
            </div>
            <div class="border-t border-line">
                <details
                    v-for="item in faqItems"
                    :key="item.question"
                    class="group border-b border-line"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-ink [&::-webkit-details-marker]:hidden"
                    >
                        {{ item.question }}
                        <RiAddLine
                            class="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45"
                            aria-hidden="true"
                        />
                    </summary>
                    <p class="body -mt-1 max-w-2xl pb-6">{{ item.answer }}</p>
                </details>
            </div>
        </div>
    </div>
</template>
