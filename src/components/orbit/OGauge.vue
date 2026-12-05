<script setup>
/**
 * Arc gauge for one figure against a scale: goal attainment, uptime, NPS,
 * quota. Optional colored zones and a target marker.
 *
 *   <OGauge :value="72" :target="85" label="Activation rate" suffix="%"
 *           :zones="[{ to: 50, color: '#f43f5e' }, { to: 80, color: '#f59e0b' }, { to: 100, color: '#10b981' }]" />
 */
import { computed } from 'vue';
import vCountUp from '@/directives/countUp';

const props = defineProps({
    value: { type: Number, required: true },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    target: { type: Number, default: null },
    zones: { type: Array, default: () => [] },
    color: { type: String, default: '' },
    label: { type: String, default: '' },
    caption: { type: String, default: '' },
    prefix: { type: String, default: '' },
    suffix: { type: String, default: '' },
    precision: { type: Number, default: 0 },
    sweep: { type: Number, default: 240 }
});

// Geometry in a 200-wide viewBox; angles in degrees, 0 = 12 o'clock, clockwise
const R = 84;
const C = 100;
const half = computed(() => props.sweep / 2);
const height = computed(() => Math.ceil(C + Math.max(0, -Math.cos((half.value * Math.PI) / 180)) * R + 14));
const point = (deg) => {
    const a = (deg * Math.PI) / 180;
    return [C + R * Math.sin(a), C - R * Math.cos(a)];
};
const arc = (from, to) => {
    const [x1, y1] = point(from);
    const [x2, y2] = point(to);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};
const share = (v) => Math.max(0, Math.min(1, (v - props.min) / (props.max - props.min || 1)));
const angle = (v) => -half.value + share(v) * props.sweep;

const track = computed(() => arc(-half.value, half.value));
const pct = computed(() => share(props.value) * 100);

// Zones: thin ring outside the track, a small gap between each
const zoneArcs = computed(() => {
    let from = props.min;
    return props.zones.map((z) => {
        const a = angle(from) + (from === props.min ? 0 : 1.2);
        const b = angle(Math.min(z.to, props.max)) - (z.to >= props.max ? 0 : 1.2);
        from = z.to;
        return { d: arcAt(a, b, R + 11), color: z.color };
    });
});
function arcAt(from, to, r) {
    const p = (deg) => {
        const a = (deg * Math.PI) / 180;
        return [C + r * Math.sin(a), C - r * Math.cos(a)];
    };
    const [x1, y1] = p(from);
    const [x2, y2] = p(to);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

// The value takes its zone's color unless a color is given
const tone = computed(() => {
    if (props.color) return props.color;
    const zone = props.zones.find((z) => props.value <= z.to);
    return zone?.color || '';
});

const targetMark = computed(() => {
    if (props.target === null) return null;
    const a = (angle(props.target) * Math.PI) / 180;
    const at = (r) => [C + r * Math.sin(a), C - r * Math.cos(a)];
    const [x1, y1] = at(R - 13);
    const [x2, y2] = at(R + 15);
    return { x1, y1, x2, y2 };
});

const fmt = (v, digits = props.precision) => `${props.prefix}${v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}${props.suffix}`;
const ends = computed(() => [point(-half.value), point(half.value)]);
</script>

<template>
    <figure class="o-gauge" :style="{ '--o-gauge-color': tone || null }">
        <div class="o-gauge-dial" :style="{ aspectRatio: `200 / ${height}` }">
            <svg :viewBox="`0 0 200 ${height}`" role="img" :aria-label="`${label || 'Value'}: ${fmt(value)}${target !== null ? `, target ${fmt(target)}` : ''}`">
                <path v-for="(z, i) in zoneArcs" :key="i" :d="z.d" class="o-gauge-zone" :style="{ stroke: z.color }" />
                <path :d="track" class="o-gauge-track" />
                <path :d="track" class="o-gauge-bar" pathLength="100" :style="{ strokeDasharray: `${pct} 100` }" />
                <line v-if="targetMark" v-bind="targetMark" class="o-gauge-target" />
            </svg>
            <div class="o-gauge-center">
                <div v-count-up class="o-gauge-value mono">{{ fmt(value) }}</div>
                <div v-if="label" class="o-gauge-label">{{ label }}</div>
            </div>
            <span class="o-gauge-end mono" :style="{ left: `${(ends[0][0] / 200) * 100}%`, top: `${(ends[0][1] / height) * 100}%` }">{{ fmt(min, 0) }}</span>
            <span class="o-gauge-end mono" :style="{ left: `${(ends[1][0] / 200) * 100}%`, top: `${(ends[1][1] / height) * 100}%` }">{{ fmt(max, 0) }}</span>
        </div>
        <figcaption v-if="caption || target !== null || $slots.default" class="o-gauge-caption">
            <slot>
                <span v-if="target !== null" class="o-gauge-target-key"><i aria-hidden="true" />Target {{ fmt(target) }}</span>
                <span v-if="caption" class="muted">{{ caption }}</span>
            </slot>
        </figcaption>
    </figure>
</template>

<style scoped>
.o-gauge {
    --o-gauge-color: var(--p-primary-color);
    width: 100%;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
}

.o-gauge-dial {
    position: relative;
    width: 100%;
    max-width: 18rem;
    container-type: inline-size;
}

.o-gauge-dial svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
}

.o-gauge-track,
.o-gauge-bar {
    fill: none;
    stroke-width: 14;
    stroke-linecap: round;
}

.o-gauge-track {
    stroke: var(--app-border);
}

.o-gauge-bar {
    stroke: var(--o-gauge-color);
    transition: stroke-dasharray var(--dur-reveal) var(--ease-out), stroke var(--dur-move) ease;
    animation: o-gauge-fill 1.1s var(--ease-out) backwards;
    filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--o-gauge-color) 35%, transparent));
}

@keyframes o-gauge-fill {
    from {
        stroke-dasharray: 0 100;
    }
}

.o-gauge-zone {
    fill: none;
    stroke-width: 3;
    stroke-linecap: round;
    opacity: 0.55;
}

.o-gauge-target {
    stroke: var(--app-text);
    stroke-width: 2.5;
    stroke-linecap: round;
}

.o-gauge-center {
    position: absolute;
    inset: 30% 0 auto;
    text-align: center;
}

.o-gauge-value {
    font-size: clamp(1.6rem, 9cqw, 2.4rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.05;
}

.o-gauge-label {
    margin-top: 0.3rem;
    font-size: 0.82rem;
    color: var(--app-muted);
    font-weight: 560;
}

.o-gauge-end {
    position: absolute;
    transform: translate(-50%, 0.65rem);
    font-size: 0.72rem;
    color: var(--app-muted);
}

.o-gauge-caption {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.9rem;
    flex-wrap: wrap;
    font-size: 0.82rem;
}

.o-gauge-target-key {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-weight: 600;
}

.o-gauge-target-key i {
    width: 2px;
    height: 0.8rem;
    border-radius: 2px;
    background: var(--app-text);
}

@media (prefers-reduced-motion: reduce) {
    .o-gauge-bar {
        animation: none;
        transition: none;
    }
}
</style>
