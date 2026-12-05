<script setup>
/**
 * A year of daily activity as a grid of days, one column per week, shaded in
 * five steps. Hover a day for its count. The grid stretches to its width.
 * `values` maps ISO dates to counts: { '2026-03-04': 12, … }
 *
 *   <OCalendarHeatmap :values="signupsByDay" unit="signups" end="2026-12-05" />
 */
import { computed, ref } from 'vue';

const props = defineProps({
    values: { type: Object, required: true },
    end: { type: [String, Date], default: () => new Date() },
    weeks: { type: Number, default: 53 },
    unit: { type: String, default: 'events' },
    color: { type: String, default: '' },
    weekStart: { type: Number, default: 1 } // 0 = Sunday, 1 = Monday
});

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const endDate = computed(() => {
    const d = typeof props.end === 'string' ? new Date(`${props.end}T12:00`) : new Date(props.end);
    d.setHours(12, 0, 0, 0);
    return d;
});

// Days from the start of the first week to the end date, column by column
const days = computed(() => {
    const last = endDate.value;
    const offset = (last.getDay() - props.weekStart + 7) % 7;
    const start = new Date(last);
    start.setDate(last.getDate() - offset - (props.weeks - 1) * 7);
    const out = [];
    for (let d = new Date(start), i = 0; d <= last; d.setDate(d.getDate() + 1), i++) {
        const key = iso(d);
        out.push({ key, date: new Date(d), value: props.values[key] ?? 0, col: Math.floor(i / 7), row: i % 7 });
    }
    return out;
});

const total = computed(() => days.value.reduce((s, d) => s + d.value, 0));
const busiest = computed(() => days.value.reduce((a, b) => (b.value > a.value ? b : a), days.value[0]));

// Five shades: none, then quartiles of the non-zero days
const cuts = computed(() => {
    const sorted = days.value.map((d) => d.value).filter((v) => v > 0).sort((a, b) => a - b);
    if (!sorted.length) return [1, 1, 1];
    const q = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
    return [q(0.25), q(0.5), q(0.75)];
});
const level = (v) => (v <= 0 ? 0 : v <= cuts.value[0] ? 1 : v <= cuts.value[1] ? 2 : v <= cuts.value[2] ? 3 : 4);

const months = computed(() => {
    const seen = [];
    days.value.forEach((d) => {
        if (d.date.getDate() <= 7 && d.row === 0) seen.push({ col: d.col, label: d.date.toLocaleDateString('en-US', { month: 'short' }) });
    });
    return seen;
});
const weekdays = computed(() =>
    Array.from({ length: 7 }, (_, i) => {
        const d = new Date(2026, 0, 4 + ((i + props.weekStart) % 7)); // Jan 4 2026 is a Sunday
        return i % 2 === 0 ? d.toLocaleDateString('en-US', { weekday: 'short' }) : '';
    })
);

const cols = computed(() => days.value[days.value.length - 1].col + 1);
const tip = ref(null);
const show = (d, e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const host = e.currentTarget.closest('.o-heat').getBoundingClientRect();
    tip.value = { d, x: box.left - host.left + box.width / 2, y: box.top - host.top };
};
const dayLabel = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
</script>

