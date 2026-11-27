<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import {
    RiMicrosoftFill,
    RiAppleFill,
    RiTerminalBoxLine,
    RiFileCopyLine,
    RiCheckLine,
    RiDownloadLine,
} from "@remixicon/vue";
import BtnLink from "@/components/site/BtnLink.vue";
import SegmentedPill from "@/components/site/SegmentedPill.vue";
import UiCard from "@/components/ui/Card.vue";
import UiButton from "@/components/ui/Button.vue";
import StatusTag from "@/components/site/StatusTag.vue";
import { detectPlatform, isMobilePlatform } from "@/lib/platform.js";
import { links, version, syncCta, status } from "@/content/site.js";
import AppIcon1 from "@/assets/icons/AppIcon-1.webp";
import AppIcon2 from "@/assets/icons/AppIcon-2.webp";
import AppIcon3 from "@/assets/icons/AppIcon-3.webp";
import AppIcon4 from "@/assets/icons/AppIcon-4.webp";
import AppIcon5 from "@/assets/icons/AppIcon-5.webp";
import AppIcon6 from "@/assets/icons/AppIcon-6.webp";

const router = useRouter();
const icons = [AppIcon1, AppIcon2, AppIcon3, AppIcon4, AppIcon5, AppIcon6];
const iconIndex = ref(0);
let iconTimer = null;

const release = (file) =>
    `https://github.com/Beaver-Notes/Beaver-Notes/releases/download/${version.number}/${file}`;

// Each desktop OS has one or more builds. `command` is the package-manager alternative.
const systems = [
    {
        name: "Windows",
        icon: RiMicrosoftFill,
        builds: [
            {
                name: "Installer",
                href: release(`Beaver-Notes-Setup-${version.number}.exe`),
            },
            {
                name: "Portable",
                href: release(`Beaver-Notes-${version.number}-portable.exe`),
            },
        ],
        command: "scoop bucket add extras && scoop install extras/beaver-notes",
    },
    {
        name: "macOS",
        icon: RiAppleFill,
        builds: [
            {
                name: "Universal (Apple silicon and Intel)",
                href: release(`Beaver-notes-${version.number}-universal.dmg`),
            },
        ],
        command: "brew install --cask beaver-notes",
    },
    {
        name: "Linux",
        icon: RiTerminalBoxLine,
        builds: [
            {
                name: "Flatpak",
                href: "https://flathub.org/en/apps/com.beavernotes.beavernotes",
            },
        ],
        command: "flatpak install flathub com.beavernotes.beavernotes",
    },
];

const platform = ref(null);
const chosen = ref("macOS");
const buildIndex = ref(0);
const copied = ref(false);

const isMobile = computed(() => isMobilePlatform(platform.value));
const system = computed(() => systems.find((s) => s.name === chosen.value));
const build = computed(
    () => system.value.builds[buildIndex.value] || system.value.builds[0],
);

function pick(name) {
    chosen.value = name;
    buildIndex.value = 0;
}

function download() {
    window.open(build.value.href, "_blank", "noopener");
    router.push("/welcome");
}

async function copy() {
    try {
        await navigator.clipboard.writeText(system.value.command);
        copied.value = true;
        setTimeout(() => (copied.value = false), 1600);
    } catch (e) {
        /* clipboard blocked: the command is selectable on screen */
    }
}

onMounted(() => {
    document.title = "Download Beaver Notes";
    platform.value = detectPlatform();
    if (systems.some((s) => s.name === platform.value)) pick(platform.value);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        iconTimer = setInterval(
            () => (iconIndex.value = (iconIndex.value + 1) % icons.length),
            2200,
        );
    }
});
onBeforeUnmount(() => clearInterval(iconTimer));

const otherInstalls = [
    {
        name: "Homebrew",
        note: "macOS",
        cmd: "brew install --cask beaver-notes",
    },
    {
        name: "Scoop",
        note: "Windows",
        cmd: "scoop bucket add extras && scoop install extras/beaver-notes",
    },
    {
        name: "Flathub",
        note: "Linux",
        cmd: "flatpak install flathub com.beavernotes.beavernotes",
    },
    { name: "AUR", note: "Arch Linux", cmd: "yay -S beaver-notes" },
];
</script>

