<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import {
    RiAppleFill,
    RiDownloadLine,
    RiTerminalBoxLine,
    RiMicrosoftFill,
    RiGooglePlayFill,
} from "@remixicon/vue";
import BeaverScene from "@/components/facade/BeaverScene.vue";
import { detectPlatform } from "@/lib/platform.js";
import { version } from "@/content/site.js";

const platform = ref("macOS");
const scene = ref(null); // BeaverScene: the page talks to it through scene.cue(...)
const now = ref(Date.now());
let tick;

const release = (file) =>
    `https://github.com/Beaver-Notes/Beaver-Notes/releases/download/v${version.number}/${file}`;
const macUrl = release(`Beaver.Notes_${version.number}_universal.dmg`);
const flatpakUrl = "https://flathub.org/en/apps/com.beavernotes.beavernotes";
const windowsKind = ref("setup");
const windowsBuilds = {
    setup: [
        { name: "x64", file: `Beaver.Notes_${version.number}_x64-setup.exe` },
        { name: "ARM64", file: `Beaver.Notes_${version.number}_arm64-setup.exe` },
    ],
    portable: [
        { name: "x64", file: `Beaver.Notes-${version.number}-portable-windows-x64.zip` },
        { name: "ARM64", file: `Beaver.Notes-${version.number}-portable-windows-arm64.zip` },
    ],
};
for (const builds of Object.values(windowsBuilds)) {
    for (const b of builds) b.href = release(b.file);
}

const targets = {
    iOS: {
        date: new Date("2026-12-07T16:00:00Z"),
        label: "iOS",
        detail: "Appstore",
        icon: RiAppleFill,
    },
    Android: {
        date: new Date("2026-12-10T16:00:00Z"),
        label: "Android",
        detail: "Google Play",
        icon: RiGooglePlayFill,
    },
};
const order = ["macOS", "Linux", "Windows", "iOS", "Android"];

function parts(date) {
    const ms = Math.max(0, date.getTime() - now.value);
    const s = Math.floor(ms / 1000);
    return {
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60,
    };
}

const cards = computed(() =>
    order.map((name) => {
        if (name === "macOS") {
            return {
                name,
                label: "Mac",
                state: "ready",
                detail: "Apple silicon & Intel",
                href: macUrl,
                icon: RiAppleFill,
            };
        }
        if (name === "Linux") {
            return {
                name,
                label: "Linux",
                state: "ready",
                detail: "Flatpak on Flathub",
                href: flatpakUrl,
                icon: RiTerminalBoxLine,
            };
        }
        if (name === "Windows") {
            return {
                name,
                label: "Windows",
                state: "ready",
                detail: "Installer & portable",
                windows: true,
                icon: RiMicrosoftFill,
            };
        }
        const t = targets[name];
        return { name, ...t, state: "wait", ...parts(t.date) };
    }),
);

const current = computed(
    () => cards.value.find((c) => c.name === platform.value) || cards.value[0],
);
const pick = (name) => {
    platform.value = name;
    const c = cards.value.find((x) => x.name === name);
    scene.value?.cue("platform", {
        label: c.label,
        ready: c.state === "ready",
        days: c.d,
    });
};

// A countdown that hits zero while the page is open makes the beaver celebrate.
const launched = new Set();

onMounted(() => {
    document.title = "Beaver Notes — building the new site";
    const p = detectPlatform();
    if (p && order.includes(p)) platform.value = p;
    Object.entries(targets).forEach(([name, t]) => {
        if (now.value >= t.date.getTime()) launched.add(name); // already past on load: no party
    });
    tick = setInterval(() => {
        now.value = Date.now();
        Object.entries(targets).forEach(([name, t]) => {
            if (!launched.has(name) && now.value >= t.date.getTime()) {
                launched.add(name);
                scene.value?.cue("launch", { label: t.label });
            }
        });
    }, 1000);
});
onUnmounted(() => clearInterval(tick));
</script>

