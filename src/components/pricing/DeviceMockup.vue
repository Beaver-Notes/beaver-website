<script setup>
import { ref, onMounted } from "vue";
import {
    RiSideBarLine,
    RiAddFill,
    RiFolderAddLine,
    RiBookletLine,
    RiArchiveDrawerLine,
    RiArticleLine,
    RiFolder5Fill,
    RiLoopRightLine,
    RiMoonLine,
    RiSunLine,
    RiSettingsLine,
    RiArrowGoBackLine,
    RiArrowGoForwardLine,
    RiShare2Line,
    RiSearchLine,
    RiEqualizer3Line,
    RiArrowLeftLine,
    RiAddLine,
    RiBold,
    RiItalic,
    RiListOrdered,
    RiDoubleQuotesR,
    RiCodeBoxLine,
    RiLink,
    RiImageLine,
    RiDeleteBin6Line,
    RiSettings3Line,
    RiWifiLine,
    RiBatteryFill,
} from "@remixicon/vue";
const collapsed = ref(false);
const isDark = ref(false);

function toggleCollapsed() {
    collapsed.value = !collapsed.value;
}

function toggleDarkMode() {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        isDark.value = false;
        localStorage.setItem("theme", "light");
    } else {
        html.classList.add("dark");
        isDark.value = true;
        localStorage.setItem("theme", "dark");
    }
}

onMounted(() => {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;

    if (savedTheme) {
        isDark.value = savedTheme === "dark";
    } else {
        isDark.value = systemPrefersDark;
    }

    window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
            if (!localStorage.getItem("theme")) {
                isDark.value = e.matches;
            }
        });
});
</script>

