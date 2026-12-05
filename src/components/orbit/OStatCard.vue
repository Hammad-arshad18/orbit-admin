<script setup>
/**
 * Headline figure with its label, an optional trend line and the change
 * against a previous period. The figure counts up when it first appears.
 *
 *   <OStatCard label="Revenue" value="$98,420" icon="pi pi-wallet"
 *              :delta="12.4" compare="vs previous 30 days" :trend="[12, 18, 14, 22, 27, 31]" />
 */
import { computed } from 'vue';
import vCountUp from '@/directives/countUp';
import ODeltaBadge from './ODeltaBadge.vue';
import OSparkline from './OSparkline.vue';

const props = defineProps({
    label: { type: String, required: true },
    value: { type: [String, Number], required: true },
    icon: { type: String, default: '' },
    delta: { type: Number, default: null },
    compare: { type: String, default: '' },
    trend: { type: Array, default: null },
    invert: { type: Boolean, default: false },
    countUp: { type: Boolean, default: true }
});

// The trend line takes the color of the change: rose when it went the wrong way
const trendColor = computed(() => (props.delta !== null && props.delta < 0 !== props.invert && props.delta !== 0 ? '#f43f5e' : ''));
</script>

<template>
    <div class="card o-stat">
        <div class="o-stat-top">
            <span v-if="icon" class="o-stat-icon"><i :class="icon" aria-hidden="true" /></span>
            <span class="o-stat-label">{{ label }}</span>
            <span v-if="$slots.badge" class="o-stat-badge"><slot name="badge" /></span>
        </div>
        <div class="o-stat-body">
            <div v-if="countUp" v-count-up class="o-stat-value kpi-value mono">{{ value }}</div>
            <div v-else class="o-stat-value kpi-value mono">{{ value }}</div>
            <OSparkline v-if="trend" :values="trend" :color="trendColor" :width="88" :height="40" />
        </div>
        <div v-if="delta !== null || $slots.footer" class="o-stat-foot">
            <slot name="footer">
                <ODeltaBadge :value="delta" :invert="invert" />
                <span v-if="compare" class="muted">{{ compare }}</span>
            </slot>
        </div>
    </div>
</template>

<style scoped>
/* The card adapts to its own width, not the screen's, so it fits any grid column */
.o-stat {
    container-type: inline-size;
}

.o-stat-top {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.o-stat-icon {
    width: 2rem;
    height: 2rem;
    display: grid;
    place-items: center;
    border-radius: var(--radius-sm);
    background: var(--app-bg);
    border: 1px solid var(--app-border);
    color: var(--app-muted);
    font-size: 0.9rem;
    flex-shrink: 0;
}

.o-stat-label {
    color: var(--app-muted);
    font-weight: 560;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.o-stat-badge {
    margin-left: auto;
}

.o-stat-body {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 1rem;
}

.o-stat-value {
    font-size: 1.9rem;
    font-weight: 680;
    letter-spacing: -0.03em;
    line-height: 1.1;
    white-space: nowrap;
}

.o-stat-foot {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: 0.85rem;
    padding-top: 0.85rem;
    border-top: 1px solid var(--app-border);
    font-size: 0.8rem;
    white-space: nowrap;
}

@container (max-width: 15rem) {
    .o-stat-icon {
        display: none;
    }

    .o-stat-value {
        font-size: 1.4rem;
    }

    .o-stat-body .o-sparkline {
        display: none;
    }

    .o-stat-foot {
        flex-wrap: wrap;
        white-space: normal;
    }
}
</style>
