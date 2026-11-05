<template>
    <div class="mx-auto max-w-6xl px-6 lg:px-8 pt-32 pb-24">
        <!-- Hero — from Sync -->
        <div class="max-w-2xl mx-auto text-center">
            <div
                class="inline-flex items-center gap-2 mb-6 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/30"
            >
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                In private beta · Public launch September 2026
            </div>
            <h1
                class="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
                style="letter-spacing: -0.02em"
            >
                Sync your notes. Keep your data.
            </h1>
            <p
                class="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-200"
            >
                Every other app makes you choose: your privacy or your
                convenience. Beaver says you shouldn't have to. Start free with
                folder sync, or let us host it from $4/month.
            </p>
            <div
                class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
                <a
                    href="#pricing"
                    class="rounded-xl bg-amber-400 px-5 py-2.5 text-md font-semibold text-white shadow-sm transition hover:bg-amber-400/90 hover:shadow-md active:scale-[0.97]"
                >
                    See plans & pricing
                </a>
                <a
                    href="https://blog.beavernotes.com/2026/08/09/What's-new-at-beaver.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-xl px-5 py-2.5 text-md font-semibold text-neutral-700 dark:text-neutral-200 ring-1 ring-neutral-900/10 dark:ring-neutral-300/20 transition hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-[0.97]"
                >
                    Read the announcement
                </a>
            </div>
        </div>

        <div class="mt-28">
            <div
                class="mx-auto max-w-7xl px-6 lg:px-8"
            >
                <DeviceMockup />
            </div>
            <div class="max-w-2xl">
                <h2
                    class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
                    style="letter-spacing: -0.02em"
                >
                    Everything you need. Nothing you don't.
                </h2>
                <p class="mt-4 text-neutral-600 dark:text-neutral-300">
                    The features you expect from a modern workspace — without
                    the data tradeoffs that come with them.
                </p>
            </div>
            <div
                class="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4 pt-4 pb-4 max-w-6xl mx-auto"
            >
                <div
                    class="flex-col md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-xl flex justify-center"
                >
                    <p
                        class="text-3xl font-bold py-2 text-left text-neutral-800 dark:text-white"
                    >
                        Sync everywhere. No data harvesting.
                    </p>
                    <p
                        class="text-neutral-700 dark:text-neutral-100 text-left mb-4"
                    >
                        All your notes and workspaces are always in sync across
                        your devices and your teams.
                    </p>
                    <SyncDemo />
                </div>
                <div
                    class="flex-col md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-xl flex justify-center"
                >
                    <p
                        class="text-3xl font-bold py-2 text-left text-neutral-800 dark:text-white"
                    >
                        Collaborate without exposing your data.
                    </p>
                    <p
                        class="text-neutral-700 dark:text-neutral-100 text-left mb-4"
                    >
                        Share notes and workspaces protected by end-to-end
                        encryption. Only you and the people you choose can see
                        what’s inside.
                    </p>
                    <OrbitCard />
                </div>
                <div
                    class="flex-col md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-xl flex justify-center"
                >
                    <p
                        class="text-3xl font-bold py-2 text-left text-neutral-800 dark:text-white"
                    >
                        AI that helps you think, without replacing your brain.
                    </p>
                    <p
                        class="text-neutral-700 dark:text-neutral-100 text-left mb-4"
                    >
                        Search, transcribe, and organize with AI that runs on
                        your device. For bigger questions, optional cloud AI
                        sends only what’s needed, and deletes it immediately.
                    </p>
                    <BeaverCharacter />
                </div>
                <div
                    class="md:row-span-2 md:col-span-2 shadow border dark:border-neutral-600 p-4 rounded-xl flex justify-center"
                ></div>
            </div>
        </div>

        <!-- Two ways to sync — new, clarifies Folder sync vs Beaver Sync -->
        <div class="mt-28 grid gap-4 lg:grid-cols-2">
            <div
                class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
            >
                <p class="text-sm font-semibold text-amber-500 mb-2">
                    Free, no account
                </p>
                <p
                    class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                    style="letter-spacing: -0.01em"
                >
                    Folder sync
                </p>
                <p
                    class="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                >
                    Point Beaver at a folder you already own — iCloud, Dropbox,
                    OneDrive or a NAS. Encrypted on device before it leaves,
                    synced by the cloud you already trust. No account, no
                    server.
                </p>
                <ul
                    class="space-y-2 text-sm text-neutral-600 dark:text-neutral-300"
                >
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> Encrypted at
                        source (AES-256-GCM + XChaCha20)
                    </li>
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> Works offline, no
                        vendor lock-in
                    </li>
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> Bring your notes
                        or skip for now
                    </li>
                </ul>
                <Encryption class="mt-6" />
            </div>
            <div
                class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
            >
                <p class="text-sm font-semibold text-amber-500 mb-2">
                    Hosted, zero-knowledge
                </p>
                <p
                    class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                    style="letter-spacing: -0.01em"
                >
                    Beaver Sync
                </p>
                <p
                    class="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                >
                    Hosted encrypted sync with version history, real-time
                    collaboration, workspaces & permissions. Zero-knowledge,
                    post-quantum (ML-KEM) — even we can't read it.
                </p>
                <ul
                    class="space-y-2 text-sm text-neutral-600 dark:text-neutral-300"
                >
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> 10 GB → 100 GB +
                        25 GB/seat + Custom
                    </li>
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> 30 days → 1 year →
                        Custom version history
                    </li>
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span> Unlimited devices
                        on all plans
                    </li>
                </ul>
                <History class="mt-6" />
            </div>
        </div>

        <!-- Collaboration & Workspaces -->
        <div class="mt-28">
            <div class="max-w-2xl">
                <p class="text-sm font-semibold text-amber-500 mb-2">
                    Collaboration
                </p>
                <h2
                    class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
                    style="letter-spacing: -0.02em"
                >
                    Collaboration without compromise.
                </h2>
                <p class="mt-4 text-neutral-600 dark:text-neutral-300">
                    Real-time multiplayer editing on every plan. Workspaces,
                    permissions, and admin tools scale with your team — all
                    encrypted, all private.
                </p>
            </div>
            <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div
                    v-for="item in collabItems"
                    :key="item.title"
                    class="shadow border dark:border-neutral-600 p-6 rounded-xl bg-white dark:bg-neutral-900 flex flex-col"
                >
                    <div
                        class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10 mb-4"
                    >
                        <component
                            :is="item.icon"
                            class="w-5 h-5 text-amber-500"
                        />
                    </div>
                    <p
                        class="text-lg font-bold text-neutral-800 dark:text-white mb-1"
                        style="letter-spacing: -0.01em"
                    >
                        {{ item.title }}
                    </p>
                    <p
                        class="text-sm text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                    >
                        {{ item.description }}
                    </p>
                    <component v-if="item.demo" :is="item.demo" class="mb-4" />
                    <span
                        class="mt-auto inline-flex w-fit items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full"
                        :class="
                            item.plans === 'All plans'
                                ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                                : 'bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300'
                        "
                    >
                        {{ item.plans }}
                    </span>
                </div>
            </div>
        </div>

        <!-- AI -->
        <div class="mt-28">
            <div class="max-w-2xl">
                <p class="text-sm font-semibold text-amber-500 mb-2">AI</p>
                <h2
                    class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
                    style="letter-spacing: -0.02em"
                >
                    Two ways to sync. Both private.
                </h2>
                <p class="mt-4 text-neutral-600 dark:text-neutral-300">
                    Two layers: on-device AI that never leaves your machine, and
                    optional cloud AI with zero data retention. Your choice,
                    your rules.
                </p>
            </div>
            <div class="mt-10 grid gap-4 lg:grid-cols-2">
                <div
                    class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
                >
                    <div class="flex items-center justify-between mb-4">
                        <div
                            class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                        >
                            <RiCpuLine class="w-5 h-5 text-amber-500" />
                        </div>
                        <span
                            class="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400"
                        >
                            Available now
                        </span>
                    </div>
                    <p
                        class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                        style="letter-spacing: -0.01em"
                    >
                        On-device
                    </p>
                    <p
                        class="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                    >
                        Small local models handle embeddings, ranking, and
                        speech-to-text (Type Whisper) right on your machine. No
                        account, no network call, nothing leaves your device.
                        Under 100 MB of storage, about 1 GB of RAM.
                    </p>
                    <ul
                        class="space-y-2 text-sm text-neutral-600 dark:text-neutral-300"
                    >
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Semantic search across your notes
                        </li>
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Audio note transcription with Type Whisper
                        </li>
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Smarter classification & ranking as you search
                        </li>
                    </ul>
                </div>
                <div
                    class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
                >
                    <div class="flex items-center justify-between mb-4">
                        <div
                            class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                        >
                            <RiCloudLine class="w-5 h-5 text-amber-500" />
                        </div>
                        <span
                            class="text-xs font-medium px-2 py-0.5 rounded-full bg-neutral-200/60 dark:bg-neutral-700/60 text-neutral-600 dark:text-neutral-300"
                        >
                            Roadmap
                        </span>
                    </div>
                    <p
                        class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                        style="letter-spacing: -0.01em"
                    >
                        Cloud
                    </p>
                    <p
                        class="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                    >
                        For heavier questions, we're evaluating European
                        providers with zero data retention and renewable energy,
                        only the relevant slice of your notes is sent,
                        processed, and immediately deleted. Your workspace never
                        leaves your device wholesale.
                    </p>
                    <ul
                        class="space-y-2 text-sm text-neutral-600 dark:text-neutral-300"
                    >
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Evaluating Mistral & Regolo as partners
                        </li>
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Bring your own AI provider on any plan
                        </li>
                        <li class="flex gap-2">
                            <span class="text-amber-400">—</span>
                            Or skip AI entirely, it's fully optional
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Databases & Plugins -->
        <div class="mt-28 grid gap-4 lg:grid-cols-2">
            <div
                class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
            >
                <div class="flex items-center justify-between mb-4">
                    <div
                        class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                    >
                        <RiDatabase2Line class="w-5 h-5 text-amber-500" />
                    </div>
                    <span
                        class="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-500 dark:text-amber-400"
                    >
                        Coming October
                    </span>
                </div>
                <p
                    class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                    style="letter-spacing: -0.01em"
                >
                    Databases
                </p>
                <p
                    class="text-neutral-700 dark:text-neutral-100 leading-relaxed"
                >
                    Flexible, Notion-style databases, with a twist. Describe
                    what you want in plain language and get a working formula,
                    fully editable afterward, or skip straight to writing your
                    own if you're already fluent.
                </p>
                <Database class="mt-6" />
            </div>
            <div
                class="shadow border dark:border-neutral-600 p-8 rounded-xl bg-white dark:bg-neutral-900"
            >
                <div class="flex items-center justify-between mb-4">
                    <div
                        class="w-11 h-11 rounded-full flex items-center justify-center bg-amber-400/10"
                    >
                        <RiPlugLine class="w-5 h-5 text-amber-500" />
                    </div>
                    <span
                        class="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-500 dark:text-amber-400"
                    >
                        Coming January
                    </span>
                </div>
                <p
                    class="text-2xl font-bold text-neutral-800 dark:text-white mb-2"
                    style="letter-spacing: -0.01em"
                >
                    Plugins
                </p>
                <p
                    class="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4"
                >
                    Sandboxed, permissioned, and split into two kinds so each
                    stays predictable:
                </p>
                <ul
                    class="space-y-2 text-sm text-neutral-600 dark:text-neutral-300"
                >
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span>
                        <span
                            ><strong
                                class="text-neutral-800 dark:text-neutral-100"
                                >Plugins</strong
                            >
                            add new blocks and UI inside the editor, but can't
                            touch the rest of the app.</span
                        >
                    </li>
                    <li class="flex gap-2">
                        <span class="text-amber-400">—</span>
                        <span
                            ><strong
                                class="text-neutral-800 dark:text-neutral-100"
                                >Integrations</strong
                            >
                            connect your whole workspace to outside tools (like
                            pulling GitHub issues into a database), without
                            adding editor UI.</span
                        >
                    </li>
                </ul>
                <Plugins class="mt-6" />
            </div>
        </div>

        <!-- Divider -->
        <hr class="mt-28 border-neutral-200 dark:border-neutral-700" />

        <!-- Pricing -->
        <div id="pricing" class="pt-16 scroll-mt-24">
            <div class="max-w-2xl mx-auto text-center">
                <h2
                    class="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl"
                    style="letter-spacing: -0.02em"
                >
                    Pricing
                </h2>
                <p
                    class="mt-4 text-lg leading-8 text-neutral-600 dark:text-neutral-200"
                >
                    Beaver Notes is free, forever, with no account required and
                    no limits on notes or devices. If you want built-in
                    encrypted sync or shared workspaces, these plans have you
                    covered.
                </p>
            </div>

            <h3 class="sr-only">
                Beaver Notes pricing plans: Free, Starter, Pro, Team, and
                Enterprise
            </h3>

            <!-- Persona Toggle -->
            <div class="mt-10 flex justify-center">
                <div
                    class="relative inline-flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-full p-1"
                >
                    <span
                        class="absolute inset-y-1 w-[calc(50%-2px)] bg-white dark:bg-neutral-900 rounded-full shadow-sm"
                        :class="
                            persona === 'individual'
                                ? 'left-1'
                                : 'left-[calc(50%+1px)]'
                        "
                        style="
                            transition: all 300ms cubic-bezier(0.22, 1, 0.36, 1);
                        "
                    ></span>
                    <button
                        @click="persona = 'individual'"
                        class="relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 z-5 active:scale-[0.97]"
                        :class="
                            persona === 'individual'
                                ? 'text-neutral-900 dark:text-white'
                                : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                        "
                    >
                        Personal
                    </button>
                    <button
                        @click="persona = 'team'"
                        class="relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 z-5 active:scale-[0.97]"
                        :class="
                            persona === 'team'
                                ? 'text-neutral-900 dark:text-white'
                                : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                        "
                    >
                        Business
                    </button>
                </div>
            </div>

            <!-- Billing Switch -->
            <div class="mt-5 flex justify-center">
                <label class="inline-flex items-center gap-3 cursor-pointer">
                    <span
                        class="text-sm font-medium text-neutral-600 dark:text-neutral-300 select-none"
                    >
                        Early billing
                    </span>
                    <Switch
                        :model-value="billing === 'yearly'"
                        @update:model-value="toggleBilling"
                        id="early-billing-switch"
                    />
                </label>
            </div>

            <!-- Unified plan cards: same markup for Personal and Business views -->
            <div
                class="mt-10 grid grid-cols-1 gap-4 mx-auto items-start"
                :class="
                    displayedPlans.length === 3
                        ? 'sm:grid-cols-3 max-w-4xl'
                        : 'sm:grid-cols-2 max-w-2xl'
                "
            >
                <ui-card
                    v-for="plan in displayedPlans"
                    :key="plan.name"
                    hover
                    data-tour="sync-plans"
                    class="text-left rounded-[28px] border p-5 flex flex-col shadow-sticker"
                    :class="[
                        plan.popular
                            ? 'border-2 border-primary'
                            : 'border-neutral-200 dark:border-neutral-700',
                        plan.name === 'Free'
                            ? 'bg-sticker-yellow/60 dark:bg-yellow-900/30'
                            : plan.name === 'Starter'
                              ? 'bg-sticker-green/50 dark:bg-green-900/30'
                              : plan.name === 'Pro'
                                ? 'bg-sticker-coral/40 dark:bg-red-900/30'
                                : plan.name === 'Team'
                                  ? 'bg-sticker-blue/60 dark:bg-blue-900/30'
                                  : 'bg-white dark:bg-neutral-900',
                    ]"
                >
                    <div
                        class="text-[15px] font-medium text-neutral-900 dark:text-white mb-0.5"
                    >
                        {{ plan.name }}
                    </div>
                    <div class="text-[11px] text-neutral-400 mb-3 leading-snug">
                        {{ plan.bestFor }}
                    </div>

                    <div
                        class="text-[26px] font-medium text-neutral-900 dark:text-white leading-none mb-3 min-h-[32px]"
                    >
                        <template v-if="plan.price.monthly === null">
                            <span class="text-2xl">Custom</span>
                        </template>
                        <template
                            v-else-if="
                                plan.price.monthly > 0 && billing === 'yearly'
                            "
                        >
                            <div class="flex items-baseline gap-2 flex-wrap">
                                <span
                                    class="text-[15px] font-normal text-neutral-400 line-through decoration-red-500"
                                >
                                    ${{ plan.price.monthly }}
                                </span>
                                <span
                                    class="text-3xl font-bold tracking-tight tabular-nums"
                                >
                                    ${{ animatedPrices[plan.name] }}
                                </span>
                                <sup
                                    class="text-[13px] font-normal text-neutral-400 -ml-1.5"
                                    >*</sup
                                >
                                <sub
                                    class="text-[11px] font-normal text-neutral-400"
                                    >{{ perSeat(plan) }}/mo</sub
                                >
                            </div>
                            <div
                                class="inline-block mt-1 text-[10.5px] font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full"
                            >
                                Save ${{ savingsAmount(plan)
                                }}{{ perSeat(plan) }}/yr - billed ${{
                                    plan.price.yearly
                                }}{{ perSeat(plan) }}/yr
                            </div>
                        </template>
                        <template v-else-if="plan.price.monthly === 0">
                            $0
                            <sub
                                class="text-[11px] font-normal text-neutral-400"
                                >/mo</sub
                            >
                        </template>
                        <template v-else>
                            ${{ animatedPrices[plan.name]
                            }}<sup
                                class="text-[13px] font-normal text-neutral-400"
                                >*</sup
                            >
                            <sub
                                class="text-[11px] font-normal text-neutral-400"
                                >{{ perSeat(plan) }}/mo</sub
                            >
                        </template>
                    </div>
                    <hr
                        class="border-t border-neutral-200 dark:border-neutral-700 mb-3"
                    />

                    <template
                        v-for="(group, gIdx) in plan.featureGroups"
                        :key="gIdx"
                    >
                        <p
                            class="text-[9px] font-medium uppercase tracking-wider text-neutral-400 mb-1.5"
                            :class="gIdx > 0 ? 'mt-2.5' : ''"
                        >
                            {{ group.section }}
                        </p>
                        <div
                            v-for="(item, fIdx) in group.items"
                            :key="fIdx"
                            class="flex items-start gap-1.5 mb-1.5 text-[11px] text-neutral-600 dark:text-neutral-300 leading-snug"
                        >
                            <svg
                                v-if="item.check"
                                class="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="3"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                            <svg
                                v-else
                                class="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-600 mt-0.5 flex-shrink-0"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2.5"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                            <span>{{ item.label }}</span>
                            <sup
                                v-if="item.mark"
                                class="text-[9px] text-neutral-400"
                                >{{ item.mark }}</sup
                            >
                            <span v-if="item.note">{{ item.note }}</span>
                        </div>
                    </template>

                    <button
                        class="w-full py-2.5 rounded-xl text-[12.5px] font-medium text-center transition-all active:scale-[0.97] hover:opacity-85 mt-4"
                        :class="
                            plan.cta.style === 'solid'
                                ? 'bg-primary text-white'
                                : 'bg-primary/10 text-primary'
                        "
                    >
                        {{ plan.cta.label }}
                    </button>
                </ui-card>
            </div>

            <!-- Always-visible footnotes (referenced by both the cards and the table) -->
            <div
                class="mt-6 max-w-xl mx-auto text-left text-[10.5px] text-neutral-400 leading-relaxed space-y-0.5"
            >
                <p>* Prices exclude VAT / applicable sales tax.</p>
                <p>
                    <sup>1</sup> You can join a note you're invited to for free,
                    inviting others yourself requires a paid plan, and an
                    account is needed to accept an invite.
                </p>
                <p>
                    <sup>2</sup> Guests can view or comment without a full seat.
                    Every Plan can join as a Guest.
                </p>
            </div>

            <!-- Compare all plans -->
            <div class="mt-8 flex justify-center">
                <button
                    class="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-full transition-all active:scale-[0.97]"
                    @click="showComparison = !showComparison"
                >
                    {{
                        showComparison
                            ? "Hide full comparison"
                            : "Compare all plans"
                    }}
                    <svg
                        class="w-3.5 h-3.5 transition-transform"
                        :class="{ 'rotate-180': showComparison }"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </button>
            </div>

            <div v-if="showComparison" data-tour="compare" class="mt-8">
                <div class="overflow-x-auto pb-4">
                    <div
                        class="grid grid-cols-[160px_repeat(5,minmax(0,1fr))] min-w-[700px] border border-neutral-200 dark:border-neutral-700 rounded-[28px] overflow-hidden shadow-sticker bg-sticker-blue/20 dark:bg-blue-900/20"
                    >
                        <div
                            class="p-3.5 bg-neutral-50 dark:bg-neutral-800 border-b-2 border-r border-neutral-200 dark:border-neutral-700"
                        ></div>
                        <div
                            v-for="(plan, idx) in tablePlans"
                            :key="plan.name"
                            class="flex flex-col items-start gap-1 p-3.5 bg-neutral-50 dark:bg-neutral-800 border-b-2 border-neutral-200 dark:border-neutral-700"
                            :class="[
                                plan.popular
                                    ? 'border-t-2 border-t-primary'
                                    : '',
                                idx === tablePlans.length - 1 ? '' : 'border-r',
                                'border-r-neutral-200 dark:border-r-neutral-700',
                            ]"
                        >
                            <div
                                class="text-[15px] font-medium text-neutral-900 dark:text-white"
                            >
                                {{ plan.name }}
                            </div>
                            <div class="text-sm font-medium">
                                <template v-if="plan.price.monthly !== null">
                                    <template
                                        v-if="
                                            billing === 'yearly' &&
                                            plan.price.monthly > 0
                                        "
                                    >
                                        <div class="flex items-baseline gap-1">
                                            <span
                                                class="text-xs font-normal text-neutral-400 line-through decoration-red-500"
                                                >${{ plan.price.monthly }}</span
                                            >
                                            <span class="tabular-nums"
                                                >${{
                                                    animatedPrices[plan.name]
                                                }}</span
                                            >
                                            <sup
                                                class="text-[10px] text-neutral-400"
                                                >*</sup
                                            >
                                            <span>{{ perSeat(plan) }}/mo</span>
                                        </div>
                                        <div
                                            class="inline-block mt-1 text-[9.5px] font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded-full"
                                        >
                                            Save ${{ savingsAmount(plan)
                                            }}{{ perSeat(plan) }}/yr
                                        </div>
                                    </template>
                                    <template
                                        v-else-if="plan.price.monthly === 0"
                                    >
                                        ${{ animatedPrices[plan.name]
                                        }}<span>{{ perSeat(plan) }}/mo</span>
                                    </template>
                                    <template v-else>
                                        ${{ animatedPrices[plan.name]
                                        }}<sup
                                            class="text-[10px] text-neutral-400"
                                            >*</sup
                                        ><span>{{ perSeat(plan) }}/mo</span>
                                    </template>
                                </template>
                                <template v-else>
                                    <span class="text-sm">Custom</span>
                                </template>
                            </div>
                        </div>

                        <template
                            v-for="(row, rIdx) in comparisonRows"
                            :key="rIdx"
                        >
                            <div
                                v-if="row.type === 'section'"
                                class="col-span-full bg-neutral-50 dark:bg-neutral-800 text-[10px] font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500 px-3 py-1.5"
                            >
                                {{ row.label }}
                            </div>

                            <template v-if="row.type === 'feature'">
                                <div
                                    class="flex items-center px-3 py-2.5 text-xs text-neutral-600 dark:text-neutral-300 border-b border-r border-neutral-200 dark:border-neutral-700"
                                >
                                    {{ row.label }}
                                    <sup
                                        v-if="row.labelMark"
                                        class="text-[9px] text-neutral-400 ml-0.5"
                                        >{{ row.labelMark }}</sup
                                    >
                                </div>
                                <div
                                    v-for="(val, cIdx) in row.values"
                                    :key="cIdx"
                                    class="flex items-center justify-center px-3 py-2.5 border-neutral-200 dark:border-neutral-700"
                                    :class="[
                                        cIdx === row.values.length - 1
                                            ? ''
                                            : 'border-r',
                                        'border-b',
                                    ]"
                                >
                                    <template v-if="val === true">
                                        <svg
                                            class="w-4 h-4 text-green-500"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="2.5"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        <sup
                                            v-if="row.marks && row.marks[cIdx]"
                                            class="text-[9px] text-neutral-400 ml-0.5"
                                            >{{ row.marks[cIdx] }}</sup
                                        >
                                    </template>
                                    <svg
                                        v-else-if="val === false"
                                        class="w-4 h-4 text-neutral-300 dark:text-neutral-600"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                    <span
                                        v-else
                                        class="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight text-center"
                                    >
                                        {{ val }}
                                        <sup
                                            v-if="row.marks && row.marks[cIdx]"
                                            class="text-[9px] text-neutral-400"
                                            >{{ row.marks[cIdx] }}</sup
                                        >
                                    </span>
                                </div>
                            </template>
                        </template>
                    </div>
                </div>
            </div>

            <div class="mt-16 text-center">
                <h3
                    class="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white"
                    style="letter-spacing: -0.02em"
                >
                    Ready when you are.
                </h3>
                <p class="mt-3 text-neutral-600 dark:text-neutral-300">
                    Start free with Folder sync, or let us host it starting at
                    $4/month. Your data, your rules.
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onUnmounted, markRaw } from "vue";
import DeviceMockup from "@/components/pricing/DeviceMockup.vue";
import Switch from "@/components/ui/Switch.vue";
import OrbitCard from "./components/sync/OrbitCard.vue";
import BeaverCharacter from "./components/ui/BeaverCharacter.vue";
import SyncDemo from "./components/home/cards/sync.vue";
import Presence from "./components/pricing/presence.vue";
import Share from "./components/pricing/share.vue";
import Workspaces from "./components/pricing/workspaces.vue";
import History from "./components/pricing/history.vue";
import Encryption from "./components/pricing/encryption.vue";
import Database from "./components/pricing/database.vue";
import Plugins from "./components/pricing/plugins.vue";
import {
    RiRefreshLine,
    RiFolderLine,
    RiUserAddLine,
    RiVipCrownLine,
    RiCpuLine,
    RiCloudLine,
    RiDatabase2Line,
    RiPlugLine,
} from "@remixicon/vue";

