<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { RouterLink } from "vue-router";
import {
    RiCodeSSlashLine,
    RiFlowChart,
    RiLinksLine,
    RiPlugLine,
    RiLockLine,
    RiHistoryLine,
    RiUserAddLine,
    RiFileDownloadLine,
    RiMicLine,
    RiSparkling2Line,
    RiPenNibLine,
    RiKey2Line,
    RiTeamLine,
    RiRefreshLine,
    RiDatabase2Line,
    RiFileTransferLine,
    RiFunctionLine,
    RiCloudOffLine,
    RiFolderLine,
    RiBubbleChartLine,
    RiGithubFill,
    RiShieldCheckLine,
    RiServerLine,
    RiArrowRightLine,
} from "@remixicon/vue";
import BtnLink from "./BtnLink.vue";
import StatusTag from "./StatusTag.vue";
import Frame from "./Frame.vue";
import DownloadButton from "./DownloadButton.vue";
import FinalCta from "./FinalCta.vue";
import CodeBlock from "./blocks/CodeBlock.vue";
import MathBlock from "./blocks/MathBlock.vue";
import MermaidBlock from "./blocks/MermaidBlock.vue";
import DrawBlock from "./blocks/DrawBlock.vue";
import TaskBlock from "./blocks/TaskBlock.vue";
import TableBlock from "./blocks/TableBlock.vue";
import AudioBlock from "./blocks/AudioBlock.vue";
import FileBlock from "./blocks/FileBlock.vue";
import { syncCta } from "@/content/site.js";

const props = defineProps({
    // Shape: see src/content/usecases.js
    page: { type: Object, required: true },
});

const icons = {
    code: RiCodeSSlashLine,
    flow: RiFlowChart,
    link: RiLinksLine,
    plug: RiPlugLine,
    lock: RiLockLine,
    history: RiHistoryLine,
    user: RiUserAddLine,
    download: RiFileDownloadLine,
    mic: RiMicLine,
    sparkle: RiSparkling2Line,
    pen: RiPenNibLine,
    key: RiKey2Line,
    team: RiTeamLine,
    bolt: RiRefreshLine,
    db: RiDatabase2Line,
    import: RiFileTransferLine,
    func: RiFunctionLine,
    cloudoff: RiCloudOffLine,
    folder: RiFolderLine,
    graph: RiBubbleChartLine,
    github: RiGithubFill,
    shield: RiShieldCheckLine,
    server: RiServerLine,
};

const activeId = ref("");
let observer = null;

function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function jump(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
    });
}

function linkProps(cta) {
    if (cta.to) return { to: cta.to };
    return { href: cta.href, target: "_blank", rel: "noopener noreferrer" };
}

onMounted(() => {
    document.title = props.page.documentTitle;
    if (!("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) activeId.value = entry.target.id;
            }
        },
        { rootMargin: "-30% 0px -60% 0px" },
    );
    props.page.segments.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) observer.observe(el);
    });
});

onBeforeUnmount(() => {
    if (observer) observer.disconnect();
});
</script>

