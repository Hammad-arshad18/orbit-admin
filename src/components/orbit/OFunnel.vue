<script setup>
/**
 * Conversion funnel: one column per step, the share kept from the first step,
 * and the drop-off between steps drawn as a shaded band with its step rate.
 * Each stage: { label, value, hint? }
 *
 *   <OFunnel :stages="[{ label: 'Visited', value: 48210 }, { label: 'Signed up', value: 9120 }, …]" />
 */
import { computed, ref } from 'vue';

const props = defineProps({
    stages: { type: Array, required: true },
    format: { type: Function, default: (v) => v.toLocaleString('en-US') },
    height: { type: Number, default: 220 },
    color: { type: String, default: '' }
});

const active = ref(null);

const rows = computed(() => {
    const first = props.stages[0]?.value || 1;
    return props.stages.map((s, i) => {
        const prev = i ? props.stages[i - 1].value : null;
        return {
            ...s,
            share: s.value / first,
            step: prev ? s.value / prev : null,
            lost: prev ? prev - s.value : null
        };
    });
});

// Each column is 100 units wide in the band SVG; bars fill the middle 56
const BAR = [22, 78];
const bands = computed(() =>
    rows.value.slice(1).map((r, i) => {
        const a = rows.value[i].share * 100;
        const b = r.share * 100;
        const x1 = i * 100 + BAR[1];
        const x2 = (i + 1) * 100 + BAR[0];
        return `${x1},${100 - a} ${x2},${100 - b} ${x2},100 ${x1},100`;
    })
);
const pct = (v, digits = 1) => `${(v * 100).toFixed(v >= 0.995 ? 0 : digits)}%`;
const overall = computed(() => (rows.value.length > 1 ? rows.value[rows.value.length - 1].share : 1));
</script>

<template>
    <div class="o-funnel" :style="{ '--o-funnel-color': color || null, '--cols': rows.length }">
        <div class="o-funnel-scroll" aria-hidden="true">
            <div class="o-funnel-inner">
                <div class="o-funnel-heads">
                    <div
                        v-for="(r, i) in rows"
                        :key="r.label"
                        class="o-funnel-head"
                        :class="{ dim: active !== null && active !== i }"
                        @mouseenter="active = i"
                        @mouseleave="active = null"
                    >
                        <span class="o-funnel-label">{{ r.label }}</span>
                        <span class="o-funnel-value mono">{{ format(r.value) }}</span>
                        <span class="o-funnel-share mono">{{ pct(r.share) }}<span v-if="r.hint" class="muted"> · {{ r.hint }}</span></span>
                    </div>
                </div>

                <div class="o-funnel-chart" :style="{ height: `${height}px` }">
                    <svg class="o-funnel-bands" :viewBox="`0 0 ${rows.length * 100} 100`" preserveAspectRatio="none" aria-hidden="true">
                        <polygon v-for="(pts, i) in bands" :key="i" :points="pts" :class="{ dim: active !== null && active !== i && active !== i + 1 }" />
                    </svg>
                    <div class="o-funnel-cols">
                        <div v-for="(r, i) in rows" :key="r.label" class="o-funnel-col" @mouseenter="active = i" @mouseleave="active = null">
                            <div class="o-funnel-bar" :class="{ dim: active !== null && active !== i }" :style="{ height: `${Math.max(r.share * 100, 1.5)}%`, animationDelay: `${i * 90}ms` }">
                                <span class="o-funnel-bar-cap" />
                            </div>
                        </div>
                    </div>
                    <span
                        v-for="(r, i) in rows.slice(1)"
                        :key="`step-${i}`"
                        class="o-funnel-step mono"
                        :style="{ left: `${((i + 1) / rows.length) * 100}%` }"
                        :title="`${format(r.lost)} dropped between ${rows[i].label} and ${r.label}`"
                    >
                        <i class="pi pi-arrow-right" aria-hidden="true" />{{ pct(r.step) }}
                    </span>
                </div>
            </div>
        </div>

        <!-- Screen readers get the numbers as a table -->
        <div class="o-funnel-sr">
            <table>
                <caption>Conversion funnel, {{ pct(overall) }} overall</caption>
                <thead><tr><th>Step</th><th>Count</th><th>Of first step</th><th>From previous step</th></tr></thead>
                <tbody>
                    <tr v-for="r in rows" :key="r.label">
                        <td>{{ r.label }}</td>
                        <td>{{ format(r.value) }}</td>
                        <td>{{ pct(r.share) }}</td>
                        <td>{{ r.step === null ? '—' : pct(r.step) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
.o-funnel {
    --o-funnel-color: var(--p-primary-color);
    position: relative;
}

.o-funnel-scroll {
    overflow-x: auto;
    margin: 0 -0.25rem;
    padding: 0 0.25rem 0.25rem;
}

.o-funnel-inner {
    min-width: calc(var(--cols) * 8.5rem);
}

.o-funnel-heads,
.o-funnel-cols {
    display: grid;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
}

.o-funnel-head {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding: 0 0.9rem 1rem;
    border-left: 1px solid var(--app-border);
    transition: opacity var(--dur-state) ease;
}

.o-funnel-head:first-child {
    border-left: 0;
    padding-left: 0;
}

.o-funnel-label {
    font-size: 0.82rem;
    color: var(--app-muted);
    font-weight: 560;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.o-funnel-value {
    font-size: 1.35rem;
    font-weight: 680;
    letter-spacing: -0.025em;
}

.o-funnel-share {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--app-primary-text);
}

.o-funnel-chart {
    position: relative;
    border-bottom: 1px solid var(--app-border);
    background-image: repeating-linear-gradient(to top, var(--app-border) 0 1px, transparent 1px 25%);
    background-size: 100% 100%;
    background-position: 0 100%;
}

.o-funnel-bands {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.o-funnel-bands polygon {
    fill: color-mix(in srgb, var(--o-funnel-color) 13%, transparent);
    transition: opacity var(--dur-state) ease;
    animation: o-funnel-fade 0.9s var(--ease-out) 0.35s both;
}

.o-funnel-cols {
    position: relative;
    height: 100%;
}

.o-funnel-col {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    height: 100%;
}

.o-funnel-bar {
    position: relative;
    width: 56%;
    border-radius: 8px 8px 0 0;
    background: linear-gradient(to top, var(--o-funnel-color), color-mix(in srgb, var(--o-funnel-color) 78%, white));
    box-shadow: 0 10px 24px -12px color-mix(in srgb, var(--o-funnel-color) 70%, transparent);
    transform-origin: bottom;
    animation: o-funnel-grow 0.9s var(--ease-out) both;
    transition: opacity var(--dur-state) ease;
}

.o-funnel-bar-cap {
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    border-radius: 8px 8px 0 0;
    background: rgb(255 255 255 / 0.45);
}

.dim {
    opacity: 0.4;
}

.o-funnel-step {
    position: absolute;
    top: 0.75rem;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    background: var(--glass-strong);
    border: 1px solid var(--app-border);
    box-shadow: 0 4px 12px -6px rgb(15 23 42 / 0.25);
    white-space: nowrap;
    animation: o-funnel-fade 0.6s var(--ease-out) 0.6s both;
}

.o-funnel-step .pi {
    font-size: 0.6rem;
    color: var(--app-muted);
}

.o-funnel-sr {
    position: absolute;
    top: 0;
    left: 0;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

@keyframes o-funnel-grow {
    from {
        transform: scaleY(0);
    }
}

@keyframes o-funnel-fade {
    from {
        opacity: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-funnel-bar,
    .o-funnel-bands polygon,
    .o-funnel-step {
        animation: none;
    }
}
</style>
