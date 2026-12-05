<script setup>
/**
 * Change against a previous period: an arrow and the size of the change.
 * Green means good; set `invert` where a rise is bad (costs, churn, response time).
 *
 *   <ODeltaBadge :value="12.4" />            ↑ 12.4%  green
 *   <ODeltaBadge :value="3.1" invert />      ↑ 3.1%   red
 */
import { computed } from 'vue';

const props = defineProps({
    value: { type: Number, required: true },
    suffix: { type: String, default: '%' },
    precision: { type: Number, default: null },
    invert: { type: Boolean, default: false }
});

const tone = computed(() => {
    if (props.value === 0) return 'neutral';
    return props.value > 0 !== props.invert ? 'up' : 'down';
});
const text = computed(() => {
    const n = Math.abs(props.value);
    return (props.precision === null ? String(n) : n.toFixed(props.precision)) + props.suffix;
});
const label = computed(() => (props.value === 0 ? 'No change' : `${props.value > 0 ? 'Up' : 'Down'} ${text.value}`));
</script>

<template>
    <span class="delta o-delta" :class="`o-delta-${tone}`" :aria-label="label">
        <i :class="value > 0 ? 'pi pi-arrow-up' : value < 0 ? 'pi pi-arrow-down' : 'pi pi-minus'" aria-hidden="true" />
        {{ text }}
    </span>
</template>

<style scoped>
.o-delta-up {
    background: color-mix(in srgb, #10b981 14%, transparent);
    color: #059669;
}

.o-delta-down {
    background: color-mix(in srgb, #f43f5e 14%, transparent);
    color: #e11d48;
}

.o-delta-neutral {
    background: var(--app-bg);
    color: var(--app-muted);
}

.app-dark .o-delta-up {
    color: #34d399;
}

.app-dark .o-delta-down {
    color: #fb7185;
}
</style>
