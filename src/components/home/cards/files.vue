<template>
    <div
        contenteditable="true"
        class="prose prose-sm max-w-none outline-none text-neutral-800 dark:text-white font-sans text-left"
    >
        <h1 class="text-lg font-semibold mb-2">Butterfly Life Cycle</h1>
        <p class="mb-2">
            This note outlines the four major stages in a butterfly’s life. It
            begins with the egg, followed by the
            <mark
                class="bg-yellow-200/60 dark:bg-yellow-300/30 dark:text-[color:var(--selected-dark-text)]"
                >larva (caterpillar)</mark
            >, which grows rapidly before entering the
            <mark
                class="bg-green-200/50 dark:bg-green-300/30 dark:text-[color:var(--selected-dark-text)]"
                >pupa (chrysalis)</mark
            >
            stage.
        </p>
    </div>
    <div class="w-full flex justify-center">
        <!-- Mirrors FileEmbedComponent: icon box + kind/size + open/download -->
        <div
            class="bg-neutral-50 dark:bg-neutral-900 border p-3 rounded-xl flex items-center gap-3 w-full"
        >
            <div
                class="w-12 h-12 shrink-0 rounded-xl overflow-hidden flex items-center justify-center bg-neutral-100 dark:bg-neutral-800"
            >
                <RiFileLine class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
            </div>
            <div class="flex-1 min-w-0 text-left">
                <div class="text-sm font-medium truncate">Butterfly Life Cycle.pdf</div>
                <div class="flex flex-row gap-2">
                    <div class="text-xs text-neutral-500 dark:text-neutral-400 truncate">PDF document</div>
                    <div class="text-xs text-neutral-400 dark:text-neutral-500">2.4 MB</div>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <button class="bg-input p-1 px-3 rounded-xl outline-none" aria-label="Download file">
                    <RiDownloadLine class="w-6 h-6" />
                </button>
                <button class="bg-input p-1 px-3 rounded-xl outline-none" aria-label="Open file">
                    <RiEyeLine class="w-6 h-6" />
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { RiDownloadLine, RiEyeLine, RiFileLine } from "@remixicon/vue";
</script>
