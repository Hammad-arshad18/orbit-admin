<script setup>
/**
 * Status with a colored dot. Common statuses pick their color on their own;
 * pass `severity` for anything else.
 *
 *   <OStatusBadge status="Shipped" />
 *   <OStatusBadge status="On hold" severity="warn" />
 */
import { computed } from 'vue';
import { statusSeverity } from '@/utils/format';

const props = defineProps({
    status: { type: String, required: true },
    severity: { type: String, default: '', validator: (v) => ['', 'success', 'info', 'warn', 'danger', 'secondary', 'primary'].includes(v) },
    pulse: { type: Boolean, default: false }
});

const tone = computed(() => props.severity || statusSeverity(props.status));
</script>

<template>
    <span class="o-status" :class="`o-status-${tone}`">
        <span class="o-status-dot" :class="{ pulse }" aria-hidden="true" />
        {{ status }}
    </span>
</template>

<style scoped>
.o-status {
    --c: var(--p-surface-500);
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.2rem 0.6rem 0.2rem 0.5rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
    color: var(--app-text);
    background: color-mix(in srgb, var(--c) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--c) 22%, transparent);
}

.o-status-success { --c: #10b981; }
.o-status-info { --c: #0ea5e9; }
.o-status-warn { --c: #f59e0b; }
.o-status-danger { --c: #f43f5e; }
.o-status-primary { --c: var(--p-primary-color); }

.o-status-dot {
    position: relative;
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--c);
}

.o-status-dot.pulse::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--c);
    animation: o-pulse 1.8s ease-out infinite;
}

@keyframes o-pulse {
    to {
        transform: scale(2.6);
        opacity: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-status-dot.pulse::after {
        animation: none;
    }
}
</style>
