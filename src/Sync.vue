<script setup>
import { ref, computed, onMounted } from "vue";
import { RiCheckLine, RiSubtractLine, RiLockLine } from "@remixicon/vue";
import BtnLink from "@/components/site/BtnLink.vue";
import StatusTag from "@/components/site/StatusTag.vue";
import FinalCta from "@/components/site/FinalCta.vue";
import SegmentedPill from "@/components/site/SegmentedPill.vue";
import UiCard from "@/components/ui/Card.vue";
import Switch from "@/components/ui/Switch.vue";
import Presence from "@/components/pricing/presence.vue";
import Share from "@/components/pricing/share.vue";
import Workspaces from "@/components/pricing/workspaces.vue";
import History from "@/components/pricing/history.vue";
import Encryption from "@/components/pricing/encryption.vue";
import { plans, comparison } from "@/content/plans.js";
import { links, status, syncCta } from "@/content/site.js";

onMounted(() => {
    document.title = "Beaver Sync: encrypted sync and collaboration";
});

/* ── Plans ───────────────────────────────────────────────────── */
const audience = ref("personal");
const yearly = ref(false);
const showCompare = ref(false);

const shown = computed(() =>
    plans.filter((p) => p.audience === audience.value),
);

function monthly(plan) {
    if (plan.price.monthly === null) return null;
    return yearly.value
        ? Math.round(plan.price.yearly / 12)
        : plan.price.monthly;
}
function saving(plan) {
    if (!plan.price.monthly || !yearly.value) return 0;
    return plan.price.monthly * 12 - plan.price.yearly;
}
function ctaProps(plan) {
    if (plan.cta.contact) return { href: links.contactSales };
    if (plan.cta.to) return { to: plan.cta.to };
    return links.syncSignup.startsWith("/")
        ? { to: links.syncSignup }
        : { href: links.syncSignup };
}

/* ── Content ─────────────────────────────────────────────────── */
const steps = [
    {
        title: "Your device encrypts",
        text: "Each note is locked with a key that is made from your passphrase and never leaves your devices.",
    },
    {
        title: "We store the lock, not the note",
        text: "Beaver Sync holds only encrypted data. We can't read it, search it or hand it over in readable form.",
    },
    {
        title: "Your other devices unlock",
        text: "Sign in on a new device, enter your passphrase, and your notes decrypt there.",
    },
];

const features = [
    {
        title: "Edit together, live",
        text: "See collaborators' cursors and changes as they happen, in any shared note.",
        demo: Presence,
    },
    {
        title: "Share with the right access",
        text: "Send a link, set viewer or editor roles, and invite guests without giving them a seat.",
        demo: Share,
    },
    {
        title: "Workspaces for teams",
        text: "Keep each team's notes in their own workspace, with permissions to match.",
        demo: Workspaces,
    },
    {
        title: "Go back in time",
        text: "Step through earlier versions of a note and restore the one you want.",
        demo: History,
    },
];
</script>

