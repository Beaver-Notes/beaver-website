<script setup>
// Mirrors the editor table (.tableWrapper): rounded outer corners, tinted header.
defineProps({
    head: { type: Array, required: true },
    rows: { type: Array, required: true },
});
</script>

<template>
    <div class="max-w-full overflow-x-auto text-left">
        <table class="w-full min-w-full border-separate border-spacing-0 text-sm">
            <thead>
                <tr>
                    <th
                        v-for="h in head"
                        :key="h"
                        scope="col"
                        class="border border-neutral-200 bg-neutral-100 px-3 py-2 text-left font-semibold text-ink first:rounded-tl-lg last:rounded-tr-lg dark:border-neutral-700 dark:bg-neutral-600/30 [&:not(:first-child)]:border-l-0"
                    >
                        {{ h }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(row, r) in rows" :key="r">
                    <td
                        v-for="(cell, c) in row"
                        :key="c"
                        class="border border-t-0 border-neutral-200 px-3 py-2 text-ink dark:border-neutral-700"
                        :class="[
                            c > 0 ? 'border-l-0' : '',
                            r === rows.length - 1 && c === 0 ? 'rounded-bl-lg' : '',
                            r === rows.length - 1 && c === row.length - 1 ? 'rounded-br-lg' : '',
                        ]"
                    >
                        {{ cell }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
