<script setup>
/**
 * Progress through a multi-step flow: checkout, onboarding, a wizard. Done
 * steps show a check and can be clicked to go back; the line between steps
 * fills as you advance. Stacks vertically when its container is narrow.
 *
 *   <OStepper v-model="step" :steps="['Details', 'Delivery', 'Payment', 'Review']" :reached="furthest" />
 *
 * steps: strings, or { label, description? }
 */
import { computed } from 'vue';

const props = defineProps({
    modelValue: { type: Number, default: 0 },
    steps: { type: Array, required: true },
    reached: { type: Number, default: null }, // furthest step unlocked; defaults to the current one
    readonly: { type: Boolean, default: false }
});
const emit = defineEmits(['update:modelValue']);

const list = computed(() => props.steps.map((s) => (typeof s === 'string' ? { label: s } : s)));
const furthest = computed(() => Math.max(props.reached ?? props.modelValue, props.modelValue));
const fill = computed(() => (list.value.length > 1 ? Math.min(100, (props.modelValue / (list.value.length - 1)) * 100) : 0));
const state = (i) => (i < props.modelValue ? 'done' : i === props.modelValue ? 'current' : i <= furthest.value ? 'reached' : 'upcoming');
const go = (i) => {
    if (!props.readonly && i !== props.modelValue && i <= furthest.value) emit('update:modelValue', i);
};
</script>

<template>
    <nav class="o-stepper" aria-label="Progress">
        <ol :style="{ '--fill': fill, '--n': list.length }">
            <li v-for="(s, i) in list" :key="s.label" class="o-step" :class="`is-${state(i)}`">
                <button type="button" class="o-step-btn" :disabled="readonly || i > furthest || i === modelValue" :aria-current="i === modelValue ? 'step' : undefined" @click="go(i)">
                    <span class="o-step-dot">
                        <svg v-if="state(i) === 'done'" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
                        <span v-else class="mono">{{ i + 1 }}</span>
                    </span>
                    <span class="o-step-text">
                        <span class="o-step-label">{{ s.label }}</span>
                        <span v-if="s.description" class="o-step-desc">{{ s.description }}</span>
                    </span>
                    <span class="o-sr">{{ state(i) === 'done' ? ', completed' : state(i) === 'current' ? ', current step' : '' }}</span>
                </button>
            </li>
        </ol>
        <p class="o-step-compact" aria-hidden="true">
            <span class="muted">Step {{ Math.min(modelValue + 1, list.length) }} of {{ list.length }}</span> <strong>{{ list[modelValue]?.label ?? 'Complete' }}</strong>
        </p>
    </nav>
</template>

<style scoped>
.o-stepper {
    container-type: inline-size;
}

ol {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
}

/* The track runs between the first and last dot; its fill follows the current step */
ol::before,
ol::after {
    content: '';
    position: absolute;
    top: 1rem;
    left: calc(50% / var(--n));
    right: calc(50% / var(--n));
    height: 2px;
    margin-top: -1px;
    border-radius: 2px;
    background: var(--app-border);
}

ol::after {
    right: auto;
    width: calc((100% - 100% / var(--n)) * var(--fill) / 100);
    background: var(--p-primary-color);
    transition: width var(--dur-reveal) var(--ease-out);
}

.o-step {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
}

.o-step-btn {
    all: unset;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.55rem;
    text-align: center;
    border-radius: var(--radius-sm);
    padding: 0 0.25rem;
    cursor: default;
}

.o-step-btn:not(:disabled) {
    cursor: pointer;
}

.o-step-btn:focus-visible .o-step-dot {
    box-shadow: 0 0 0 3px var(--app-card), 0 0 0 5px var(--p-primary-color);
}

.o-step-dot {
    width: 2rem;
    height: 2rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 0.8rem;
    font-weight: 700;
    background: var(--app-card);
    border: 2px solid var(--app-border);
    color: var(--app-muted);
    transition: background-color var(--dur-move) ease, border-color var(--dur-move) ease, color var(--dur-move) ease, transform var(--dur-move) var(--ease-spring), box-shadow var(--dur-move) ease;
}

.o-step-dot svg {
    width: 0.95rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 16;
    animation: o-step-check 0.4s var(--ease-out) both;
}

.is-done .o-step-dot {
    background: var(--p-primary-color);
    border-color: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.is-current .o-step-dot {
    border-color: var(--p-primary-color);
    color: var(--app-primary-text);
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--p-primary-color) 16%, transparent);
    transform: scale(1.08);
}

.is-reached .o-step-dot {
    border-color: color-mix(in srgb, var(--p-primary-color) 45%, var(--app-border));
    color: var(--app-primary-text);
}

.o-step-btn:not(:disabled):hover .o-step-dot {
    transform: scale(1.08);
}

.o-step-text {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
}

.o-step-label {
    font-size: 0.85rem;
    font-weight: 620;
    color: var(--app-muted);
    transition: color var(--dur-move) ease;
}

.is-current .o-step-label,
.is-done .o-step-label {
    color: var(--app-text);
}

.o-step-desc {
    font-size: 0.75rem;
    color: var(--app-muted);
}

.o-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

.o-step-compact {
    display: none;
    margin: 0.75rem 0 0;
    font-size: 0.85rem;
    text-align: center;
}

/* Narrow: dots only, with the current step named underneath */
@container (max-width: 30rem) {
    .o-step-text {
        display: none;
    }

    .o-step-compact {
        display: block;
    }
}

@keyframes o-step-check {
    from {
        stroke-dashoffset: 16;
    }
}

@media (prefers-reduced-motion: reduce) {
    ol::after,
    .o-step-dot {
        transition: none;
    }

    .o-step-dot svg {
        animation: none;
    }
}
</style>
