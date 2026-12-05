<script setup>
/**
 * Shipment progress: the stages an order goes through, how far it has got,
 * the carrier and tracking number (with copy), and the scan history.
 * A cancelled order shows where it stopped.
 *
 *   <OOrderTracker :current="2" eta="Mon, Dec 8" carrier="UPS" tracking="1Z999AA10123456784"
 *                  :events="[{ title: 'Departed facility', place: 'Louisville, KY', time: 'Dec 5, 06:12' }]" />
 */
import { computed, ref } from 'vue';

const props = defineProps({
    stages: {
        type: Array,
        default: () => [
            { label: 'Placed', icon: 'pi pi-shopping-bag' },
            { label: 'Packed', icon: 'pi pi-box' },
            { label: 'Shipped', icon: 'pi pi-truck' },
            { label: 'Out for delivery', icon: 'pi pi-map-marker' },
            { label: 'Delivered', icon: 'pi pi-home' }
        ]
    },
    current: { type: Number, default: 0 }, // index of the latest stage reached
    dates: { type: Array, default: () => [] }, // one per stage, reached or expected
    cancelled: { type: Boolean, default: false },
    eta: { type: String, default: '' },
    carrier: { type: String, default: '' },
    tracking: { type: String, default: '' },
    events: { type: Array, default: () => [] }, // { title, place?, time }, newest first
    eventsShown: { type: Number, default: 3 }
});

const list = computed(() => props.stages.map((s) => (typeof s === 'string' ? { label: s, icon: 'pi pi-circle' } : s)));
const last = computed(() => list.value.length - 1);
const delivered = computed(() => !props.cancelled && props.current >= last.value);
const fill = computed(() => (last.value ? (Math.min(props.current, last.value) / last.value) * 100 : 0));
const state = (i) => (props.cancelled && i > props.current ? 'stopped' : i < props.current || delivered.value ? 'done' : i === props.current ? 'current' : 'upcoming');

const headline = computed(() => {
    if (props.cancelled) return 'Cancelled';
    if (delivered.value) return 'Delivered';
    return props.eta ? `Arrives ${props.eta}` : list.value[props.current]?.label;
});

const copied = ref(false);
function copy() {
    navigator.clipboard?.writeText(props.tracking).catch(() => {});
    copied.value = true;
    setTimeout(() => (copied.value = false), 1600);
}
const allEvents = ref(false);
const shownEvents = computed(() => (allEvents.value ? props.events : props.events.slice(0, props.eventsShown)));
</script>

<template>
    <div class="o-track" :class="{ cancelled, delivered }">
        <div class="o-track-head">
            <div>
                <div class="o-track-headline">{{ headline }}</div>
                <div v-if="carrier || tracking" class="o-track-carrier">
                    <span v-if="carrier">{{ carrier }}</span>
                    <button v-if="tracking" type="button" class="o-track-no mono" :aria-label="`Copy tracking number ${tracking}`" @click="copy">
                        {{ tracking }} <i :class="copied ? 'pi pi-check' : 'pi pi-copy'" aria-hidden="true" />
                    </button>
                    <span class="o-track-sr" aria-live="polite">{{ copied ? 'Tracking number copied' : '' }}</span>
                </div>
            </div>
            <slot name="actions" />
        </div>

        <ol class="o-track-line" :style="{ '--fill': fill, '--n': list.length }" :aria-label="`Shipment progress: ${headline}`">
            <li v-for="(s, i) in list" :key="s.label" class="o-track-stage" :class="`is-${state(i)}`" :aria-current="state(i) === 'current' ? 'step' : undefined">
                <span class="o-track-dot"><i :class="cancelled && i === current ? 'pi pi-times' : s.icon" aria-hidden="true" /></span>
                <span class="o-track-label">{{ s.label }}</span>
                <span v-if="dates[i]" class="o-track-date mono">{{ dates[i] }}</span>
            </li>
        </ol>

        <div v-if="events.length" class="o-track-events">
            <TransitionGroup tag="ul" name="o-track-ev">
                <li v-for="(e, i) in shownEvents" :key="e.time + e.title" :class="{ latest: i === 0 }">
                    <span class="o-track-ev-dot" aria-hidden="true" />
                    <div class="o-track-ev-main">
                        <strong>{{ e.title }}</strong>
                        <span v-if="e.place" class="muted">{{ e.place }}</span>
                    </div>
                    <time class="muted mono">{{ e.time }}</time>
                </li>
            </TransitionGroup>
            <button v-if="events.length > eventsShown" type="button" class="o-track-more" :aria-expanded="allEvents" @click="allEvents = !allEvents">
                {{ allEvents ? 'Show less' : `Show all ${events.length} updates` }}
                <i class="pi pi-chevron-down" :class="{ up: allEvents }" aria-hidden="true" />
            </button>
        </div>
    </div>
</template>

<style scoped>
.o-track {
    --tone: var(--p-primary-color);
}

.o-track.delivered {
    --tone: #10b981;
}

.o-track.cancelled {
    --tone: #f43f5e;
}

.o-track-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
}

.o-track-headline {
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
}