<template>
    <div class="relative w-full max-w-6xl mx-auto">
        <!-- Desktop mockup -->
        <div
            class="hidden sm:block relative rounded-xl overflow-hidden shadow-2xl ring-1 ring-neutral-900/10 dark:ring-neutral-100/10"
        >
            <!-- macOS titlebar -->
            <div
                class="flex items-center px-2 h-8 bg-white dark:bg-neutral-900 border-b border-neutral-200/40 dark:border-neutral-700/40 select-none"
            >
                <div class="flex items-center gap-1.5">
                    <div class="w-3 h-3 rounded-full bg-red-500" />
                    <div class="w-3 h-3 rounded-full bg-amber-400" />
                    <div class="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div class="flex-1 text-center">
                    <span
                        class="text-xs font-semibold text-neutral-500 dark:text-neutral-400"
                        >Beaver Notes</span
                    >
                </div>
            </div>

            <!-- App UI -->
            <div
                class="flex bg-white dark:bg-neutral-900 overflow-hidden"
                style="height: 720px"
            >
                <!-- Sidebar — collapsible matching AppSidebar.vue -->
                <aside
                    class="flex flex-col h-full shrink-0 no-print bg-white dark:bg-neutral-900 border-r border-neutral-200/40 dark:border-neutral-800/40 select-none transition-all duration-200 ease-in-out sidebar-transition"
                    :class="collapsed ? 'w-16' : 'w-64'"
                >
                    <!-- Collapse button -->
                    <div
                        class="pt-5 px-3 mb-3 shrink-0 flex"
                        :class="collapsed ? 'justify-center' : 'justify-end'"
                    >
                        <button
                            class="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
                            @click="toggleCollapsed"
                        >
                            <RiSideBarLine class="w-5 h-5" />
                        </button>
                    </div>

                    <!-- New Note button -->
                    <div
                        class="px-3 mb-4 shrink-0"
                        :class="collapsed ? 'flex justify-center' : ''"
                    >
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] text-white bg-primary dark:bg-primary/50 hover:bg-primary/90 dark:hover:bg-primary/60 rounded-xl flex items-center justify-center overflow-hidden"
                            :class="
                                collapsed
                                    ? 'p-0 w-9 h-9'
                                    : 'px-4 gap-2 h-10 w-full'
                            "
                        >
                            <RiAddFill class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="text-sm font-medium whitespace-nowrap truncate"
                                >New Note</span
                            >
                        </div>
                    </div>

                    <!-- New Folder button -->
                    <div
                        class="px-3 mb-4"
                        :class="collapsed ? 'flex justify-center' : ''"
                    >
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl flex items-center h-9 overflow-hidden text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                            :class="
                                collapsed
                                    ? 'justify-center w-9'
                                    : 'w-full px-3 gap-3'
                            "
                        >
                            <RiFolderAddLine class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="text-sm font-medium whitespace-nowrap truncate"
                                >New Folder</span
                            >
                        </div>
                    </div>

                    <!-- Navigation -->
                    <nav class="flex flex-col gap-1 px-3 shrink-0 relative">
                        <div
                            class="absolute left-0 w-1 bg-primary rounded-r-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style="top: 0; height: 36px"
                        />
                        <!-- All Notes (active) -->
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl flex items-center h-9 overflow-hidden text-primary bg-primary/10"
                            :class="
                                collapsed
                                    ? 'justify-center w-9'
                                    : 'w-full px-3 gap-3'
                            "
                        >
                            <RiBookletLine class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="text-sm font-medium whitespace-nowrap truncate"
                                >All Notes</span
                            >
                        </div>
                        <!-- Archive (inactive) -->
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl flex items-center h-9 overflow-hidden text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                            :class="
                                collapsed
                                    ? 'justify-center w-9'
                                    : 'w-full px-3 gap-3'
                            "
                        >
                            <RiArchiveDrawerLine class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="text-sm font-medium whitespace-nowrap truncate"
                                >Archive</span
                            >
                        </div>
                    </nav>

                    <!-- Recent section -->
                    <div
                        v-show="!collapsed"
                        class="mt-6 px-3 flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col border-t border-neutral-200/40 dark:border-neutral-800/40 pt-3"
                    >
                        <div
                            class="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2 px-3 select-none shrink-0"
                        >
                            Recent
                        </div>
                        <div class="flex flex-col gap-0.5">
                            <div
                                v-for="item in [
                                    {
                                        title: 'Meeting Notes',
                                        time: '2h ago',
                                        icon: 'article',
                                    },
                                    {
                                        title: 'Project Ideas',
                                        time: '5h ago',
                                        icon: 'article',
                                    },
                                    {
                                        title: 'Research',
                                        time: '1d ago',
                                        icon: 'folder',
                                    },
                                    {
                                        title: 'Todo List',
                                        time: '2d ago',
                                        icon: 'article',
                                    },
                                ]"
                                :key="item.title"
                                class="flex items-center gap-2 w-full min-w-0 px-3 py-1.5 rounded-xl text-left group"
                            >
                                <RiArticleLine
                                    v-if="item.icon === 'article'"
                                    class="w-3.5 h-3.5 text-neutral-400 shrink-0"
                                />
                                <RiFolder5Fill
                                    v-else
                                    class="w-3.5 h-3.5 text-neutral-400 shrink-0"
                                />
                                <span
                                    class="text-sm truncate flex-1 min-w-0 text-neutral-600 dark:text-neutral-400"
                                    >{{ item.title }}</span
                                >
                                <span
                                    class="text-[11px] text-neutral-400 dark:text-neutral-500 shrink-0 tabular-nums"
                                    >{{ item.time }}</span
                                >
                            </div>
                        </div>
                    </div>

                    <!-- Collapsed spacer (fills space when collapsed) -->
                    <div v-show="collapsed" class="flex-grow" />

                    <!-- Footer -->
                    <div
                        class="flex flex-col items-center gap-1 px-3 pb-4 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50 shrink-0 relative"
                    >
                        <!-- Sync -->
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 flex items-center h-9 text-neutral-500 dark:text-neutral-400 overflow-hidden"
                            :class="
                                collapsed ? 'justify-center w-9' : 'w-full px-3'
                            "
                        >
                            <RiLoopRightLine class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="ml-3 text-sm text-neutral-600 dark:text-neutral-400 whitespace-nowrap truncate"
                                >Sync</span
                            >
                        </div>
                        <!-- Dark mode toggle -->
                        <button
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 flex items-center h-9 text-neutral-500 dark:text-neutral-400 overflow-hidden cursor-pointer"
                            :class="[
                                collapsed
                                    ? 'justify-center w-9'
                                    : 'w-full px-3',
                                isDark ? 'text-primary' : '',
                            ]"
                            @click="toggleDarkMode"
                        >
                            <RiSunLine v-if="isDark" class="w-5 h-5 shrink-0" />
                            <RiMoonLine v-else class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="ml-3 text-sm text-neutral-600 dark:text-neutral-400 whitespace-nowrap truncate"
                                >{{ isDark ? "Light" : "Dark" }}</span
                            >
                        </button>
                        <!-- Settings -->
                        <div
                            class="transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 flex items-center h-9 text-neutral-500 dark:text-neutral-400 overflow-hidden"
                            :class="
                                collapsed ? 'justify-center w-9' : 'w-full px-3'
                            "
                        >
                            <RiSettingsLine class="w-5 h-5 shrink-0" />
                            <span
                                v-show="!collapsed"
                                class="ml-3 text-sm text-neutral-600 dark:text-neutral-400 whitespace-nowrap truncate"
                                >Settings</span
                            >
                        </div>
                    </div>
                </aside>

                <!-- Main content area -->
                <main
                    class="flex-1 min-w-0 flex flex-col bg-white dark:bg-neutral-900"
                >
                    <!-- NoteActions toolbar (desktop) -->
                    <div
                        class="bg-white dark:bg-neutral-800 border overflow-x-auto no-scrollbar z-5 top-4 right-4 w-fit p-1 sticky self-end rounded-xl shadow-sm no-print max-w-content mr-4 mt-3"
                    >
                        <div
                            class="w-full h-full flex items-center justify-between gap-0.5"
                        >
                            <!-- Undo -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiArrowGoBackLine class="w-5 h-5" />
                            </div>
                            <!-- Redo -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiArrowGoForwardLine class="w-5 h-5" />
                            </div>
                            <hr
                                class="border-r mx-1 h-6 border-neutral-200 dark:border-neutral-700"
                            />
                            <!-- Share -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiShare2Line class="w-5 h-5" />
                            </div>
                            <!-- Reader Mode (active) -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiArticleLine class="w-5 h-5" />
                            </div>
                            <!-- Search -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiSearchLine class="w-5 h-5" />
                            </div>
                            <!-- Note actions (equalizer) -->
                            <div
                                class="h-8 px-1 rounded-xl flex items-center text-neutral-500 dark:text-neutral-400"
                            >
                                <RiEqualizer3Line class="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    <!-- Editor container (scrollable, no scrollbar) -->
                    <div
                        class="editor note-editor-page self-center w-full px-12 lg:px-0 pt-6 pb-6 flex-1 overflow-y-auto min-h-0 no-scrollbar"
                        style="max-width: 54rem; width: 100%"
                    >
                        <!-- Title (contenteditable) -->
                        <div
                            contenteditable="true"
                            class="text-3xl outline-none block font-bold bg-transparent w-full mb-2 cursor-text text-neutral-900 dark:text-white"
                        >
                            BIO 201 - Apiculture lecture
                        </div>

                        <span
                            class="inline-flex max-w-full px-1.5 py-0.5 bg-primary/10 dark:bg-primary/10 rounded-xl text-xs text-primary"
                            >#biology</span
                        >

                        <!-- NoteEditor content (contenteditable prose) -->
                        <div
                            contenteditable="true"
                            class="note-editor__content prose prose-stone dark:text-neutral-100 max-w-none outline-none cursor-text text-sm leading-relaxed mt-4 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:mt-5 [&_h2]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-neutral-600 [&_blockquote]:dark:text-neutral-400 [&_kbd]:px-1.5 [&_kbd]:py-0.5 [&_kbd]:rounded [&_kbd]:bg-neutral-100 [&_kbd]:dark:bg-neutral-800 [&_kbd]:text-xs [&_kbd]:font-mono [&_kbd]:text-neutral-600 [&_kbd]:dark:text-neutral-400 [&_mark]:bg-[#E3B324]/30 [&_mark]:dark:bg-[#E3B324]/40 [&_mark]:rounded [&_mark]:text-inherit [&_img]:rounded-xl [&_img]:mx-auto"
                        >
                            <div class="bn-image-node">
                                <div
                                    class="bn-image-frame has-explicit-width"
                                    style="width: 65%"
                                >
                                    <img
                                        src="https://images.pexels.com/photos/14287333/pexels-photo-14287333.jpeg"
                                        alt="Bee on a flower"
                                    />
                                </div>
                                <p
                                    class="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1 mb-0"
                                >
                                    Photo: Bee on flower (from Mason McCall on
                                    Pexels)
                                </p>
                            </div>

                            <p>
                                missed the first 5 min, need to get the slides
                                off canvas
                            </p>

                            <p>
                                There are three castes in a hive. the queen is
                                the only one who reproduces, she lays thousands
                                of eggs a day during peak season and can live
                                <mark>2-5 years</mark>, way longer than everyone
                                else, and workers feed her royal jelly her
                                entire life which is apparently why she lives so
                                long. workers are sterile females and make up
                                almost the whole colony, and their job changes
                                as they age, starting as a nurse feeding larvae,
                                then guard duty, then foraging once they're
                                older. drones are males and their only job is to
                                mate with the queen, after which they die
                                immediately. he mentioned they're haploid, only
                                have half the chromosomes, which I didn't fully
                                understand so need to ask about that. also
                                apparently the colony kicks the drones out
                                before winter if they haven't mated because they
                                can't afford to keep feeding them.
                            </p>

                            <p>
                                Life cycle is egg to larva to pupa to adult.
                                workers take about <mark>21 days</mark>, drones
                                24, queens are fastest at 16, which is why a
                                colony can replace a dead queen relatively
                                quickly. the difference in timing comes down to
                                diet, royal jelly vs regular food.
                            </p>

                            <div
                                class="w-full max-w-full overflow-x-auto no-scrollbar bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 border border-neutral-200 dark:border-neutral-700 min-h-20 my-4"
                            >
                                <div
                                    class="text-xs font-mono text-neutral-700 dark:text-neutral-300 leading-relaxed"
                                >
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <div
                                            class="px-3 py-1 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-center"
                                        >
                                            Egg
                                        </div>
                                        <div class="text-neutral-400">
                                            &#8595;
                                        </div>
                                        <div
                                            class="px-3 py-1 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-center"
                                        >
                                            Larva
                                        </div>
                                        <div class="text-neutral-400">
                                            &#8595;
                                        </div>
                                        <div
                                            class="px-3 py-1 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-center"
                                        >
                                            Pupa
                                        </div>
                                        <div class="text-neutral-400">
                                            &#8595;
                                        </div>
                                        <div
                                            class="px-3 py-1 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-center"
                                        >
                                            Adult
                                        </div>
                                        <div class="flex gap-4 mt-1">
                                            <div
                                                class="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-[10px]"
                                            >
                                                Queen (16 days)
                                            </div>
                                            <div
                                                class="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-[10px]"
                                            >
                                                Worker (21 days)
                                            </div>
                                            <div
                                                class="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400 text-[10px]"
                                            >
                                                Drone (24 days)
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p>
                                (Professor said twice that
                                <mark> this part will be on the test</mark>).
                                Bees pollinate around 75% of flowering plants
                                and about a third of the food crops we eat
                                depend on pollinators. His example was almonds,
                                which are basically 100% bee pollinated, so the
                                entire California almond industry trucks in
                                hives from all over the country every year just
                                for almond season. He also brought up colony
                                collapse disorder but said that's getting its
                                own lecture next week.
                            </p>

                            <p>
                                <mark
                                    >One worker bee only makes about a twelfth
                                    of a teaspoon</mark
                                >
                                of honey in its entire life, a pound of honey
                                represents around 2 million flowers visited, and
                                the colony flies a combined 55,000 miles or so
                                to produce that one pound, which is something
                                like twice around the earth.
                            </p>

                            <p>
                                Last topic was the waggle dance, which von
                                Frisch got a Nobel prize for figuring out. It
                                tells the hive where good food is, the angle of
                                the dance relative to straight up corresponds to
                                the angle to the sun, and how long the waggle
                                run lasts tells the others how far away the food
                                is. for food closer than about 100 meters they
                                do a different "round dance" instead, but I
                                didn't really catch how that one works so I need
                                to rewatch the recording around the 35 minute
                                mark.
                            </p>

                            <p
                                class="text-neutral-400 dark:text-neutral-500 text-sm"
                            >
                                midterm covers all of this plus ch 12. study
                                group thursday 6pm, library 2nd floor
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </div>

        <!-- Phone mockup — centered on mobile, positioned on the right on desktop -->
        <div
            class="relative sm:absolute sm:-bottom-6 sm:-right-8 mx-auto sm:mx-0 mt-8 sm:mt-0 w-64 sm:w-64 z-5 drop-shadow-2xl sm:drop-shadow-sm pointer-events-none"
        >
            <div
                class="rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 border-2 border-neutral-300 dark:border-neutral-700 shadow-xl"
            >
                <!-- Status bar -->
                <div
                    class="relative flex items-center justify-between px-6 pt-4 pb-1.5 bg-white dark:bg-neutral-900"
                >
                    <span
                        class="text-[9px] font-semibold text-neutral-800 dark:text-neutral-100"
                        >9:41</span
                    >
                    <div class="flex items-center gap-0.5">
                        <RiWifiLine
                            class="w-3 h-3 text-neutral-800 dark:text-neutral-100"
                        />
                        <span
                            class="text-[9px] font-semibold text-neutral-800 dark:text-neutral-100"
                            >85%</span
                        >
                        <RiBatteryFill
                            class="w-3 h-3 text-neutral-800 dark:text-neutral-100"
                        />
                    </div>
                </div>
                <!-- Mobile note toolbar (matching NoteActions mobile shell) -->
                <div
                    class="flex items-center justify-between px-3 py-2 bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800"
                >
                    <div
                        class="flex h-7 w-7 items-center justify-center rounded-xl text-neutral-600 dark:text-neutral-400"
                    >
                        <RiArrowLeftLine class="w-4 h-4" />
                    </div>
                    <div class="flex items-center gap-1">
                        <div
                            class="flex h-7 w-7 items-center justify-center rounded-xl text-neutral-600 dark:text-neutral-400"
                        >
                            <RiShare2Line class="w-4 h-4" />
                        </div>
                        <div
                            class="flex h-7 w-7 items-center justify-center rounded-xl text-primary"
                        >
                            <RiArticleLine class="w-4 h-4" />
                        </div>
                        <div
                            class="flex h-7 w-7 items-center justify-center rounded-xl text-neutral-600 dark:text-neutral-400"
                        >
                            <RiSearchLine class="w-4 h-4" />
                        </div>
                    </div>
                </div>
                <!-- Editor preview (mobile note view with prose) -->
                <div
                    class="bg-white dark:bg-neutral-900 px-3 pt-2 pb-1 overflow-y-auto no-scrollbar"
                    style="min-height: 280px; max-height: 420px"
                >
                    <div
                        contenteditable="true"
                        class="text-4xl font-bold text-neutral-900 dark:text-white mb-1 outline-none cursor-text"
                    >
                        Rome aug trip
                    </div>
                    <span
                        class="inline-flex max-w-full px-1.5 py-0.5 bg-primary/10 dark:bg-primary/10 rounded-xl text-xs text-primary"
                        >#travel</span
                    >
                    <div
                        contenteditable="true"
                        class="prose prose-stone dark:text-neutral-100 max-w-none outline-none cursor-text leading-relaxed mt-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-1.5 [&_p]:text-[13px] [&_p]:my-1 [&_ul]:text-[13px] [&_ul]:my-1 [&_ul]:pl-4 [&_li]:my-0.5"
                    >
                        <p>flights: booked, aug 12-19, 120€, landing at 6pm.</p>

                        <h2>day 1 - tue</h2>
                        <ul>
                            <li>land, check into hotel (tbc)</li>
                            <li>
                                dinner near termini, nothing fancy, we'll be
                                tired
                            </li>
                        </ul>

                        <h2>day 2 - wed</h2>
                        <ul>
                            <li>
                                colosseum 9am (already booked, non-negotiable)
                            </li>
                            <li>
                                roman forum + palatine hill after, same ticket
                            </li>
                            <li>dinner: da enzo, trastevere (marco's rec)</li>
                        </ul>

                        <h2>day 3 - thu</h2>
                        <ul>
                            <li>
                                vatican museums + sistine chapel, early slot
                            </li>
                            <li>st peter's if we have energy left</li>
                            <li>
                                gelato at la romana on the way back, obviously
                            </li>
                        </ul>

                        <h2>day 4 - fri</h2>
                        <ul>
                            <li>trevi fountain, before 8am</li>
                            <li>pantheon</li>
                            <li>
                                borghese gallery 2pm (need to book this in
                                advance!)
                            </li>
                        </ul>

                        <h2>day 5-6 - sat/sun</h2>
                        <p>Free day</p>

                        <h2>budget so far</h2>
                        <ul>
                            <li>flights: 120€</li>
                            <li>
                                hotel: ~90€/night x 7 = 630€ (still shopping
                                around)
                            </li>
                            <li>museums/tix: ~80€ total estimate</li>
                        </ul>

                        <h2>reflections / reminders</h2>
                        <p>
                            last time I went to italy (florence, 2019) I over
                            planned every minute and burned out by day 3 -
                            trying not to repeat that, hence the open days
                        </p>
                        <p>
                            also want to actually sit at a café and do nothing
                            for once instead of rushing to the next thing
                        </p>
                        <p>
                            still need to: ask sara if she wants to split an
                            airbnb instead of the hotel, download offline maps,
                            learn a few basic italian phrases
                        </p>
                    </div>
                </div>
                <!-- Mobile formatting toolbar (matching actual app's ToolbarMobile) -->
                <div
                    class="flex justify-center px-2 pb-1 bg-white dark:bg-neutral-900"
                >
                    <div
                        class="flex items-center gap-0.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-800 px-2 py-1.5 shadow-sm dark:shadow-2xl overflow-x-auto no-scrollbar"
                    >
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiAddLine class="w-3.5 h-3.5" />
                        </div>
                        <span
                            class="inline-block w-px h-5 rounded-sm shrink-0 mx-1 bg-black/10 dark:bg-white/[0.12]"
                        />
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiBold class="w-3.5 h-3.5" />
                        </div>
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiItalic class="w-3.5 h-3.5" />
                        </div>
                        <span
                            class="inline-block w-px h-5 rounded-sm shrink-0 mx-1 bg-black/10 dark:bg-white/[0.12]"
                        />
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiListOrdered class="w-3.5 h-3.5" />
                        </div>
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiDoubleQuotesR class="w-3.5 h-3.5" />
                        </div>
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiCodeBoxLine class="w-3.5 h-3.5" />
                        </div>
                        <span
                            class="inline-block w-px h-5 rounded-sm shrink-0 mx-1 bg-black/10 dark:bg-white/[0.12]"
                        />
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiLink class="w-3.5 h-3.5" />
                        </div>
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiImageLine class="w-3.5 h-3.5" />
                        </div>
                        <span
                            class="inline-block w-px h-5 rounded-sm shrink-0 mx-1 bg-black/10 dark:bg-white/[0.12]"
                        />
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-red-400"
                        >
                            <RiDeleteBin6Line class="w-3.5 h-3.5" />
                        </div>
                        <span
                            class="inline-block w-px h-5 rounded-sm shrink-0 mx-1 bg-black/10 dark:bg-white/[0.12]"
                        />
                        <div
                            class="shrink-0 w-7 h-7 flex items-center justify-center rounded-xl text-neutral-500 dark:text-neutral-400"
                        >
                            <RiSettings3Line class="w-3.5 h-3.5" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style>
/* ── Image styling matching editor.css ── */
.bn-image-node {
    display: block;
    clear: both;
    max-width: 100%;
    padding: 0;
    margin-top: 1em;
    margin-bottom: 1em;
    text-align: center;
}

.bn-image-frame {
    position: relative;
    display: inline-block;
    max-width: 100%;
    box-sizing: border-box;
    vertical-align: top;
}

.bn-image-frame img {
    display: block;
    max-width: 100%;
    height: auto;
    border-radius: 0.75rem;
}

.bn-image-frame.has-explicit-width img {
    width: 100%;
}
</style>
