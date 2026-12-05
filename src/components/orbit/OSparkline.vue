<script setup>
/**
 * Small trend line in plain SVG: no chart library, sharp at any size, and it
 * follows the theme through `currentColor` (primary by default).
 *
 *   <OSparkline :values="[12, 18, 14, 22, 19, 27, 31]" />
 *   <OSparkline :values="churn" color="#f43f5e" :fill="false" />
 */
import { computed, useId } from 'vue';

const props = defineProps({
    values: { type: Array, required: true },
    color: { type: String, default: '' },
    fill: { type: Boolean, default: true },
    width: { type: Number, default: 120 },
    height: { type: Number, default: 40 },
    strokeWidth: { type: Number, default: 2 },
    label: { type: String, default: '' }
});

const id = useId();

const points = computed(() => {
    const v = props.values.filter((n) => typeof n === 'number');
    if (v.length < 2) return [];
    const min = Math.min(...v);
    const max = Math.max(...v);
    const pad = props.strokeWidth + 2;
    const h = props.height - pad * 2;
    return v.map((n, i) => [(i / (v.length - 1)) * props.width, pad + (max === min ? h / 2 : h - ((n - min) / (max - min)) * h)]);
});

// Smooth curve through every point (Catmull-Rom turned into cubic Béziers)
const line = computed(() => {
    const p = points.value;
    if (!p.length) return '';
    let d = `M${p[0][0]},${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
        const [x0, y0] = p[i - 1] || p[i];
        const [x1, y1] = p[i];
        const [x2, y2] = p[i + 1];
        const [x3, y3] = p[i + 2] || p[i + 1];
        d += ` C${x1 + (x2 - x0) / 6},${y1 + (y2 - y0) / 6} ${x2 - (x3 - x1) / 6},${y2 - (y3 - y1) / 6} ${x2},${y2}`;
    }
    return d;
});
const area = computed(() => (line.value ? `${line.value} L${props.width},${props.height} L0,${props.height} Z` : ''));
</script>

<template>
    <svg
        class="o-sparkline"
        :viewBox="`0 0 ${width} ${height}`"
        :width="width"
        :height="height"
        preserveAspectRatio="none"
        :style="color ? { color } : null"
        :role="label ? 'img' : null"
        :aria-label="label || null"
        :aria-hidden="label ? null : 'true'"
    >
        <defs v-if="fill">
            <linearGradient :id="`${id}-fill`" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="currentColor" stop-opacity="0.22" />
                <stop offset="1" stop-color="currentColor" stop-opacity="0" />
            </linearGradient>
        </defs>
        <path v-if="fill" :d="area" :fill="`url(#${id}-fill)`" />
        <path class="o-sparkline-line" :d="line" fill="none" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" pathLength="1" />
    </svg>
</template>

<style scoped>
.o-sparkline {
    display: block;
    color: var(--p-primary-color);
    overflow: visible;
    flex-shrink: 0;
}

/* Draws itself in once, left to right */
.o-sparkline-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: o-spark-draw 0.9s var(--ease-out) 0.15s forwards;
}

@keyframes o-spark-draw {
    to {
        stroke-dashoffset: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-sparkline-line {
        animation: none;
        stroke-dashoffset: 0;
    }
}
</style>