<template>
    <div>
        <!-- Hero -->
        <div class="glow">
            <header class="wrap pb-14 pt-16 sm:pb-20 sm:pt-24">
            <h1 class="display hero-entrance max-w-4xl">{{ page.title }}</h1>
            <p class="lead hero-entrance-delay mt-6 max-w-2xl">
                {{ page.lead }}
            </p>
            <div class="hero-entrance-delay mt-8 flex flex-wrap items-center gap-3">
                <DownloadButton size="lg" />
                <BtnLink :to="syncCta.to" variant="secondary" size="lg">
                    {{ syncCta.label }}
                </BtnLink>
            </div>
        </header>
        </div>

        <!-- Jump nav: one pill, in the same language as the site navbar -->
        <div class="pointer-events-none sticky top-[4.75rem] z-30 flex justify-center px-3">
            <nav
                class="no-scrollbar pointer-events-auto flex max-w-full gap-0.5 overflow-x-auto whitespace-nowrap rounded-full border bg-white/90 p-1 shadow-xl backdrop-blur-[18px] dark:bg-neutral-900/90"
                aria-label="On this page"
            >
                <a
                    v-for="s in page.segments"
                    :key="s.id"
                    :href="`#${s.id}`"
                    class="rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
                    :class="
                        activeId === s.id
                            ? 'bg-primary/15 text-neutral-900 dark:text-neutral-100'
                            : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
                    "
                    :aria-current="activeId === s.id ? 'true' : undefined"
                    @click.prevent="jump(s.id)"
                >
                    {{ s.nav }}
                </a>
            </nav>
        </div>

        <!-- Segments -->
        <section
            v-for="(s, i) in page.segments"
            :id="s.id"
            :key="s.id"
            class="scroll-mt-28 border-b border-line [&:nth-last-child(2)]:border-b-0"
            :aria-labelledby="`${s.id}-title`"
        >
            <div
                class="wrap grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16"
            >
                <!-- Copy -->
                <div class="min-w-0" :class="i % 2 ? 'lg:order-2' : ''">
                    <p class="mb-4 text-sm font-medium text-brand-ink">{{ s.nav }}</p>
                    <h2 :id="`${s.id}-title`" class="h2 max-w-xl">
                        {{ s.title }}
                    </h2>
                    <p class="lead mt-4 max-w-xl">{{ s.story }}</p>

                    <ul class="mt-8 grid gap-3 sm:grid-cols-2">
                        <li
                            v-for="f in s.features"
                            :key="f.title"
                            class="rounded-2xl border bg-neutral-50 p-4 dark:bg-neutral-900"
                        >
                            <span
                                class="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary"
                            >
                                <component
                                    :is="icons[f.icon]"
                                    class="h-[18px] w-[18px]"
                                    aria-hidden="true"
                                />
                            </span>
                            <p class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-ink">
                                {{ f.title }}
                                <StatusTag
                                    v-if="f.tag"
                                    :status="f.tag.status"
                                    :label="f.tag.label"
                                />
                            </p>
                            <p class="body mt-1 !text-sm">{{ f.text }}</p>
                        </li>
                    </ul>

                    <component
                        :is="s.cta.to ? RouterLink : 'a'"
                        v-bind="linkProps(s.cta)"
                        class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                    >
                        {{ s.cta.label }}
                        <RiArrowRightLine class="h-4 w-4" aria-hidden="true" />
                    </component>
                </div>

                <!-- A real note, built from the editor's own blocks, on a stage -->
                <div class="min-w-0 lg:sticky lg:top-32 lg:self-start" :class="i % 2 ? 'lg:order-1' : ''">
                    <div class="stage rounded-3xl p-3 sm:p-6">
                        <Frame flush>
                            <template #header>
                                <span class="truncate">{{ s.mock.title }}</span>
                                <span class="inline-flex shrink-0 items-center gap-1 text-faint">
                                    <RiLockLine class="h-3.5 w-3.5" aria-hidden="true" />
                                    Encrypted
                                </span>
                            </template>

                            <div class="beaver-editor space-y-3 p-5 text-left sm:p-6">
                                <template v-for="(b, n) in s.mock.blocks" :key="n">
                                    <h3 v-if="b.type === 'h'" class="!mb-0 !mt-1 text-xl font-semibold tracking-tight text-ink">{{ b.text }}</h3>
                                    <p v-else-if="b.type === 'p'" class="m-0 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">{{ b.text }}</p>
                                    <ul v-else-if="b.type === 'li'" class="m-0 list-disc space-y-1 pl-5 text-[15px] text-ink marker:text-neutral-400">
                                        <li v-for="item in b.items" :key="item">{{ item }}</li>
                                    </ul>
                                    <TaskBlock v-else-if="b.type === 'task'" :items="b.items" />
                                    <CodeBlock v-else-if="b.type === 'code'" :code="b.text" :lang="b.lang" />
                                    <MathBlock v-else-if="b.type === 'math'" :latex="b.latex" />
                                    <MermaidBlock v-else-if="b.type === 'mermaid'" :content="b.content" />
                                    <DrawBlock v-else-if="b.type === 'draw'" :sketch="b.sketch" :height="b.height || 200" />
                                    <AudioBlock v-else-if="b.type === 'audio'" :label="b.label" />
                                    <FileBlock v-else-if="b.type === 'file'" :name="b.name" :kind="b.kind" :size="b.size" />
                                    <p v-else-if="b.type === 'links'" class="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]">
                                        <span class="text-muted">See also</span>
                                        <a v-for="item in b.items" :key="item" class="note-link cursor-pointer text-primary hover:underline">{{ item }}</a>
                                    </p>
                                    <p v-else-if="b.type === 'tags'" class="m-0 flex flex-wrap gap-1.5 text-[15px]">
                                        <span v-for="item in b.items" :key="item" class="mention cursor-pointer rounded-md bg-primary/10 px-1.5 py-0.5 text-primary hover:underline">#{{ item }}</span>
                                    </p>
                                    <div v-else-if="b.type === 'table'" class="space-y-1.5">
                                        <p class="m-0 flex items-center justify-between gap-2 text-xs font-medium text-muted">
                                            {{ b.caption }}
                                            <StatusTag v-if="b.tag" :status="b.tag.status" />
                                        </p>
                                        <TableBlock :head="b.head" :rows="b.rows" />
                                    </div>
                                </template>
                            </div>

                            <div
                                v-if="s.mock.aside"
                                class="border-t bg-neutral-500/5 px-5 py-4 dark:bg-white/5 sm:px-6"
                            >
                                <p class="flex flex-wrap items-center gap-2.5 text-sm font-medium text-ink">
                                    {{ s.mock.aside.title }}
                                    <StatusTag
                                        v-if="s.mock.aside.tag"
                                        :status="s.mock.aside.tag.status"
                                        :label="s.mock.aside.tag.label"
                                    />
                                </p>
                                <ul class="mt-2 divide-y divide-line">
                                    <li
                                        v-for="item in s.mock.aside.items"
                                        :key="item.label"
                                        class="flex items-center justify-between gap-3 py-1.5 text-sm"
                                    >
                                        <span class="text-ink">{{ item.label }}</span>
                                        <span v-if="item.meta" class="text-faint">{{ item.meta }}</span>
                                    </li>
                                </ul>
                            </div>
                        </Frame>
                    </div>
                </div>
            </div>
        </section>

        <FinalCta :title="page.finalTitle" :lead="page.finalLead" />
    </div>
</template>
