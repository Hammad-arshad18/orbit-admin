<script setup>
/**
 * Ranked list with a bar under each row, scaled to the largest value: top
 * products, pages, countries, referrers.
 * Each item: { label, value, icon?, hint? }
 *
 *   <OBarList :items="topProducts" :format="(v) => v.toLocaleString()" />
 */
import { computed } from 'vue';

const props = defineProps({
    items: { type: Array, required: true },
    format: { type: Function, default: (v) => v.toLocaleString('en-US') },
    max: { type: Number, default: null },
    limit: { type: Number, default: null }
});

const rows = computed(() => {
    const list = props.limit ? props.items.slice(0, props.limit) : props.items;
    const top = props.max ?? Math.max(...list.map((i) => i.value), 1);
    return list.map((i) => ({ ...i, share: Math.max(2, Math.round((i.value / top) * 100)) }));
});
</script>

<template>
    <ul class="o-bars">
        <li v-for="r in rows" :key="r.label" class="o-bar-row">
            <span v-if="r.icon" class="o-bar-icon"><i :class="r.icon" aria-hidden="true" /></span>
            <div class="o-bar-main">
                <div class="o-bar-text">
                    <span class="o-bar-label">{{ r.label }}<span v-if="r.hint" class="o-bar-hint">{{ r.hint }}</span></span>
                    <span class="o-bar-value mono">{{ format(r.value) }}</span>
                </div>
                <div class="o-bar-track"><span class="o-bar-fill" :style="{ width: `${r.share}%` }" /></div>
            </div>
        </li>
    </ul>
</template>

<style scoped>
.o-bars {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
}

.o-bar-row {
    display: flex;
    align-items: center;
    gap: 0.9rem;
}

.o-bar-icon {
    width: 2.5rem;
    height: 2.5rem;
    display: grid;
    place-items: center;
    border-radius: var(--radius-sm);
    background: var(--app-bg);
    border: 1px solid var(--app-border);
    color: var(--app-muted);
    flex-shrink: 0;
}

.o-bar-main {
    flex: 1;
    min-width: 0;
}

.o-bar-text {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.4rem;
}

.o-bar-label {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.o-bar-hint {
    margin-left: 0.5rem;
    font-weight: 400;
    color: var(--app-muted);
}

.o-bar-track {
    height: 6px;
    border-radius: 999px;
    background: var(--app-border);
    overflow: hidden;
}

.o-bar-fill {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--p-primary-color);
    transform-origin: left;
    animation: o-bar-grow 0.8s var(--ease-out) both;
}

@keyframes o-bar-grow {
    from {
        transform: scaleX(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-bar-fill {
        animation: none;
    }
}
</style>
