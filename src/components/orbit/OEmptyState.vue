<script setup>
/**
 * What to show when there is nothing yet, or a search found nothing: say what
 * is missing and offer the next step.
 *
 *   <OEmptyState icon="pi pi-inbox" title="No orders yet"
 *                description="Orders appear here as soon as a customer checks out.">
 *       <Button label="Share your store" icon="pi pi-link" />
 *   </OEmptyState>
 */
defineProps({
    icon: { type: String, default: 'pi pi-inbox' },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    compact: { type: Boolean, default: false }
});
</script>

<template>
    <div class="o-empty" :class="{ compact }">
        <span class="o-empty-icon"><i :class="icon" aria-hidden="true" /></span>
        <h3 class="o-empty-title">{{ title }}</h3>
        <p v-if="description" class="o-empty-text">{{ description }}</p>
        <div v-if="$slots.default" class="o-empty-actions"><slot /></div>
    </div>
</template>

<style scoped>
.o-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 3rem 1.5rem;
}

.o-empty.compact {
    padding: 1.5rem 1rem;
}

.o-empty-icon {
    width: 3.25rem;
    height: 3.25rem;
    display: grid;
    place-items: center;
    border-radius: var(--radius);
    background: var(--app-bg);
    border: 1px solid var(--app-border);
    color: var(--app-muted);
    font-size: 1.3rem;
    margin-bottom: 1rem;
}

.compact .o-empty-icon {
    width: 2.5rem;
    height: 2.5rem;
    font-size: 1rem;
    margin-bottom: 0.75rem;
}

.o-empty-title {
    font-size: 1.05rem;
    font-weight: 640;
}

.o-empty-text {
    margin-top: 0.35rem;
    max-width: 34ch;
    color: var(--app-muted);
}

.o-empty-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 1.25rem;
}
</style>
