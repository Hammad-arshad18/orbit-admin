<script setup>
/**
 * Circular progress toward a goal. The label inside defaults to the percentage;
 * put anything else in the default slot.
 *
 *   <OProgressRing :value="78" />
 *   <OProgressRing :value="64" :size="88" :stroke="8"><strong>958</strong></OProgressRing>
 */
import { computed } from 'vue';

const props = defineProps({
    value: { type: Number, required: true },
    max: { type: Number, default: 100 },
    size: { type: Number, default: 64 },
    stroke: { type: Number, default: 5 },
    color: { type: String, default: '' },
    label: { type: String, default: '' }
});

const pct = computed(() => Math.max(0, Math.min(1, props.value / props.max)));
const r = computed(() => (props.size - props.stroke) / 2);
const length = computed(() => 2 * Math.PI * r.value);
</script>

<template>
    <div
        class="o-ring"
        :style="{ width: `${size}px`, height: `${size}px`, color: color || null }"
        role="progressbar"
        :aria-valuenow="value"
        aria-valuemin="0"
        :aria-valuemax="max"
        :aria-label="label || null"
    >
        <svg :viewBox="`0 0 ${size} ${size}`" aria-hidden="true">
            <circle class="o-ring-track" :cx="size / 2" :cy="size / 2" :r="r" :stroke-width="stroke" fill="none" />
            <circle
                class="o-ring-bar"
                :cx="size / 2"
                :cy="size / 2"
                :r="r"
                :stroke-width="stroke"
                fill="none"
                stroke-linecap="round"
                :stroke-dasharray="length"
                :stroke-dashoffset="length * (1 - pct)"
                :style="{ '--o-ring-length': length }"
            />
        </svg>
        <span class="o-ring-label mono"><slot>{{ Math.round(pct * 100) }}%</slot></span>
    </div>
</template>

<style scoped>
.o-ring {
    position: relative;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--p-primary-color);
}

.o-ring svg {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
}

.o-ring-track {
    stroke: var(--app-border);
}

.o-ring-bar {
    stroke: currentColor;
    transition: stroke-dashoffset var(--dur-reveal) var(--ease-out);
    animation: o-ring-fill 1s var(--ease-out) both;
}

@keyframes o-ring-fill {
    from {
        stroke-dashoffset: var(--o-ring-length);
    }
}

.o-ring-label {
    position: relative;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--app-text);
}

@media (prefers-reduced-motion: reduce) {
    .o-ring-bar {
        animation: none;
    }
}
</style>