<template>
    <!-- Hero -->
    <section class="wrap pb-20 pt-16 sm:pt-24">
        <div class="hero-entrance max-w-3xl">
            <StatusTag :status="status.sync" class="mb-6" />
            <h1 class="display">Sync your notes without handing them over.</h1>
            <p class="lead mt-6 max-w-xl">
                Beaver Sync keeps your notes on every device and lets your team
                edit together. It's end-to-end encrypted, so even we can't read
                what you store.
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-3">
                <BtnLink :to="syncCta.to" size="lg">{{ syncCta.label }}</BtnLink>
                <BtnLink href="#how" variant="secondary" size="lg">How it works</BtnLink>
            </div>
            <p class="mt-4 text-sm text-faint">
                Plans from $4 a month. Folder sync stays free.
            </p>
        </div>
    </section>

    <!-- How it works: a real sequence, so the steps are numbered -->
    <section id="how" class="section border-t border-line bg-surface">
        <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
                <h2 class="h2">Zero-knowledge, in three steps.</h2>
                <p class="lead mt-4">
                    Sync uses ML-KEM-768 with AES-256-GCM, a post-quantum
                    scheme. The code is open, so you can check it.
                </p>
                <div class="mt-8 max-w-xs">
                    <Encryption />
                </div>
            </div>
            <ol class="space-y-0">
                <li
                    v-for="(s, i) in steps"
                    :key="s.title"
                    class="flex gap-5 border-t border-line py-6 first:border-t-0 first:pt-0"
                >
                    <span
                        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-sm font-medium text-ink"
                        aria-hidden="true"
                    >
                        {{ i + 1 }}
                    </span>
                    <div>
                        <h3 class="h3">{{ s.title }}</h3>
                        <p class="body mt-2 max-w-md">{{ s.text }}</p>
                    </div>
                </li>
            </ol>
        </div>
    </section>

    <!-- What you get -->
    <section class="section">
        <div class="wrap">
            <div class="max-w-2xl">
                <h2 class="h2">Built for working together, privately.</h2>
                <p class="lead mt-4">
                    Everything below is encrypted the same way, whether you're
                    syncing for yourself or running a team.
                </p>
            </div>
            <div class="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-2">
                <div v-for="f in features" :key="f.title">
                    <div class="mb-6 rounded-2xl border border-line bg-surface p-4 sm:p-6">
                        <component :is="f.demo" />
                    </div>
                    <h3 class="h3">{{ f.title }}</h3>
                    <p class="body mt-2 max-w-md">{{ f.text }}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Plans -->
    <section id="plans" class="section border-t border-line">
        <div class="wrap">
            <div class="flex flex-wrap items-end justify-between gap-6">
                <div class="max-w-2xl">
                    <h2 class="h2">Pick a plan, or stay free.</h2>
                    <p class="lead mt-4">
                        Beaver Notes is free with no limits on notes or devices.
                        Pay only if you want hosted sync, version history or
                        shared workspaces.
                    </p>
                </div>
                <div class="inline-flex items-center gap-3 text-sm text-muted">
                    <span :class="!yearly ? 'text-ink' : ''">Monthly</span>
                    <Switch
                        :model-value="yearly"
                        id="billing-switch"
                        @update:model-value="(v) => (yearly = v)"
                    />
                    <span :class="yearly ? 'text-ink' : ''">Yearly</span>
                </div>
            </div>

            <div class="mt-8">
                <SegmentedPill
                    v-model="audience"
                    aria-label="Plan type"
                    :options="[
                        { value: 'personal', label: 'Personal' },
                        { value: 'business', label: 'Business' },
                    ]"
                />
            </div>

            <div
                class="mt-8 grid gap-4"
                :class="shown.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'"
            >
                <UiCard
                    v-for="plan in shown"
                    :key="plan.id"
                    tag="article"
                    padding="p-6"
                    class="flex flex-col"
                    :class="plan.popular ? 'ring-1 ring-primary/50' : ''"
                >
                    <h3 class="h3">{{ plan.name }}</h3>
                    <p class="body mt-1 min-h-[2.75rem]">{{ plan.bestFor }}</p>

                    <p class="mt-5 flex items-baseline gap-1.5">
                        <template v-if="monthly(plan) === null">
                            <span class="text-3xl font-semibold tracking-tight text-ink">Custom</span>
                        </template>
                        <template v-else>
                            <span class="text-4xl font-semibold tracking-tight text-ink">${{ monthly(plan) }}</span>
                            <span class="text-sm text-muted">
                                {{ plan.perSeat ? "per seat / month" : "per month" }}
                            </span>
                        </template>
                    </p>
                    <p class="mt-1 min-h-[1.25rem] text-xs text-muted">
                        <template v-if="saving(plan)">
                            Billed ${{ plan.price.yearly }}{{ plan.perSeat ? " per seat" : "" }} a year. You save ${{ saving(plan) }}.
                        </template>
                    </p>

                    <BtnLink
                        v-bind="ctaProps(plan)"
                        :variant="plan.cta.variant"
                        class="mt-5 w-full"
                    >
                        {{ plan.cta.label }}
                    </BtnLink>

                    <ul class="mt-6 space-y-3 border-t border-line pt-6 text-sm text-ink">
                        <li v-for="h in plan.highlights" :key="h" class="flex gap-3">
                            <RiCheckLine class="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                            {{ h }}
                        </li>
                    </ul>
                </UiCard>
            </div>
            <p class="mt-4 text-xs text-faint">
                Prices are in US dollars and exclude VAT or sales tax.
            </p>

            <div class="mt-10">
                <BtnLink variant="ghost" @click.prevent="showCompare = !showCompare" href="#compare">
                    {{ showCompare ? "Hide full comparison" : "Compare all plans" }}
                </BtnLink>
            </div>

            <div v-if="showCompare" id="compare" class="mt-6 overflow-x-auto">
                <table class="w-full min-w-[720px] border-collapse text-left text-sm">
                    <thead>
                        <tr class="border-b border-line">
                            <th scope="col" class="w-[28%] py-3 pr-4 font-medium text-muted">
                                <span class="sr-only">Feature</span>
                            </th>
                            <th
                                v-for="p in plans"
                                :key="p.id"
                                scope="col"
                                class="px-3 py-3 font-semibold text-ink"
                            >
                                {{ p.name }}
                            </th>
                        </tr>
                    </thead>
                    <tbody v-for="group in comparison" :key="group.section">
                        <tr>
                            <th
                                colspan="6"
                                scope="colgroup"
                                class="pb-2 pt-8 text-left text-sm font-semibold text-ink"
                            >
                                {{ group.section }}
                            </th>
                        </tr>
                        <tr
                            v-for="row in group.rows"
                            :key="row.label"
                            class="border-t border-line"
                        >
                            <th scope="row" class="py-3 pr-4 font-normal text-muted">
                                {{ row.label }}
                                <span v-if="row.note" class="mt-0.5 block text-xs text-faint">
                                    {{ row.note }}
                                </span>
                            </th>
                            <td
                                v-for="(v, i) in row.values"
                                :key="i"
                                class="px-3 py-3 text-ink"
                            >
                                <RiCheckLine
                                    v-if="v === true"
                                    class="h-4 w-4 text-brand-ink"
                                />
                                <RiSubtractLine
                                    v-else-if="v === false"
                                    class="h-4 w-4 text-faint"
                                />
                                <span v-else>{{ v }}</span>
                                <span v-if="v === true" class="sr-only">Included</span>
                                <span v-else-if="v === false" class="sr-only">Not included</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p class="mt-12 flex items-center gap-2 text-sm text-muted">
                <RiLockLine class="h-4 w-4" aria-hidden="true" />
                Every paid plan uses the same zero-knowledge encryption.
            </p>
        </div>
    </section>

    <FinalCta
        title="Start free. Sync when you're ready."
        lead="Download Beaver, use it as long as you like, and add Sync whenever you want your notes everywhere."
    />
</template>
