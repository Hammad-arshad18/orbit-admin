<script setup>
/**
 * Payment card preview that fills in as the shopper types. It tilts toward
 * the pointer, flips to show the security code, and reads the card network
 * from the number. Pair it with your payment fields; it never stores anything.
 *
 *   <OCreditCard :number="form.number" :name="form.name" :expiry="form.expiry" :cvc="form.cvc" :flipped="cvcFocused" />
 */
import { computed, ref } from 'vue';
import { cardBrand, digits } from '@/utils/card';
import { reducedMotion } from '@/composables/useMotion';

const props = defineProps({
    number: { type: String, default: '' },
    name: { type: String, default: '' },
    expiry: { type: String, default: '' },
    cvc: { type: String, default: '' },
    flipped: { type: Boolean, default: false },
    tilt: { type: Boolean, default: true }
});

const brand = computed(() => cardBrand(props.number));

// Every digit slot of the card, typed or not, grouped the way the brand prints it
const groups = computed(() => {
    const d = digits(props.number);
    let i = 0;
    return brand.value.groups.map((size) =>
        Array.from({ length: size }, () => {
            const ch = d[i];
            const masked = i >= 4 && i < d.length - 4 && d.length > 8;
            i++;
            return ch === undefined ? { ch: '•', empty: true } : { ch: masked ? '•' : ch, empty: false };
        })
    );
});

