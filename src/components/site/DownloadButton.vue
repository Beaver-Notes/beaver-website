<script setup>
import { ref, onMounted } from "vue";
import { RiDownloadLine } from "@remixicon/vue";
import BtnLink from "./BtnLink.vue";
import { detectPlatform, isMobilePlatform } from "@/lib/platform.js";

defineProps({
    size: { type: String, default: "md" },
    variant: { type: String, default: "primary" },
    short: { type: Boolean, default: false }, // "Download" only
    pill: { type: Boolean, default: false }, // rounded-full, for the nav pill
});

const label = ref("Download");

onMounted(() => {
    const p = detectPlatform();
    if (!p) return;
    label.value = isMobilePlatform(p) ? "Get the mobile beta" : `Download for ${p}`;
});
</script>

<template>
    <BtnLink
        to="/download"
        :size="size"
        :variant="variant"
        :class="pill ? '!rounded-full' : ''"
    >
        <RiDownloadLine class="h-4 w-4" aria-hidden="true" />
        {{ short ? "Download" : label }}
    </BtnLink>
</template>