const billing = ref("monthly");
const persona = ref("individual");
const showComparison = ref(false);

const collabItems = [
    {
        title: "Real-time editing",
        description: "Multiplayer editing on any document, live.",
        plans: "All plans",
        icon: markRaw(RiRefreshLine),
        demo: markRaw(Presence),
    },
    {
        title: "Workspaces",
        description: "A shared space for your team's notes.",
        plans: "All plans",
        icon: markRaw(RiFolderLine),
        demo: markRaw(Workspaces),
    },
    {
        title: "Guest access",
        description: "Loop in someone outside your organization.",
        plans: "Team & Enterprise",
        icon: markRaw(RiUserAddLine),
        demo: markRaw(Share),
    },
    {
        title: "SSO, SAML & audit logs",
        description: "Admin dashboards, plus enterprise identity & logging.",
        plans: "Enterprise",
        icon: markRaw(RiVipCrownLine),
    },
];

const plans = [
    {
        name: "Free",
        price: { monthly: 0, yearly: 0 },
        bestFor: "Personal projects and life",
        popular: false,
        cta: { label: "Sign up", style: "outline" },
        featureGroups: [
            {
                section: "Notes",
                items: [
                    { label: "Notes & editor", check: true },
                    { label: "Version history", check: false },
                ],
            },
            {
                section: "AI",
                items: [{ label: "AI assistant", check: true, note: "(BYOK)" }],
            },
            {
                section: "Sync",
                items: [{ label: "Encrypted sync", check: false }],
            },
            {
                section: "Collaboration",
                items: [
                    {
                        label: "Share notes & edit together",
                        check: true,
                        mark: "1",
                    },
                    { label: "Workspaces", check: false },
                    { label: "Guest access", check: false, mark: "2" },
                ],
            },
            {
                section: "Other",
                items: [
                    { label: "GDPR export", check: true },
                    { label: "Admin dashboard", check: false },
                ],
            },
        ],
    },
    {
        name: "Starter",
        price: { monthly: 4, yearly: 38 },
        bestFor: "Individuals who want sync",
        popular: false,
        cta: { label: "Get started", style: "outline" },
        featureGroups: [
            {
                section: "Notes",
                items: [
                    { label: "Notes & editor", check: true },
                    { label: "Version history", check: true, note: "30 days" },
                ],
            },
            {
                section: "AI",
                items: [{ label: "AI assistant", check: true }],
            },
            {
                section: "Sync",
                items: [
                    {
                        label: "Encrypted sync",
                        check: true,
                        note: "10 GB",
                    },
                ],
            },
            {
                section: "Collaboration",
                items: [
                    { label: "Share notes & edit together", check: true },
                    { label: "Workspaces", check: false },
                    { label: "Guest access", check: false, mark: "2" },
                ],
            },
            {
                section: "Other",
                items: [
                    { label: "GDPR export", check: true },
                    { label: "Admin dashboard", check: false },
                ],
            },
        ],
    },
    {
        name: "Pro",
        price: { monthly: 9, yearly: 86 },
        bestFor: "Power users who need it all",
        popular: true,
        cta: { label: "Get started", style: "solid" },
        featureGroups: [
            {
                section: "Notes",
                items: [
                    { label: "Notes & editor", check: true },
                    { label: "Version history", check: true, note: "1 year" },
                ],
            },
            {
                section: "AI",
                items: [{ label: "AI assistant", check: true }],
            },
            {
                section: "Sync",
                items: [
                    {
                        label: "Encrypted sync",
                        check: true,
                        note: "50 GB",
                    },
                ],
            },
            {
                section: "Collaboration",
                items: [
                    { label: "Share notes & edit together", check: true },
                    { label: "Workspaces", check: false },
                    { label: "Guest access", check: false, mark: "2" },
                ],
            },
            {
                section: "Other",
                items: [
                    { label: "GDPR export", check: true },
                    { label: "Admin dashboard", check: false },
                ],
            },
        ],
    },
    {
        name: "Team",
        price: { monthly: 12, yearly: 115 },
        bestFor: "Teams that need workspaces & permissions",
        popular: true,
        cta: { label: "Get started", style: "solid" },
        featureGroups: [
            {
                section: "Notes",
                items: [
                    { label: "Notes & editor", check: true },
                    { label: "Version history", check: true, note: "1 year" },
                ],
            },
            {
                section: "AI",
                items: [{ label: "AI assistant", check: true }],
            },
            {
                section: "Sync",
                items: [
                    {
                        label: "Encrypted sync",
                        check: true,
                        note: "100 GB + 25GB per seat",
                    },
                ],
            },
            {
                section: "Collaboration",
                items: [
                    { label: "Share notes & edit together", check: true },
                    { label: "Workspaces & permissions", check: true },
                    { label: "Guest access", check: true, mark: "2" },
                ],
            },
            {
                section: "Other",
                items: [
                    { label: "GDPR export", check: true },
                    { label: "Admin dashboard", check: true },
                ],
            },
        ],
    },
    {
        name: "Enterprise",
        price: { monthly: null, yearly: null },
        bestFor:
            "For organizations that need scalability, control, and security",
        popular: true,
        cta: { label: "Contact Sales", style: "solid" },
        featureGroups: [
            {
                section: "Notes",
                items: [
                    { label: "Notes & editor", check: true },
                    { label: "Version history", check: true, note: "Custom" },
                ],
            },
            {
                section: "AI",
                items: [
                    {
                        label: "AI assistant",
                        check: true,
                        note: "Custom limits",
                    },
                ],
            },
            {
                section: "Sync",
                items: [
                    {
                        label: "Encrypted sync",
                        check: true,
                        note: "Custom",
                    },
                ],
            },
            {
                section: "Collaboration",
                items: [
                    { label: "Share notes & edit together", check: true },
                    { label: "Workspaces & permissions", check: true },
                    { label: "Guest access", check: true, mark: "2" },
                ],
            },
            {
                section: "Other",
                items: [
                    { label: "GDPR export", check: true },
                    { label: "Admin dashboard", check: true },
                    {
                        label: "SSO / SAML, audit logs, self-hosted",
                        check: true,
                    },
                ],
            },
        ],
    },
];