const pose = ref({ x: 0, y: 0, gx: 50, gy: 30, active: false });
function onMove(e) {
    if (!props.tilt || reducedMotion() || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    pose.value = { x: (0.5 - py) * 12, y: (px - 0.5) * 16, gx: px * 100, gy: py * 100, active: true };
}
const onLeave = () => (pose.value = { x: 0, y: 0, gx: 50, gy: 30, active: false });

const transform = computed(() => `rotateX(${pose.value.x}deg) rotateY(${pose.value.y + (props.flipped ? 180 : 0)}deg)`);
const label = computed(() => {
    const d = digits(props.number);
    return `${brand.value.label || 'Card'}${d.length >= 4 ? ` ending ${d.slice(-4)}` : ''}${props.name ? `, ${props.name}` : ''}${props.expiry ? `, expires ${props.expiry}` : ''}`;
});
</script>

<template>
    <div class="o-cc" role="img" :aria-label="label" @pointermove="onMove" @pointerleave="onLeave">
        <div class="o-cc-body" :class="{ moving: pose.active, flipped }" :style="{ transform }">
            <!-- Front -->
            <div class="o-cc-face o-cc-front" :style="{ '--gx': `${pose.gx}%`, '--gy': `${pose.gy}%` }">
                <svg class="o-cc-orbits" viewBox="0 0 340 214" aria-hidden="true">
                    <ellipse cx="290" cy="30" rx="170" ry="70" transform="rotate(-24 290 30)" />
                    <ellipse cx="290" cy="30" rx="120" ry="48" transform="rotate(-24 290 30)" />
                    <ellipse cx="290" cy="30" rx="220" ry="96" transform="rotate(-24 290 30)" />
                    <circle cx="164" cy="74" r="3" />
                </svg>
                <div class="o-cc-top">
                    <span class="o-cc-chip" aria-hidden="true"><i /><i /><i /></span>
                    <svg class="o-cc-wave" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 8.5a5 5 0 0 1 0 7M11.5 6a8.5 8.5 0 0 1 0 12M15 3.5a12 12 0 0 1 0 17" />
                    </svg>
                    <Transition name="o-cc-fade" mode="out-in">
                        <span :key="brand.id" class="o-cc-brand">{{ brand.label || 'Orbit Pay' }}</span>
                    </Transition>
                </div>
                <div class="o-cc-number mono" aria-hidden="true">
                    <span v-for="(g, gi) in groups" :key="gi" class="o-cc-group">
                        <span v-for="(c, ci) in g" :key="ci" class="o-cc-digit" :class="{ empty: c.empty }">
                            <Transition name="o-cc-digit"><span :key="c.ch + c.empty">{{ c.ch }}</span></Transition>
                        </span>
                    </span>
                </div>
                <div class="o-cc-bottom" aria-hidden="true">
                    <div class="o-cc-field grow">
                        <span>Card holder</span>
                        <strong>{{ name || 'Your name' }}</strong>
                    </div>
                    <div class="o-cc-field">
                        <span>Expires</span>
                        <strong class="mono">{{ expiry || 'MM / YY' }}</strong>
                    </div>
                </div>
                <span class="o-cc-glare" aria-hidden="true" />
            </div>

            <!-- Back -->
            <div class="o-cc-face o-cc-back" aria-hidden="true">
                <span class="o-cc-stripe" />
                <div class="o-cc-sign">
                    <span class="o-cc-sign-lines" />
                    <strong class="o-cc-cvc mono">{{ cvc || '•'.repeat(brand.cvc) }}</strong>
                </div>
                <p class="o-cc-fine">The security code is the {{ brand.cvc }}-digit number on the back of your card{{ brand.id === 'amex' ? ' (on the front for American Express)' : '' }}.</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.o-cc {
    width: 100%;
    max-width: 22rem;
    aspect-ratio: 1.586;
    perspective: 1100px;
    container-type: inline-size;
}

.o-cc-body {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.7s var(--ease-spring);
}

.o-cc-body.moving {
    transition: transform 0.12s linear;
}

.o-cc-body.moving.flipped,
.o-cc-body.flipped:not(.moving) {
    transition: transform 0.7s var(--ease-spring);
}

.o-cc-face {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 5cqw;
    color: #fff;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background:
        radial-gradient(120% 140% at 100% 0%, var(--p-primary-400), transparent 55%),
        radial-gradient(90% 120% at 0% 100%, var(--p-primary-900), transparent 60%),
        linear-gradient(135deg, var(--p-primary-700), var(--p-primary-600) 45%, var(--p-primary-800));
    box-shadow:
        0 1px 0 rgb(255 255 255 / 0.25) inset,
        0 24px 48px -20px color-mix(in srgb, var(--p-primary-900) 80%, transparent),
        0 8px 16px -8px rgb(15 23 42 / 0.4);
}

.o-cc-front {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 7cqw 7.5cqw 6.5cqw;
}

.o-cc-orbits {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    fill: none;
    stroke: rgb(255 255 255 / 0.13);
    stroke-width: 1;
    pointer-events: none;
}

.o-cc-orbits circle {
    fill: rgb(255 255 255 / 0.55);
    stroke: none;
}

.o-cc-top,
.o-cc-bottom,
.o-cc-number {
    position: relative;
}

.o-cc-top {
    display: flex;
    align-items: center;
    gap: 3.5cqw;
}

.o-cc-chip {
    width: 13cqw;
    height: 10cqw;
    border-radius: 1.8cqw;
    background: linear-gradient(135deg, #f8e3a3, #d4ad55 45%, #f3d98b 70%, #b98d38);
    display: grid;
    grid-template-rows: repeat(3, 1fr);
    padding: 1.6cqw 0;
    box-shadow: inset 0 0 0 1px rgb(120 80 10 / 0.35);
}

.o-cc-chip i {
    border-top: 1px solid rgb(120 80 10 / 0.35);
}

.o-cc-wave {
    width: 6.5cqw;
    fill: none;
    stroke: rgb(255 255 255 / 0.85);
    stroke-width: 1.8;
    stroke-linecap: round;
}

.o-cc-brand {
    margin-left: auto;
    font-size: 4.6cqw;
    font-weight: 750;
    letter-spacing: -0.01em;
    opacity: 0.95;
}

.o-cc-number {
    display: flex;
    gap: 3.5cqw;
    font-size: 6.6cqw;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}

.o-cc-group {
    display: flex;
}

.o-cc-digit {
    position: relative;
    display: inline-grid;
    width: 0.66em;
    justify-items: center;
}

.o-cc-digit > span {
    grid-area: 1 / 1;
}

.o-cc-digit.empty {
    opacity: 0.45;
}

.o-cc-bottom {
    display: flex;
    gap: 6cqw;
    align-items: flex-end;
}

.o-cc-field {
    display: flex;
    flex-direction: column;
    gap: 0.6cqw;
    min-width: 0;
}

.o-cc-field.grow {
    flex: 1;
}

.o-cc-field span {
    font-size: 3cqw;
    opacity: 0.7;
}

.o-cc-field strong {
    font-size: 4.4cqw;
    font-weight: 620;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Light catching the card where the pointer is */
.o-cc-glare {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(60% 70% at var(--gx) var(--gy), rgb(255 255 255 / 0.22), transparent 60%);
    mix-blend-mode: soft-light;
    transition: background 0.2s;
}

.o-cc-back {
    transform: rotateY(180deg);
    display: flex;
    flex-direction: column;
    padding-top: 9cqw;
}

.o-cc-stripe {
    height: 14cqw;
    background: linear-gradient(#111827, #1f2937);
}

.o-cc-sign {
    display: flex;
    align-items: center;
    margin: 7cqw 7cqw 0;
}

.o-cc-sign-lines {
    flex: 1;
    height: 11cqw;
    border-radius: 1.4cqw 0 0 1.4cqw;
    background: repeating-linear-gradient(-8deg, #f1f5f9 0 2cqw, #e2e8f0 2cqw 4cqw);
}

.o-cc-cvc {
    height: 11cqw;
    display: grid;
    place-items: center;
    padding: 0 3.5cqw;
    border-radius: 0 1.4cqw 1.4cqw 0;
    background: #fff;
    color: #0f172a;
    font-size: 4.8cqw;
    font-style: italic;
    box-shadow: 0 0 0 2px #f59e0b;
}

.o-cc-fine {
    margin: auto 7cqw 6cqw;
    font-size: 2.9cqw;
    line-height: 1.4;
    opacity: 0.7;
}

.o-cc-digit-enter-active,
.o-cc-digit-leave-active {
    transition: transform 0.25s var(--ease-out), opacity 0.25s ease;
}

.o-cc-digit-enter-from {
    transform: translateY(-40%);
    opacity: 0;
}

.o-cc-digit-leave-to {
    transform: translateY(40%);
    opacity: 0;
}

.o-cc-fade-enter-active,
.o-cc-fade-leave-active {
    transition: opacity 0.18s ease, transform 0.18s ease;
}

.o-cc-fade-enter-from,
.o-cc-fade-leave-to {
    opacity: 0;
    transform: translateY(3px);
}

@media (prefers-reduced-motion: reduce) {
    .o-cc-body {
        transition: none;
    }
}
</style>
