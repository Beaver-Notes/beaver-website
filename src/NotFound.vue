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
            <p class="text-5xl font-semibold text-amber-500">404</p>
            <h1
                class="mt-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
                Looks like you took the wrong turn
            </h1>
            <div class="mt-10 flex items-center justify-center gap-x-6">
                <a
                    href="#"
                    class="rounded-md bg-amber-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                    >Go back home</a
                >
            </div>
        </div>
    </div>
</template>