<template>
    <figure class="o-heat" :style="{ '--o-heat-color': color || null, '--weeks': cols }" @mouseleave="tip = null">
        <div class="o-heat-scroll">
            <div class="o-heat-body">
                <div class="o-heat-months" aria-hidden="true">
                    <span v-for="m in months" :key="m.col" :style="{ gridColumn: `${m.col + 1} / span 4` }">{{ m.label }}</span>
                </div>
                <div class="o-heat-days" aria-hidden="true">
                    <span v-for="(w, i) in weekdays" :key="i">{{ w }}</span>
                </div>
                <div class="o-heat-grid" role="img" :aria-label="`${total.toLocaleString('en-US')} ${unit} in the last ${weeks} weeks. Busiest day: ${dayLabel(busiest.date)} with ${busiest.value}.`">
                    <span
                        v-for="d in days"
                        :key="d.key"
                        class="o-heat-cell"
                        :class="`l${level(d.value)}`"
                        :style="{ gridColumn: d.col + 1, gridRow: d.row + 1, animationDelay: `${d.col * 9}ms` }"
                        @mouseenter="show(d, $event)"
                    />
                </div>
            </div>
        </div>
        <figcaption class="o-heat-foot">
            <span class="muted"><slot name="summary" :total="total" :busiest="busiest"><strong class="mono">{{ total.toLocaleString('en-US') }}</strong> {{ unit }} in the last year</slot></span>
            <span class="o-heat-legend" aria-hidden="true">
                Less
                <span v-for="l in 5" :key="l" class="o-heat-cell" :class="`l${l - 1}`" />
                More
            </span>
        </figcaption>
        <div v-if="tip" class="o-heat-tip" :style="{ left: `${tip.x}px`, top: `${tip.y}px` }" role="status">
            <strong class="mono">{{ tip.d.value.toLocaleString('en-US') }} {{ unit }}</strong>
            <span>{{ dayLabel(tip.d.date) }}</span>
        </div>
    </figure>
</template>

<style scoped>
.o-heat {
    --o-heat-color: var(--p-primary-color);
    position: relative;
    margin: 0;
}

.o-heat-scroll {
    overflow-x: auto;
    padding-bottom: 0.25rem;
}

.o-heat-body {
    display: grid;
    grid-template-columns: 2.1rem minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: 0.4rem;
    row-gap: 0.4rem;
    min-width: 44rem;
}

.o-heat-months {
    grid-column: 2;
    display: grid;
    grid-template-columns: repeat(var(--weeks), minmax(0, 1fr));
    font-size: 0.72rem;
    color: var(--app-muted);
}

.o-heat-days {
    grid-row: 2;
    display: grid;
    grid-template-rows: repeat(7, minmax(0, 1fr));
    gap: 3px;
    font-size: 0.68rem;
    color: var(--app-muted);
    align-items: center;
}

.o-heat-grid {
    display: grid;
    grid-template-columns: repeat(var(--weeks), minmax(0, 1fr));
    grid-template-rows: repeat(7, auto);
    gap: 3px;
}

.o-heat-cell {
    aspect-ratio: 1;
    border-radius: 3px;
    background: color-mix(in srgb, var(--app-border) 75%, transparent);
    transition: transform var(--dur-state) var(--ease-out), box-shadow var(--dur-state) ease;
}

.o-heat-grid .o-heat-cell {
    animation: o-heat-in 0.5s var(--ease-out) backwards;
}

.o-heat-grid .o-heat-cell:hover {
    transform: scale(1.35);
    box-shadow: 0 0 0 1.5px var(--app-text);
    position: relative;
    z-index: 1;
}

.l1 { background: color-mix(in srgb, var(--o-heat-color) 24%, transparent); }
.l2 { background: color-mix(in srgb, var(--o-heat-color) 46%, transparent); }
.l3 { background: color-mix(in srgb, var(--o-heat-color) 72%, transparent); }
.l4 { background: var(--o-heat-color); }

.o-heat-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 0.9rem;
    font-size: 0.8rem;
}

.o-heat-legend {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: var(--app-muted);
    font-size: 0.72rem;
}

.o-heat-legend .o-heat-cell {
    width: 0.7rem;
}

.o-heat-legend .o-heat-cell:first-of-type {
    margin-left: 0.35rem;
}

.o-heat-legend .o-heat-cell:last-of-type {
    margin-right: 0.35rem;
}

.o-heat-tip {
    position: absolute;
    transform: translate(-50%, calc(-100% - 8px));
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    padding: 0.45rem 0.65rem;
    border-radius: var(--radius-sm);
    background: var(--p-surface-900);
    color: var(--p-surface-0);
    font-size: 0.75rem;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 10px 24px -10px rgb(0 0 0 / 0.5);
    z-index: 2;
}

.o-heat-tip span {
    opacity: 0.7;
}

.app-dark .o-heat-tip {
    background: var(--p-surface-0);
    color: var(--p-surface-900);
}

@keyframes o-heat-in {
    from {
        opacity: 0;
        transform: scale(0.4);
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-heat-grid .o-heat-cell {
        animation: none;
    }
}
</style>
