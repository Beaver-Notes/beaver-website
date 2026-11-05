<!-- Sticker board: inspo `Everything you need to stick around` fused with Beaver app UI -->
<template>
    <section class="mx-auto max-w-6xl px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto">
            <h2
                class="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white"
                style="letter-spacing: -0.02em"
            >
                Everything you need to stick around
            </h2>
            <p class="mt-4 text-lg text-neutral-500 dark:text-neutral-400">
                Four little boards that do the heavy lifting — notes, sync,
                sketching, and code.
            </p>
        </div>

        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <!-- yellow: checklist / notes -->
            <div
                class="rounded-sticker bg-sticker-yellow dark:bg-yellow-900/40 p-6 shadow-sticker border border-black/5 dark:border-white/10 text-left motion-safe:transition-transform motion-safe:hover:-translate-y-1 duration-300"
            >
                <div
                    class="bg-white/90 dark:bg-neutral-900 rounded-2xl p-4 shadow-sm"
                >
                    <p
                        class="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3"
                    >
                        Today
                    </p>
                    <div
                        v-for="t in [
                            { d: 'Book flights to Rome', on: true },
                            { d: 'Colosseum 9am tickets', on: true },
                            { d: 'Pack offline maps', on: false },
                        ]"
                        :key="t.d"
                        class="flex items-center gap-2.5 py-1.5 text-sm font-medium text-neutral-800 dark:text-neutral-100"
                    >
                        <span
                            class="w-5 h-5 rounded-full grid place-items-center text-[11px]"
                            :class="
                                t.on
                                    ? 'bg-neutral-900 text-white dark:bg-amber-400 dark:text-neutral-900'
                                    : 'border-2 border-neutral-300 dark:border-neutral-600'
                            "
                            >{{ t.on ? "✓" : "" }}</span
                        >
                        <span :class="t.on ? 'line-through opacity-60' : ''">{{
                            t.d
                        }}</span>
                    </div>
                </div>
                <h3
                    class="mt-5 text-xl font-bold text-sticker-ink dark:text-white"
                >
                    Notes that keep up
                </h3>
                <p class="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
                    Checklists, labels, backlinks. One place for thoughts,
                    files and trip plans.
                </p>
            </div>

            <!-- coral: presence / collab -->
            <div
                class="rounded-sticker bg-sticker-coral dark:bg-red-900/30 p-6 shadow-sticker border border-black/5 dark:border-white/10 text-left motion-safe:transition-transform motion-safe:hover:-translate-y-1 duration-300"
            >
                <div
                    class="bg-white/90 dark:bg-neutral-900 rounded-2xl p-4 shadow-sm flex items-center gap-3"
                >
                    <div class="flex -space-x-2">
                        <span
                            v-for="c in ['#fbbf24', '#60a5fa', '#34d399']"
                            :key="c"
                            class="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-900"
                            :style="{ background: c }"
                        />
                    </div>
                    <div>
                        <p
                            class="text-sm font-bold text-neutral-900 dark:text-white"
                        >
                            Sara is editing
                        </p>
                        <p class="text-xs text-neutral-500">
                            2 guests viewing · live cursors on
                        </p>
                    </div>
                    <span
                        class="ml-auto text-[11px] font-bold bg-green-500 text-white px-2 py-1 rounded-full"
                        >LIVE</span
                    >
                </div>
                <h3
                    class="mt-5 text-xl font-bold text-sticker-ink dark:text-white"
                >
                    Share without the mess
                </h3>
                <p class="mt-1 text-sm text-neutral-800 dark:text-neutral-300">
                    Presence, workspaces and share links. Invite with one
                    click, no account wall to read.
                </p>
            </div>

            <!-- green: tactile / drawing -->
            <div
                class="rounded-sticker bg-sticker-green dark:bg-green-900/30 p-6 shadow-sticker border border-black/5 dark:border-white/10 text-left motion-safe:transition-transform motion-safe:hover:-translate-y-1 duration-300"
            >
                <div
                    class="bg-white/90 dark:bg-neutral-900 rounded-2xl p-4 shadow-sm"
                >
                    <svg viewBox="0 0 200 70" class="w-full h-16">
                        <path
                            d="M8 55 C 50 5, 90 5, 120 35 S 170 60, 192 20"
                            fill="none"
                            stroke="#111"
                            stroke-width="3"
                            stroke-linecap="round"
                            class="dark:stroke-white"
                        />
                        <circle cx="192" cy="20" r="4" fill="#fbbf24" />
                    </svg>
                    <p class="text-xs text-neutral-500 mt-1">
                        Sketched in Beaver — travels with the note
                    </p>
                </div>
                <h3
                    class="mt-5 text-xl font-bold text-sticker-ink dark:text-white"
                >
                    Sketch it out
                </h3>
                <p class="mt-1 text-sm text-neutral-800 dark:text-neutral-300">
                    Drawings and handwritten notes right inside the page, on
                    desktop and mobile.
                </p>
            </div>

            <!-- blue: dev / sync -->
            <div
                class="rounded-sticker bg-sticker-blue dark:bg-blue-900/30 p-6 shadow-sticker border border-black/5 dark:border-white/10 text-left motion-safe:transition-transform motion-safe:hover:-translate-y-1 duration-300"
            >
                <div
                    class="bg-neutral-900 text-white rounded-2xl p-4 shadow-sm font-mono text-xs"
                >
                    <p><span class="text-amber-400">$</span> npm i -g beaver</p>
                    <p class="text-neutral-400">✓ synced 248 notes · e2e encrypted</p>
                    <p class="mt-2 flex gap-2">
                        <span class="bg-white/10 px-2 py-0.5 rounded-full"
                            >🔔 Maya mentioned you</span
                        >
                        <span class="bg-white/10 px-2 py-0.5 rounded-full"
                            >🔔 Sync complete</span
                        >
                    </p>
                </div>
                <h3
                    class="mt-5 text-xl font-bold text-sticker-ink dark:text-white"
                >
                    Built for sync nerds
                </h3>
                <p class="mt-1 text-sm text-neutral-800 dark:text-neutral-300">
                    Bring your own cloud free, or Beaver Sync hosted —
                    encrypted so even we can't read it.
                </p>
            </div>
        </div>

        <div class="mt-10 flex justify-center gap-4">
            <a
                href="#/Download"
                class="rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-amber-400/90 transition active:scale-[0.97]"
            >
                Download now — free
            </a>
            <a
                href="#/Pricing"
                class="rounded-xl px-6 py-3 text-sm font-bold text-neutral-700 dark:text-neutral-200 ring-1 ring-neutral-300 dark:ring-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            >
                Compare sync plans
            </a>
        </div>
    </section>
</template>