.o-track-carrier {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.25rem;
    font-size: 0.85rem;
    color: var(--app-muted);
}

.o-track-no {
    all: unset;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.15rem 0.5rem;
    border-radius: 6px;
    background: var(--app-hover);
    color: var(--app-text);
    font-size: 0.8rem;
}

.o-track-no:hover {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.o-track-no:focus-visible {
    outline: 2px solid var(--p-primary-color);
}

.o-track-no .pi {
    font-size: 0.72rem;
}

.o-track-line {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
}

.o-track-line::before,
.o-track-line::after {
    content: '';
    position: absolute;
    top: 1.25rem;
    left: calc(50% / var(--n));
    height: 4px;
    margin-top: -2px;
    border-radius: 4px;
}

.o-track-line::before {
    right: calc(50% / var(--n));
    background: var(--app-border);
}

.o-track-line::after {
    width: calc((100% - 100% / var(--n)) * var(--fill) / 100);
    background: linear-gradient(90deg, color-mix(in srgb, var(--tone) 55%, transparent), var(--tone));
    transform-origin: left;
    animation: o-track-grow 1s var(--ease-out) 0.15s backwards;
    transition: width var(--dur-reveal) var(--ease-out), background var(--dur-move) ease;
}

.o-track-stage {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    text-align: center;
    padding: 0 0.2rem;
}

.o-track-dot {
    width: 2.5rem;
    height: 2.5rem;
    display: grid;
    place-items: center;
    margin-bottom: 0.35rem;
    border-radius: 50%;
    background: var(--app-card);
    border: 2px solid var(--app-border);
    color: var(--app-muted);
    font-size: 0.9rem;
}

.is-done .o-track-dot {
    background: var(--tone);
    border-color: var(--tone);
    color: #fff;
}

.is-current .o-track-dot {
    border-color: var(--tone);
    color: var(--tone);
    background: color-mix(in srgb, var(--tone) 10%, var(--app-card));
}

/* The current stage sends out a slow ring, so the eye finds it first */
.is-current .o-track-dot::after {
    content: '';
    position: absolute;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: 2px solid var(--tone);
    animation: o-track-ping 2s var(--ease-out) infinite;
}

.cancelled .is-current .o-track-dot {
    background: var(--tone);
    color: #fff;
}

.cancelled .is-current .o-track-dot::after {
    display: none;
}

.is-stopped {
    opacity: 0.45;
}

.o-track-label {
    font-size: 0.82rem;
    font-weight: 620;
    color: var(--app-muted);
}

.is-done .o-track-label,
.is-current .o-track-label {
    color: var(--app-text);
}

.o-track-date {
    font-size: 0.72rem;
    color: var(--app-muted);
}

.o-track-events {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--app-border);
}

.o-track-events ul {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.o-track-events li {
    position: relative;
    display: grid;
    grid-template-columns: 1rem minmax(0, 1fr) auto;
    gap: 0.75rem;
    align-items: start;
    font-size: 0.85rem;
}

/* Thread joining the updates */
.o-track-events li:not(:last-child)::before {
    content: '';
    position: absolute;
    left: calc(0.5rem - 1px);
    top: 1rem;
    bottom: -1rem;
    width: 2px;
    background: var(--app-border);
}

.o-track-ev-dot {
    width: 0.65rem;
    height: 0.65rem;
    margin: 0.3rem auto 0;
    border-radius: 50%;
    background: var(--app-border);
    position: relative;
}

.latest .o-track-ev-dot {
    background: var(--tone);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--tone) 20%, transparent);
}

.o-track-ev-main {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
}

.o-track-events time {
    font-size: 0.75rem;
    white-space: nowrap;
}

.o-track-more {
    all: unset;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin: 1rem 0 0 1.75rem;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--app-primary-text);
}

.o-track-more:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
    border-radius: 4px;
}

.o-track-more .pi {
    font-size: 0.7rem;
    transition: transform var(--dur-move) var(--ease-out);
}

.o-track-more .pi.up {
    transform: rotate(180deg);
}

.o-track-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

.o-track-ev-enter-active {
    transition: opacity var(--dur-move) ease, transform var(--dur-move) var(--ease-out);
}

.o-track-ev-enter-from {
    opacity: 0;
    transform: translateY(-6px);
}

@keyframes o-track-grow {
    from {
        transform: scaleX(0);
    }
}

@keyframes o-track-ping {
    from {
        transform: scale(1);
        opacity: 0.6;
    }
    to {
        transform: scale(1.7);
        opacity: 0;
    }
}

@media (max-width: 560px) {
    .o-track-label {
        font-size: 0.7rem;
    }

    .o-track-date {
        display: none;
    }

    .o-track-dot {
        width: 2.1rem;
        height: 2.1rem;
        font-size: 0.8rem;
    }

    .o-track-line::before,
    .o-track-line::after {
        top: 1.05rem;
    }

    .is-current .o-track-dot::after {
        width: 2.1rem;
        height: 2.1rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-track-line::after,
    .is-current .o-track-dot::after {
        animation: none;
    }
}
</style>
