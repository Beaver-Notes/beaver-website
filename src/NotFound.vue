<template>
    <div class="flex-1 flex items-center justify-center p-10 antialiased">
        <div class="flex flex-col items-center text-center max-w-sm w-full">
            <!-- Mascot -->
            <div
                class="relative mb-8 flex items-center justify-center w-full h-56"
            >
                <div class="relative z-10">
                    <ui-beaver-character
                        class="w-64 drop-shadow-[0_12px_24px_rgba(0,0,0,0.08)]"
                        :state="['searching']"
                        :auto="false"
                    />
                </div>
            </div>
            <p class="text-5xl font-semibold text-brand-ink">404</p>
            <h1
                class="mt-4 text-2xl font-bold text-ink"
            >
                Looks like you took the wrong turn
            </h1>
            <div class="mt-10 flex items-center justify-center gap-x-6">
                <router-link
                    to="/"
                    class="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-neutral-950 transition hover:bg-amber-300"
                    >Go to the home page</router-link
                >
            </div>
        </div>
    </div>
</template>
