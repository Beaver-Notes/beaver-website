<template>
    <div
        class="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4 p-4 max-w-6xl mx-auto"
    >
        <!-- Item 1: Large vertical box -->
        <div
            class="md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-2xl flex justify-center"
        >
            <ui-tabs :cards="cards1" />
        </div>

        <!-- Item 2 -->
        <div
            class="md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-2xl flex flex-col"
        >
            <div>
                <ui-card
                    padding="p-4"
                    class="command-prompt w-full max-w-lg mx-auto shadow-xl m-4 rounded-2xl"
                >
                    <!-- Search Bar -->
                    <div
                        class="flex border-b dark:border-b-neutral-600 pb-4 mb-4"
                    >
                        <RiSearch2Line
                            class="w-6 h-6 mr-3 text-neutral-600 dark:text-neutral-300"
                        />
                        <input
                            v-model="searchQuery"
                            @input="onInputChange"
                            class="w-full bg-transparent outline-none text-neutral-800 dark:text-white dark:text-neutral-200"
                            placeholder="Search files or type '>' to show commands"
                        />
                    </div>

                    <!-- List -->
                    <ui-list
                        class="max-h-80 overflow-auto space-y-1 scroll command-scroll"
                    >
                        <ui-list-item
                            v-for="(item, index) in filteredItems"
                            :key="item.id"
                            :active="index === state.selectedIndex"
                            :class="[
                                'cursor-pointer flex items-start justify-between p-2 rounded-md transition',
                                'hover:text-amber-400 hover:bg-amber-400/10 dark:hover:bg-amber-400/10',
                                index === state.selectedIndex
                                    ? 'bg-amber-400/10 dark:bg-amber-400/10'
                                    : '',
                            ]"
                        >
                            <div class="w-full">
                                <template v-if="isCommandMode">
                                    <p
                                        class="text-sm flex items-center"
                                        :class="
                                            index === state.selectedIndex
                                                ? 'text-amber-400'
                                                : ''
                                        "
                                    >
                                        <span class="mr-2 text-lg"></span>
                                        {{ item.title }}
                                    </p>
                                </template>
                                <template v-else>
                                    <p
                                        class="flex justify-between text-sm font-medium"
                                        :class="
                                            index === state.selectedIndex
                                                ? 'text-amber-400'
                                                : 'text-neutral-800 dark:text-white dark:text-neutral-200'
                                        "
                                    >
                                        <span>{{
                                            item.title ||
                                            translations.commandprompt
                                                .untitlednote
                                        }}</span>
                                        <span
                                            class="text-xs"
                                            :class="
                                                index === state.selectedIndex
                                                    ? 'text-amber-400'
                                                    : 'text-neutral-500 dark:text-neutral-300'
                                            "
                                        >
                                            {{ formatDate(item.updatedAt) }}
                                        </span>
                                    </p>
                                    <p
                                        v-if="!item.isLocked"
                                        class="text-xs truncate text-left"
                                        :class="
                                            index === state.selectedIndex
                                                ? 'text-amber-400'
                                                : 'text-neutral-500 dark:text-neutral-300'
                                        "
                                    >
                                        {{ item.content }}
                                    </p>
                                </template>
                            </div>
                        </ui-list-item>
                    </ui-list>
                </ui-card>
            </div>
            <p
                class="text-3xl font-bold py-2 text-left text-neutral-800 dark:text-white"
                style="letter-spacing: -0.01em"
            >
                Command Prompt
            </p>
            <p class="text-neutral-700 dark:text-neutral-100 text-left mb-4">
                Everything, one keystroke away. Jump to any note or setting
                without lifting your hands off the keyboard.
            </p>
        </div>

        <!-- Item 4 -->
        <div
            class="md:col-span-1 shadow border dark:border-neutral-600 p-4 rounded-2xl"
        >
            <div class="flex justify-start items-center">
                <p
                    class="text-3xl font-bold py-2 text-left text-neutral-800 dark:text-white"
                    style="letter-spacing: -0.01em"
                >
                    Share
                </p>
            </div>
            <p class="text-neutral-700 dark:text-neutral-100 text-left mb-4">
                Take it with you. Export to Markdown, PDF, or HTML, your
                notes were never meant to stay trapped.
            </p>
            <div
                ref="container"
                class="flex items-center text-neutral-600 dark:text-[color:var(--selected-dark-text)] dark:text-neutral-50 overflow-x-auto sm:overflow-x-hidden scroll border-b dark:border-neutral-600 z-20 w-full top-0 mb-4"
            >
                <!-- Main Buttons -->
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiMicLine
                        class="w-6 h-6 text-neutral-800 dark:text-white"
                    />
                </button>
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiLink class="w-6 h-6 text-neutral-800 dark:text-white" />
                </button>
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiFile2Line
                        class="w-6 h-6 text-neutral-800 dark:text-white"
                    />
                </button>
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiTableLine
                        class="w-6 h-6 text-neutral-800 dark:text-white"
                    />
                </button>
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiMoreFill
                        class="w-6 h-6 text-neutral-800 dark:text-white"
                    />
                </button>

                <!-- Divider -->
                <hr class="border dark:border-neutral-600 h-6 mx-2" />

                <!-- Popover -->
                <ui-popover>
                    <template #trigger>
                        <button class="p-1 transition hoverable rounded-2xl">
                            <RiShare2Line
                                class="w-6 h-6 text-neutral-800 dark:text-white"
                            />
                        </button>
                    </template>
                    <button
                        v-for="action in share"
                        :key="action.name"
                        class="flex items-center p-2 rounded-2xl text-black dark:text-[color:var(--selected-dark-text)] cursor-pointer hover:bg-neutral-100 dark:hover:bg-[#353333] transition duration-200"
                    >
                        <component
                            :is="action.icon"
                            class="w-6 h-6 text-neutral-800 dark:text-white"
                            aria-hidden="true"
                        />
                        <div
                            class="text-left overflow-hidden text-ellipsis whitespace-nowrap"
                        >
                            <p
                                class="font-medium text-neutral-800 dark:text-white dark:text-[color:var(--selected-dark-text)] pl-2"
                            >
                                {{ action.title }}
                            </p>
                        </div>
                    </button>
                </ui-popover>

                <!-- Divider -->
                <hr class="border dark:border-neutral-600 h-6 mx-2" />

                <!-- Final Button -->
                <button class="p-1 transition hoverable rounded-2xl">
                    <RiArticleLine
                        class="w-6 h-6 text-neutral-800 dark:text-white"
                    />
                </button>
            </div>

            <div
                contenteditable="true"
                class="prose prose-sm max-w-none outline-none text-neutral-800 dark:text-white font-sans text-left"
            >
                <h1 class="text-lg font-semibold mb-2">Butterfly Life Cycle</h1>
                <p class="mb-2">
                    This note outlines the four major stages in a butterfly’s
                    life. It begins with the egg, followed by the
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
        </div>

        <!-- Item 5 -->
        <div
            class="md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-2xl flex items-center justify-center"
        >
            <ui-tabs :cards="media" />
        </div>

        <!-- Item 6 -->
        <div
            class="md:col-span-1 shadow border dark:border-neutral-600 p-4 rounded-2xl flex flex-col items-start space-y-4"
        >
            <p
                class="text-3xl font-bold text-left text-neutral-800 dark:text-white"
                style="letter-spacing: -0.01em"
            >
                Sync
            </p>

            <p class="text-neutral-700 dark:text-neutral-100 text-left">
                Sync on your terms. Bring your own cloud for free today, or
                let Beaver Sync host it for you — encrypted so even we can't
                read your notes.
            </p>

            <div class="flex items-center justify-center w-full">
                <Sync />
            </div>
        </div>

        <!-- Item 7 -->
        <div
            class="md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-2xl flex flex-col items-star"
        >
            <p
                class="text-3xl font-bold text-left text-neutral-800 dark:text-white"
                style="letter-spacing: -0.01em"
            >
                Drawing
            </p>

            <p class="text-neutral-700 dark:text-neutral-100 text-left mb-4">
                Sketch it out. Add drawings and handwritten notes right
                inside the page, they travel with it wherever it goes.
            </p>
            <DrawingDemo />
        </div>

        <div
            class="md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-2xl flex items-center justify-center"
        >
            <ui-tabs :cards="stem" />
        </div>
    </div>