<template>
    <section class="wrap pb-16 pt-16 sm:pt-24">
        <div
            class="hero-entrance items-center gap-12 flex"
        >
            <div class="relative h-56 w-56">
                <img
                    v-for="(src, i) in icons"
                    :key="i"
                    :src="src"
                    alt=""
                    class="carousel-img absolute inset-0 h-full w-full rounded-[3rem] object-cover"
                    :class="{ 'carousel-active': iconIndex === i }"
                />
            </div>
            <div>
                <h1 class="display">Download Beaver.</h1>
                <p class="lead mt-6 max-w-lg">
                    Free and open source. No account, no trial, and your notes
                    stay on your device.
                </p>
                <p class="mt-3 text-sm text-faint">
                    Version {{ version.number }} · {{ version.date }}
                </p>

                <!-- Desktop -->
                <UiCard
                    v-if="!isMobile"
                    bg="bg-neutral-50 dark:bg-neutral-900"
                    padding="p-5 sm:p-6"
                    class="mt-10 max-w-lg"
                >
                    <SegmentedPill
                        :model-value="chosen"
                        aria-label="Operating system"
                        :options="
                            systems.map((s) => ({
                                value: s.name,
                                label: s.name,
                                icon: s.icon,
                            }))
                        "
                        @update:model-value="pick"
                    />

                    <div
                        v-if="system.builds.length > 1"
                        class="mt-5 flex flex-wrap gap-2"
                        role="radiogroup"
                        aria-label="Build"
                    >
                        <button
                            v-for="(b, i) in system.builds"
                            :key="b.name"
                            type="button"
                            role="radio"
                            :aria-checked="buildIndex === i"
                            class="rounded-lg px-2.5 py-1 text-sm font-medium transition-colors"
                            :class="
                                buildIndex === i
                                    ? 'bg-primary/10 text-brand-ink'
                                    : 'bg-input text-muted hover:text-ink'
                            "
                            @click="buildIndex = i"
                        >
                            {{ b.name }}
                        </button>
                    </div>
                    <p v-else class="mt-5 text-sm text-muted">
                        {{ build.name }}
                    </p>

                    <UiButton
                        color="bg-primary text-neutral-900 hover:bg-primary/90"
                        class="mt-5 w-full !h-12 text-base font-medium"
                        @click="download"
                    >
                        <span class="inline-flex items-center gap-2">
                            <RiDownloadLine
                                class="h-4 w-4"
                                aria-hidden="true"
                            />
                            Download for {{ chosen }}
                        </span>
                    </UiButton>

                    <div
                        class="mt-4 flex items-center gap-2 rounded-xl bg-neutral-500/5 px-3 py-2 font-mono text-[13px] text-muted dark:bg-white/5"
                    >
                        <code
                            class="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap"
                            >{{ system.command }}</code
                        >
                        <button
                            type="button"
                            class="shrink-0 rounded-lg p-1.5 text-muted hover:text-ink"
                            :aria-label="
                                copied ? 'Copied' : 'Copy install command'
                            "
                            @click="copy"
                        >
                            <RiCheckLine v-if="copied" class="h-4 w-4" />
                            <RiFileCopyLine v-else class="h-4 w-4" />
                        </button>
                    </div>
                </UiCard>

                <!-- Mobile visitors -->
                <div v-else class="mt-10 max-w-sm space-y-3">
                    <BtnLink
                        v-if="platform === 'iOS'"
                        :href="links.testflight"
                        size="lg"
                        class="w-full"
                    >
                        <RiAppleFill class="h-4 w-4" aria-hidden="true" />
                        Join the TestFlight beta
                    </BtnLink>
                    <BtnLink
                        v-else
                        :href="links.playStore"
                        size="lg"
                        class="w-full"
                    >
                        Get it on Google Play
                    </BtnLink>
                    <p class="text-sm text-muted">
                        The mobile app is in beta, so expect a few rough edges.
                        For desktop, open this page on your computer.
                    </p>
                </div>

                <p v-if="!isMobile" class="mt-5 max-w-lg text-sm text-muted">
                    On mobile?
                    <a
                        :href="links.testflight"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-ink underline underline-offset-4"
                        >Join the iOS beta on TestFlight</a
                    >
                    or
                    <a
                        :href="links.playStore"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-ink underline underline-offset-4"
                        >get the Android beta on Google Play</a
                    >.
                </p>
            </div>
        </div>
    </section>

    <!-- Package managers -->
    <section id="packages" class="section border-t border-line">
        <div class="wrap">
            <h2 class="h2 max-w-xl">Prefer a package manager?</h2>
            <dl class="mt-10 grid gap-x-12 gap-y-0 md:grid-cols-2">
                <div
                    v-for="p in otherInstalls"
                    :key="p.name"
                    class="border-t border-line py-5"
                >
                    <dt class="flex items-baseline gap-2">
                        <span class="text-[15px] font-semibold text-ink">{{
                            p.name
                        }}</span>
                        <span class="text-sm text-muted">{{ p.note }}</span>
                    </dt>
                    <dd class="mt-3">
                        <pre
                            class="no-scrollbar overflow-x-auto rounded-xl bg-neutral-500/5 px-3 py-2 font-mono text-[13px] text-ink dark:bg-white/5"
                        ><code>{{ p.cmd }}</code></pre>
                    </dd>
                </div>
            </dl>
        </div>
    </section>

    <!-- Sync upsell -->
    <section class="border-t border-line bg-surface">
        <div
            class="wrap flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center"
        >
            <div class="max-w-xl">
                <div class="flex flex-wrap items-center gap-3">
                    <h2 class="h3">Want your notes on every device?</h2>
                    <StatusTag :status="status.sync" />
                </div>
                <p class="body mt-2">
                    Beaver Sync adds encrypted sync, real-time editing and
                    version history. Folder sync through iCloud, Dropbox or
                    OneDrive stays free.
                </p>
            </div>
            <BtnLink :to="syncCta.to">{{ syncCta.label }}</BtnLink>
        </div>
    </section>
</template>

<style>
.carousel-img {
    opacity: 0;
    transform: scale(0.96);
    transition:
        opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
        transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}
.carousel-active {
    opacity: 1;
    transform: scale(1);
}
</style>
