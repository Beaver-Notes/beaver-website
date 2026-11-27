<script setup>
// Hero demo: a note card like the ones in the app, next to what a zero-knowledge
// server would hold. It uses real AES-256-GCM via WebCrypto with a key that is
// generated in this browser tab and never leaves it.
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
    RiBookmarkLine,
    RiShareLine,
    RiLockLine,
    RiServerLine,
} from "@remixicon/vue";
import UiCard from "@/components/ui/Card.vue";

const sample =
    "Open Beaver Sync to everyone\nMove the design review to Thursday\nAsk legal about the client contract";

const text = ref("");
const cipher = ref("");
const byteCount = ref(0);
const usingFallback = ref(false);

let key = null;
let timer = null;
let userTookOver = false;
let seq = 0;

const encoder = new TextEncoder();

function toBase64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
}

async function render() {
    const mine = ++seq;
    const bytes = encoder.encode(text.value);
    if (!bytes.length) {
        cipher.value = "";
        byteCount.value = 0;
        return;
    }
    try {
        if (!key) {
            key = await crypto.subtle.generateKey(
                { name: "AES-GCM", length: 256 },
                false,
                ["encrypt"],
            );
        }
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = new Uint8Array(
            await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes),
        );
        if (mine !== seq) return; // a newer keystroke already won
        const out = new Uint8Array(iv.length + ct.length);
        out.set(iv, 0);
        out.set(ct, iv.length);
        cipher.value = toBase64(out);
        byteCount.value = out.length;
    } catch (e) {
        // No WebCrypto (very old browser or insecure context): show random bytes instead.
        usingFallback.value = true;
        const fake = new Uint8Array(bytes.length + 28);
        for (let i = 0; i < fake.length; i++) fake[i] = Math.floor(Math.random() * 256);
        cipher.value = toBase64(fake);
        byteCount.value = fake.length;
    }
}

function onInput(e) {
    userTookOver = true;
    clearInterval(timer);
    text.value = e.target.value;
    render();
}

onMounted(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
        text.value = sample;
        render();
        return;
    }
    let i = 0;
    timer = setInterval(() => {
        if (userTookOver || i >= sample.length) {
            clearInterval(timer);
            return;
        }
        i += 1;
        text.value = sample.slice(0, i);
        render();
    }, 38);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
    <div class="grid gap-4 md:grid-cols-2">
        <!-- A note card, laid out like HomeNoteCard in the app -->
        <UiCard padding="p-0" class="flex flex-col shadow-app">
            <div class="flex-1 px-4 pt-4">
                <h3 class="text-lg font-semibold leading-tight text-ink">Q4 plan</h3>
                <div class="mb-1 mt-2 flex flex-wrap gap-1">
                    <span class="rounded-lg bg-primary/10 px-1.5 py-0.5 text-xs text-brand-ink sm:text-sm">#planning</span>
                    <span class="rounded-lg bg-primary/10 px-1.5 py-0.5 text-xs text-brand-ink sm:text-sm">#team</span>
                </div>
                <label for="cipher-demo-note" class="sr-only">
                    Note text. Edit it to see the encrypted version.
                </label>
                <textarea
                    id="cipher-demo-note"
                    :value="text"
                    rows="6"
                    spellcheck="false"
                    class="mt-1.5 block h-[140px] w-full resize-none bg-transparent p-0 text-[15px] leading-relaxed text-ink focus:outline-none placeholder:text-faint"
                    placeholder="Start typing…"
                    @input="onInput"
                />
            </div>
            <div
                class="flex items-center gap-1 bg-neutral-500/5 p-2 px-4 text-neutral-600 dark:bg-white/5 dark:text-neutral-200"
            >
                <span class="inline-flex items-center gap-1.5 text-xs">
                    <RiLockLine class="h-4 w-4 text-primary" aria-hidden="true" />
                    Encrypted before it leaves this tab
                </span>
            </div>
        </UiCard>

        <!-- What the server stores -->
        <UiCard padding="p-0" class="flex flex-col shadow-app">
            <div class="flex-1 px-4 pt-4">
                <h3 class="flex items-center gap-2 text-lg font-semibold leading-tight text-ink">
                    <RiServerLine class="h-5 w-5 text-muted" aria-hidden="true" />
                    What Beaver Sync stores
                </h3>
                <p
                    class="mt-3 h-[172px] overflow-hidden break-all font-mono text-[12.5px] leading-relaxed text-faint"
                    aria-hidden="true"
                >
                    {{ cipher || "Nothing yet." }}
                </p>
                <p class="sr-only">
                    As you type, the note is encrypted with AES-256-GCM and
                    shown here as unreadable data.
                </p>
            </div>
            <div
                class="flex items-center justify-between gap-3 bg-neutral-500/5 p-2 px-4 text-xs text-neutral-600 dark:bg-white/5 dark:text-neutral-200"
            >
                <span>
                    {{
                        usingFallback
                            ? "Your browser can't run WebCrypto, so this is random data. The app uses real encryption."
                            : "AES-256-GCM. The key was made in this tab and stays here."
                    }}
                </span>
                <span v-if="byteCount" class="shrink-0 font-mono">{{ byteCount }} bytes</span>
            </div>
        </UiCard>
    </div>
</template>