</template>

<script setup>
import {
    RiSearch2Line,
    RiShare2Line,
    RiFileTextFill,
    RiPagesLine,
    RiArticleLine,
    RiMarkdownLine,
    RiMoreFill,
    RiTableLine,
    RiFile2Line,
    RiLink,
    RiMicLine,
} from "@remixicon/vue";
import CardContent1 from "./cards/note-link.vue";
import CardContent2 from "./cards/labels.vue";
import { ref, computed, reactive } from "vue";
import Files from "./cards/files.vue";
import Image from "./cards/image.vue";
import Audio from "./cards/audio.vue";
import Math from "./cards/math.vue";
import Code from "./cards/code.vue";
import Mermaid from "./cards/mermaid.vue";
import Sync from "./cards/sync.vue";
import DrawingDemo from "./cards/paper/DrawingDemo.vue";

const searchQuery = ref("");
const state = reactive({ selectedIndex: 0 });

const notes = [
    {
        id: "1",
        title: "Shopping List",
        content: "Milk, Eggs, Bread",
        updatedAt: new Date(),
    },
    {
        id: "2",
        title: "Work Notes",
        content: "Project kickoff tomorrow",
        updatedAt: new Date(),
    },
];
const commands = [
    { id: "cmd-1", title: "Create New Note", action: "createNote" },
    { id: "cmd-2", title: "Open Settings", action: "openSettings" },
    { id: "cmd-3", title: "Toggle Dark Mode", action: "toggleTheme" },
];