<template>
    <main class="bg-bg pt-48 mb-32 sm:pb-16">
        <div class="wrap">
            <div class="mx-auto max-w-2xl text-center">
                <h1 class="display mt-4">The beaver is building.</h1>
                <p class="lead mx-auto mt-5 max-w-xl">
                    Website is being redesigned, in the meantime you can still
                    download Beaver Notes.
                </p>
            </div>

            <section
                class="mx-auto mt-10 max-w-2xl text-center sm:mt-12"
                aria-live="polite"
            >
                <div
                    class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted"
                >
                    <component
                        :is="current.icon"
                        class="h-3.5 w-3.5"
                        aria-hidden="true"
                    />
                    {{
                        current.state === "ready"
                            ? "Available now"
                            : `Coming to ${current.label}`
                    }}
                </div>

                <template v-if="current.state === 'ready'">
                    <p class="mt-5 text-[15px] leading-relaxed text-muted">
                        {{ current.detail }}.
                    </p>
                    <div v-if="current.windows" class="mt-6">
                        <div
                            class="relative mx-auto grid w-full max-w-xs grid-cols-2 rounded-full border border-line bg-surface p-1"
                            role="radiogroup"
                            aria-label="Windows download type"
                        >
                            <div
                                aria-hidden="true"
                                class="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary transition-transform duration-200 ease-out"
                                :class="
                                    windowsKind === 'portable'
                                        ? 'translate-x-full'
                                        : 'translate-x-0'
                                "
                            />
                            <button
                                v-for="k in ['setup', 'portable']"
                                :key="k"
                                type="button"
                                role="radio"
                                :aria-checked="windowsKind === k"
                                class="relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                :class="
                                    windowsKind === k
                                        ? 'text-white'
                                        : 'text-muted hover:text-ink'
                                "
                                @click="windowsKind = k"
                            >
                                {{ k === "setup" ? "Setup" : "Portable" }}
                            </button>
                        </div>
                        <div class="mx-auto mt-4 grid w-full max-w-xs gap-3">
                            <a
                                v-for="b in windowsBuilds[windowsKind]"
                                :key="b.file"
                                :href="b.href"
                                @mouseenter="scene?.cue('cta:hover')"
                                @focus="scene?.cue('cta:hover')"
                                @click="scene?.cue('cta:click')"
                                class="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 text-base font-medium text-white transition-[transform,background-color] duration-150 hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                            >
                                <RiDownloadLine
                                    class="h-5 w-5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{{ b.name }}</span>
                            </a>
                        </div>
                    </div>
                    <div v-else class="mt-6 flex justify-center">
                        <a
                            :href="current.href"
                            :target="
                                current.name === 'Linux' ? '_blank' : undefined
                            "
                            :rel="
                                current.name === 'Linux'
                                    ? 'noopener noreferrer'
                                    : undefined
                            "
                            @mouseenter="scene?.cue('cta:hover')"
                            @focus="scene?.cue('cta:hover')"
                            @click="scene?.cue('cta:click')"
                            class="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-primary px-6 text-base font-medium text-white transition-[transform,background-color] duration-150 hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                        >
                            <component
                                :is="current.icon"
                                class="h-5 w-5"
                                aria-hidden="true"
                            />
                            {{
                                current.name === "Linux"
                                    ? "Get on Flathub"
                                    : `Download for ${current.label}`
                            }}
                            <span
                                v-if="current.name === 'macOS'"
                                class="text-sm text-white/80"
                                >v{{ version.number }}</span
                            >
                        </a>
                    </div>
                </template>

                <template v-else>
                    <div
                        class="mt-6 grid grid-cols-4 gap-3 sm:gap-4"
                        :aria-label="`Countdown for ${current.label}`"
                    >
                        <div
                            v-for="(u, i) in [
                                { v: current.d, l: 'Days' },
                                {
                                    v: String(current.h).padStart(2, '0'),
                                    l: 'Hours',
                                },
                                {
                                    v: String(current.m).padStart(2, '0'),
                                    l: 'Minutes',
                                },
                                {
                                    v: String(current.s).padStart(2, '0'),
                                    l: 'Seconds',
                                },
                            ]"
                            :key="i"
                            class="rounded-2xl border border-line bg-surface px-3 py-4 sm:py-5"
                        >
                            <div
                                class="text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl"
                            >
                                {{ u.v }}
                            </div>
                            <div
                                class="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted sm:text-xs"
                            >
                                {{ u.l }}
                            </div>
                        </div>
                    </div>
                    <p class="mt-5 text-[15px] leading-relaxed text-muted">
                        {{ current.detail }}.
                    </p>
                    <div class="mt-6 flex justify-center">
                        <a
                            :href="macUrl"
                            @mouseenter="scene?.cue('cta:hover')"
                            @focus="scene?.cue('cta:hover')"
                            @click="scene?.cue('cta:click')"
                            class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-input px-5 text-[15px] font-medium text-ink transition-[transform,background-color] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                        >
                            <RiDownloadLine
                                class="h-4 w-4"
                                aria-hidden="true"
                            />
                            Download for Mac instead
                        </a>
                    </div>
                </template>
            </section>

            <nav
                class="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2 sm:mt-12"
                aria-label="Platforms"
            >
                <button
                    v-for="c in cards"
                    :key="c.name"
                    type="button"
                    class="inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                    :class="
                        c.name === platform
                            ? 'border-primary/30 bg-primary/10 text-ink'
                            : 'border-line bg-transparent text-muted hover:bg-neutral-800/5 hover:text-ink dark:hover:bg-neutral-200/5'
                    "
                    :aria-pressed="c.name === platform"
                    @click="pick(c.name)"
                >
                    <component
                        :is="c.icon"
                        class="h-4 w-4"
                        :class="
                            c.name === platform
                                ? 'text-brand-ink'
                                : 'text-faint'
                        "
                        aria-hidden="true"
                    />
                    <span>{{ c.label }}</span>
                    <span
                        class="text-xs"
                        :class="
                            c.name === platform
                                ? 'text-brand-ink'
                                : 'text-faint'
                        "
                    >
                        {{ c.state === "ready" ? "Ready" : `${c.d}d` }}
                    </span>
                </button>
            </nav>
        </div>
        <div class="mt-14 sm:mt-20 hidden">
            <BeaverScene
                ref="scene"
                :platform="platform"
                :ready="current.state === 'ready'"
            />
        </div>
    </main>
</template>

<style scoped>
/* Keep the facade aligned with the site's semantic design tokens. */
</style>
