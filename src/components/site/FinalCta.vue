<script setup>
import BtnLink from "./BtnLink.vue";
import DownloadButton from "./DownloadButton.vue";
import { syncCta } from "@/content/site.js";

defineProps({
    title: { type: String, default: "Take your notes back." },
    lead: {
        type: String,
        default:
            "Download Beaver for free. Add Beaver Sync when you want your notes on every device.",
    },
});
</script>

<template>
    <section class="border-t border-line">
        <div class="wrap py-24 sm:py-32">
            <h2 class="display max-w-3xl">{{ title }}</h2>
            <p class="lead mt-5 max-w-xl">{{ lead }}</p>
            <div class="mt-8 flex flex-wrap items-center gap-3">
                <DownloadButton size="lg" />
                <BtnLink :to="syncCta.to" variant="secondary" size="lg">
                    {{ syncCta.label }}
                </BtnLink>
            </div>
        </div>
    </section>
</template>
