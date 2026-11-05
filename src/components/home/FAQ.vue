<template>
    <div
        class="w-full max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto"
    >
        <!-- Title Block -->
        <div class="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
            <h2
                class="text-2xl font-bold md:text-4xl md:leading-tight text-zinc-900 dark:text-white"
            >
                Your questions, answered
            </h2>
            <p class="mt-1 text-zinc-600 dark:text-zinc-400">
                Answers to the most frequently asked questions.
            </p>
        </div>

        <!-- Accordion Stack -->
        <div class="max-w-2xl mx-auto">
            <div class="flex flex-col gap-y-2">
                <div
                    v-for="(item, index) in faqItems"
                    :key="index"
                    class="rounded-xl p-6 transition-colors duration-300 ease-in-out"
                    :class="[
                        openIndex === index
                            ? 'bg-amber-400/10 dark:bg-amber-400/15'
                            : 'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
                    ]"
                >
                    <button
                        type="button"
                        :id="`faq-heading-${index}`"
                        class="group w-full text-start flex items-center justify-between gap-x-3 text-lg font-semibold text-zinc-800 hover:text-amber-500 focus:outline-none focus:text-amber-500 dark:text-zinc-200 transition-colors duration-200"
                        :aria-expanded="openIndex === index"
                        :aria-controls="`faq-collapse-${index}`"
                        @click="toggleItem(index)"
                    >
                        <span
                            class="transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                            {{ item.question }}
                        </span>

                        <!-- Animated Chevron Icon -->
                        <svg
                            class="size-5 shrink-0 transition-transform duration-300 ease-out"
                            :class="[
                                openIndex === index
                                    ? 'rotate-180 text-amber-500'
                                    : 'rotate-0 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-500 dark:group-hover:text-amber-500',
                            ]"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>

                    <!-- Smooth Height Collapse/Expand Transition -->
                    <Transition
                        name="accordion"
                        @before-enter="beforeEnter"
                        @enter="enter"
                        @after-enter="afterEnter"
                        @before-leave="beforeLeave"
                        @leave="leave"
                    >
                        <div
                            v-show="openIndex === index"
                            :id="`faq-collapse-${index}`"
                            role="region"
                            :aria-labelledby="`faq-heading-${index}`"
                            class="overflow-hidden"
                        >
                            <p
                                class="pt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed"
                            >
                                {{ item.answer }}
                            </p>
                        </div>
                    </Transition>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const openIndex = ref(0);

const toggleItem = (index) => {
    openIndex.value = openIndex.value === index ? null : index;
};

// JavaScript hooks for exact pixel-height animation transitions
const beforeEnter = (el) => {
    el.style.height = "0px";
    el.style.opacity = "0";
};

const enter = (el) => {
    el.style.transition =
        "height 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 250ms ease-out";
    el.style.height = el.scrollHeight + "px";
    el.style.opacity = "1";
};

const afterEnter = (el) => {
    el.style.height = "auto";
};

const beforeLeave = (el) => {
    el.style.height = el.scrollHeight + "px";
    el.style.opacity = "1";
};

const leave = (el) => {
    // Force repaint
    el.offsetHeight;
    el.style.transition =
        "height 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms ease-in";
    el.style.height = "0px";
    el.style.opacity = "0";
};

const faqItems = [
    {
        question: "Is Beaver Notes actually free?",
        answer: "Yes, both in terms of price and freedom. The core app, every editing feature, encryption, import and export, has no paywall and no trial clock. What's paid is optional: Beaver Sync, for people who want hosted cross-device sync and collaboration instead of managing it themselves and teams who want to work on the same workspace",
    },
    {
        question: "Do I need an account to use it?",
        answer: "No. Beaver Notes runs with no account and no signup wall. Notes stay on your device unless you turn on sync yourself. You do need an account for Beaver Sync.",
    },
    {
        question: "What happens to my notes if I stop using Beaver Notes?",
        answer: "Notes are stored as encrypted files on your own machine. You can export everything, Markdown, HTML, or a full backup, any time,",
    },
    {
        question: "Is my data really encrypted?",
        answer: "Everything is encrypted at rest on your device, notes, folders, labels, attachments, using AES-256-GCM and XChaCha20-Poly1305, with your passphrase run through Argon2id",
    },
    {
        question: "What if I forget my passphrase?",
        answer: "There's a 256-bit recovery code generated for exactly this. Keep it somewhere safe when you set up encryption, without either the passphrase or the recovery code, no one (including us) can get into your notes, which is the point of zero-knowledge design, but it does mean recovery is on you.",
    },
    {
        question: "How do I get my notes onto more than one device?",
        answer: "Two ways. Point Beaver at a folder you already have like iCloud, Dropbox, OneDrive or a NAS and it syncs there for free, encrypted, no account needed. Or use Beaver Sync, the hosted option, if you want history and collaboration across devices.",
    },
    {
        question:
            "Can I move my notes in from Notion, Obsidian, Evernote, or Apple Notes?",
        answer: "Yes, direct import for all of those, plus Bear, Simplenote, and plain Markdown folders. If you're upgrading from an older Beaver Notes install, that's a one-click migration too.",
    },
    {
        question: 'Is it actually open source, or "open core"?',
        answer: "Fully open source, MIT-licensed. The entire app, including the encryption implementation is public, read it yourself, or take the word of the people who already have.",
    },
    {
        question: "Does it work offline?",
        answer: "Yes, completely. It's local-first, not offline-capable-as-a-fallback, your notes were never anywhere but your device to begin with, so there's no syncing-up delay when you reconnect unless you've turned on sync.",
    },
    {
        question: "Can I use Beaver Notes with a team?",
        answer: "Team workspaces, shared notes, and real-time collaboration are built into Beaver Sync, for when you're ready to work with other people instead of just yourself.",
    },
    {
        question: "Why should I trust an indie app's encryption claims?",
        answer: "Don't take our word for it, that's what \"open source\" is for. The full encryption implementation is public. Security issues get a response within 72 hours, and the scheme (AES-256-GCM, XChaCha20-Poly1305, Argon2id, ML-KEM for collaboration) is documented, not just claimed.",
    },
];
</script>