const individualPlans = plans.filter((p) =>
    ["Free", "Starter", "Pro"].includes(p.name),
);
const businessPlans = plans.filter((p) =>
    ["Team", "Enterprise"].includes(p.name),
);
const displayedPlans = computed(() =>
    persona.value === "individual" ? individualPlans : businessPlans,
);

// Comparison table always shows all 5, regardless of persona view
const tablePlans = plans.map((p) => ({
    name: p.name,
    price: p.price,
    popular: p.popular,
}));

function perSeat(plan) {
    return plan.name === "Team" ? "/seat" : "";
}

function toggleBilling(checked) {
    billing.value = checked ? "yearly" : "monthly";
}

function savingsAmount(plan) {
    if (!plan.price.monthly) return 0;
    return plan.price.monthly * 12 - plan.price.yearly;
}

function targetPrice(plan, cycle) {
    if (plan.price.monthly === null) return null;
    if (cycle === "monthly") return plan.price.monthly;
    return Math.round(plan.price.yearly / 12);
}

// — Animated price counter —
const animatedPrices = reactive({});
const frameIds = {};

tablePlans.forEach((plan) => {
    if (plan.price.monthly !== null) {
        animatedPrices[plan.name] = targetPrice(plan, billing.value);
    }
});

function animateValue(planName, start, end, duration) {
    if (frameIds[planName]) cancelAnimationFrame(frameIds[planName]);
    if (start === end) {
        animatedPrices[planName] = end;
        return;
    }
    const startTime = performance.now();
    function step(timestamp) {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - (1 - progress) * (1 - progress);
        animatedPrices[planName] = Math.floor(start + (end - start) * eased);
        if (progress < 1) frameIds[planName] = requestAnimationFrame(step);
    }
    frameIds[planName] = requestAnimationFrame(step);
}

