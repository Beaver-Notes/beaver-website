<script setup>
// Bento of the editor's blocks. Every tile shows a real block on a note
// "sheet" that peeks up from the bottom of the card.
import {
    RiTaskLine,
    RiLinksLine,
    RiFunctionLine,
    RiCodeSSlashLine,
    RiFlowChart,
    RiPriceTag3Line,
    RiAttachment2,
    RiMicLine,
} from "@remixicon/vue";
import NoteLink from "./cards/note-link.vue";
import Labels from "./cards/labels.vue";
import MathCard from "./cards/math.vue";
import CodeCard from "./cards/code.vue";
import Mermaid from "./cards/mermaid.vue";
import Files from "./cards/files.vue";
import Audio from "./cards/audio.vue";
import Tasks from "./cards/tasks.vue";

// `span` is the lg column span out of 6. `h` is the visible height of the sheet.
const tiles = [
    { id: "tasks", icon: RiTaskLine, name: "Tasks", text: "Track checklists and to-dos right inside your notes.", demo: Tasks, span: "lg:col-span-2", h: "h-[19rem]" },
    { id: "link", icon: RiLinksLine, name: "Link notes", text: "Type @@ to connect one note to another.", demo: NoteLink, span: "lg:col-span-2", h: "h-[19rem]" },
    { id: "math", icon: RiFunctionLine, name: "Math", text: "LaTeX, typeset as you go.", demo: MathCard, span: "lg:col-span-2", h: "h-[19rem]" },
    { id: "code", icon: RiCodeSSlashLine, name: "Code", text: "Syntax-highlighted blocks with line numbers.", demo: CodeCard, span: "lg:col-span-3", h: "h-[17rem]" },
    { id: "diagram", icon: RiFlowChart, name: "Diagrams", text: "Describe a flow in Mermaid and it renders in the note.", demo: Mermaid, span: "lg:col-span-3", h: "h-[17rem]" },
    { id: "labels", icon: RiPriceTag3Line, name: "Labels and folders", text: "Sort notes your way: labels for topics, folders for projects.", demo: Labels, span: "lg:col-span-2", h: "h-[14rem]" },
    { id: "files", icon: RiAttachment2, name: "Files", text: "Attach PDFs and keep them next to the words that explain them.", demo: Files, span: "lg:col-span-2", h: "h-[14rem]" },
    { id: "audio", icon: RiMicLine, name: "Audio notes", text: "Record a voice note straight into the page.", demo: Audio, span: "lg:col-span-2", h: "h-[14rem]" },
];
</script>

<template>
    <div class="grid gap-4 lg:grid-cols-6">
        <article
            v-for="t in tiles"
            :key="t.id"
            class="group flex flex-col overflow-hidden rounded-2xl border bg-neutral-50 transition-shadow duration-300 hover:shadow-app dark:bg-neutral-900"
            :class="t.span"
        >
            <div class="p-5 pb-4 sm:p-6 sm:pb-4">
                <span class="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                    <component :is="t.icon" class="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <h3 class="mt-4 text-lg font-semibold tracking-tight text-ink">{{ t.name }}</h3>
                <p class="body mt-1 max-w-md !text-sm">{{ t.text }}</p>
            </div>

            <!-- The sheet -->
            <div class="relative mx-4 mt-auto overflow-hidden sm:mx-6" :class="t.h">
                <div class="h-full overflow-hidden rounded-t-xl border border-b-0 bg-white p-4 shadow-sm dark:bg-neutral-950">
                    <component :is="t.demo" />
                </div>
                <div
                    class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-neutral-50 dark:to-neutral-900"
                    aria-hidden="true"
                />
            </div>
        </article>
    </div>
</template>