const isCommandMode = computed(() => searchQuery.value.trim().startsWith(">"));

const filteredItems = computed(() => {
    const query = searchQuery.value.replace(/^>/, "").toLowerCase();
    return isCommandMode.value
        ? commands.filter((c) => c.title.toLowerCase().includes(query))
        : notes.filter(
              (n) =>
                  n.title.toLowerCase().includes(query) ||
                  n.content.toLowerCase().includes(query),
          );
});

const onInputChange = () => {
    state.selectedIndex = 0; // Reset index
};

function formatDate(date) {
    return new Date(date).toLocaleDateString();
}

const share = computed(() => {
    return [
        {
            name: "Bea",
            title: "BEA",
            icon: RiFileTextFill,
        },
        {
            name: "html",
            title: "HTML",
            icon: RiPagesLine,
        },
        {
            name: "pdf",
            title: "PDF",
            icon: RiArticleLine,
        },
        {
            name: "markdown",
            title: "MD",
            icon: RiMarkdownLine,
        },
    ];
});

const cards1 = [
    {
        id: 1,
        label: "Link Notes",
        content: CardContent1,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Note Linking",
        description:
            "Connect the dots, literally. Link ideas together and watch your notes turn into a map of your thinking.",
    },
    {
        id: 2,
        label: "Labels",
        content: CardContent2,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Labels",
        description:
            "Tag it, find it. Labels are getting a redesign for deeper customization, more color, more control.",
    },
];

const stem = [
    {
        id: 1,
        label: "Math",
        content: Math,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Math",
        description:
            "Speak fluent math. Type LaTeX and watch equations render instantly, clean and readable.",
    },
    {
        id: 2,
        label: "Code",
        content: Code,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Code",
        description:
            "Code that reads like code. Syntax-highlighted snippets, right where you're already writing.",
    },
    {
        id: 3,
        label: "Diagram",
        content: Mermaid,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Diagram",
        description:
            "Draw with words. Type Mermaid syntax and get flowcharts, timelines, and diagrams instantly.",
    },
];

const media = [
    {
        id: 1,
        label: "Files",
        content: Files,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Files",
        description:
            "One place for everything. Drop in PDFs, slides, and documents so nothing gets lost in another app.",
    },
    {
        id: 2,
        label: "Images",
        content: Image,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Images",
        description:
            "Images, done right. Drop them in and resize them, exactly as easy as it should be.",
    },
    {
        id: 3,
        label: "Audio",
        content: Audio,
        bg: "bg-white dark:bg-neutral-900",
        highlightBg: "bg-amber-400",
        title: "Audio",
        description:
            "Capture the moment. Record a lecture or a voice memo, and keep it attached to the note it belongs to.",
    },
];
</script>