watch(billing, (newBilling) => {
    tablePlans.forEach((plan) => {
        if (plan.price.monthly === null) return;
        const target = targetPrice(plan, newBilling);
        const current = animatedPrices[plan.name] ?? target;
        animateValue(plan.name, current, target, 450);
    });
});

onUnmounted(() => {
    Object.values(frameIds).forEach(cancelAnimationFrame);
});

//  Full comparison table data
const comparisonRows = [
    { type: "section", label: "Notes & editor" },
    {
        type: "feature",
        label: "Notes & editor",
        values: [true, true, true, true, true],
    },
    {
        type: "feature",
        label: "Version history",
        values: [false, "30 days", "1 year", "1 year", "Custom"],
    },
    { type: "section", label: "AI" },
    {
        type: "feature",
        label: "AI assistant",
        values: ["BYOK", true, true, true, true],
    },
    { type: "section", label: "Sync & storage" },
    {
        type: "feature",
        label: "Zero-knowledge, post-quantum encrypted sync",
        values: ["BYO cloud", true, true, true, true],
    },
    {
        type: "feature",
        label: "Cloud storage",
        values: [false, "10 GB", "50 GB", "100 GB + 25GB per seat", "Custom"],
    },
    { type: "section", label: "Collaboration" },
    {
        type: "feature",
        label: "Share notes & edit together",
        values: [true, true, true, true, true],
        marks: { 0: "1" },
    },
    {
        type: "feature",
        label: "Team workspaces & permissions",
        values: [false, false, false, true, true],
    },
    {
        type: "feature",
        label: "Guest access",
        values: [true, true, true, true, true],
        labelMark: "2",
    },
    { type: "section", label: "Enterprise & compliance" },
    {
        type: "feature",
        label: "Admin dashboard",
        values: [false, false, false, true, true],
    },
    {
        type: "feature",
        label: "Audit logs",
        values: [false, false, false, false, true],
    },
    {
        type: "feature",
        label: "SSO / SAML",
        values: [false, false, false, false, true],
    },
    {
        type: "feature",
        label: "GDPR data export & deletion",
        values: [true, true, true, true, true],
    },
];
</script>
