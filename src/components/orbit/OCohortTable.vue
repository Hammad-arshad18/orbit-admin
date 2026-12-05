<script setup>
/**
 * Retention matrix: one row per cohort (the people who started in the same
 * period), one column per period after that, shaded by how many stayed.
 * Hovering a cell highlights its row and column. The first row is the
 * size-weighted average of every cohort.
 * Each cohort: { label, size, values: [100, 64, 51, …] }  (percent retained)
 *
 *   <OCohortTable :cohorts="cohorts" period="Month" />
 */
import { computed, ref } from 'vue';

const props = defineProps({
    cohorts: { type: Array, required: true },
    period: { type: String, default: 'Month' },
    sizeLabel: { type: String, default: 'Users' },
    average: { type: Boolean, default: true },
    color: { type: String, default: '' }
});

const hover = ref({ row: null, col: null });
const periods = computed(() => Math.max(...props.cohorts.map((c) => c.values.length)));

const averageRow = computed(() => {
    const values = Array.from({ length: periods.value }, (_, i) => {
        const has = props.cohorts.filter((c) => c.values[i] !== undefined);
        const total = has.reduce((s, c) => s + c.size, 0);
        return total ? has.reduce((s, c) => s + c.values[i] * c.size, 0) / total : undefined;
    });
    return { label: 'All cohorts', size: props.cohorts.reduce((s, c) => s + c.size, 0), values, average: true };
});
const rows = computed(() => (props.average ? [averageRow.value, ...props.cohorts] : props.cohorts));

// Strength of the shade: 0 % → faint, 100 % → full color
const shade = (v) => (v === undefined ? null : { '--mix': `${Math.round(8 + (v / 100) * 82)}%` });
const strong = (v) => v !== undefined && v >= 52;
</script>

<template>
    <div class="o-cohort" :style="{ '--o-cohort-color': color || null }" @mouseleave="hover = { row: null, col: null }">
        <table>
            <thead>
                <tr>
                    <th scope="col" class="o-cohort-sticky">Cohort</th>
                    <th scope="col" class="o-cohort-size">{{ sizeLabel }}</th>
                    <th v-for="i in periods" :key="i" scope="col" :class="{ hot: hover.col === i - 1 }">{{ period }} {{ i - 1 }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(c, r) in rows" :key="c.label" :class="{ 'is-average': c.average, hot: hover.row === r }">
                    <th scope="row" class="o-cohort-sticky">{{ c.label }}</th>
                    <td class="o-cohort-size mono">{{ c.size.toLocaleString('en-US') }}</td>
                    <td
                        v-for="i in periods"
                        :key="i"
                        class="o-cohort-cell mono"
                        :class="{ empty: c.values[i - 1] === undefined, strong: strong(c.values[i - 1]), cross: hover.row === r || hover.col === i - 1, focus: hover.row === r && hover.col === i - 1 }"
                        :style="shade(c.values[i - 1])"
                        @mouseenter="hover = { row: r, col: i - 1 }"
                    >
                        <template v-if="c.values[i - 1] !== undefined">{{ c.values[i - 1].toFixed(c.values[i - 1] >= 99.95 ? 0 : 1) }}%</template>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
.o-cohort {
    --o-cohort-color: var(--p-primary-color);
    overflow-x: auto;
    font-size: 0.8rem;
}

table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 3px;
    min-width: 40rem;
}

th {
    font-weight: 600;
    color: var(--app-muted);
    text-align: center;
    padding: 0.35rem 0.4rem;
    white-space: nowrap;
    transition: color var(--dur-state) ease;
}

thead th.hot,
tr.hot > th {
    color: var(--app-primary-text);
}

.o-cohort-sticky {
    position: sticky;
    left: 0;
    z-index: 1;
    text-align: left;
    padding-left: 0;
    color: var(--app-text);
    background: var(--glass-strong);
    backdrop-filter: blur(6px);
}

thead .o-cohort-sticky {
    color: var(--app-muted);
}

.o-cohort-size {
    text-align: right;
    color: var(--app-muted);
    padding-right: 0.75rem;
}

.o-cohort-cell {
    text-align: center;
    padding: 0.55rem 0.35rem;
    border-radius: 6px;
    font-weight: 600;
    background: color-mix(in srgb, var(--o-cohort-color) var(--mix, 0%), transparent);
    transition: box-shadow var(--dur-state) ease, opacity var(--dur-state) ease, transform var(--dur-state) var(--ease-out);
}

.o-cohort-cell.strong {
    color: #fff;
}

.o-cohort-cell.empty {
    background: repeating-linear-gradient(135deg, transparent 0 4px, color-mix(in srgb, var(--app-border) 70%, transparent) 4px 5px);
    opacity: 0.6;
}

/* Crosshair: the hovered cell's row and column stay full strength, the rest fade */
.o-cohort:hover .o-cohort-cell:not(.cross):not(.empty) {
    opacity: 0.55;
}

.o-cohort-cell.focus {
    box-shadow: 0 0 0 2px var(--app-text);
    transform: scale(1.06);
    position: relative;
    z-index: 1;
}

tr.is-average th,
tr.is-average td {
    padding-bottom: 0.7rem;
}

tr.is-average .o-cohort-cell {
    outline: 1px dashed color-mix(in srgb, var(--o-cohort-color) 45%, transparent);
    outline-offset: -1px;
}

tr.is-average th {
    font-weight: 700;
}
</style>
