<script setup>
/**
 * Section card with an optional header (title, subtitle, actions) and footer.
 * `flush` removes the body padding, for tables and lists that run edge to edge.
 *
 *   <OCard title="Recent orders" subtitle="Across all channels" flush>
 *       <template #actions><Button label="View all" text /></template>
 *       <DataTable ... />
 *   </OCard>
 */
defineProps({
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    flush: { type: Boolean, default: false },
    as: { type: String, default: 'section' }
});
</script>

<template>
    <component :is="as" class="card o-card" :class="{ flush }">
        <div v-if="title || $slots.title || $slots.actions" class="card-header">
            <div>
                <slot name="title"><div class="card-title">{{ title }}</div></slot>
                <div v-if="subtitle || $slots.subtitle" class="card-subtitle"><slot name="subtitle">{{ subtitle }}</slot></div>
            </div>
            <div v-if="$slots.actions" class="o-card-actions"><slot name="actions" /></div>
        </div>
        <slot />
        <footer v-if="$slots.footer" class="o-card-footer"><slot name="footer" /></footer>
    </component>
</template>

<style scoped>
.o-card {
    display: flex;
    flex-direction: column;
}

.o-card.flush > :deep(.card-header) {
    margin-bottom: 1rem;
}

.o-card-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.o-card-footer {
    margin-top: auto;
    padding-top: 1rem;
    border-top: 1px solid var(--app-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.875rem;
    color: var(--app-muted);
}

.o-card.flush .o-card-footer {
    padding: 0.9rem 1.35rem;
}
</style>
