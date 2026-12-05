<script setup>
/**
 * Page title row: a heading, an optional line under it, and actions on the right.
 *
 *   <OPageHeader title="Customers" description="Everyone who bought in the last year.">
 *       <template #actions><Button label="Add customer" icon="pi pi-plus" /></template>
 *   </OPageHeader>
 */
defineProps({
    title: { type: String, required: true },
    description: { type: String, default: '' }
});
</script>

<template>
    <header class="page-header">
        <div>
            <slot name="title"><h1>{{ title }}</h1></slot>
            <p v-if="description || $slots.description"><slot name="description">{{ description }}</slot></p>
        </div>
        <div v-if="$slots.actions" class="page-actions"><slot name="actions" /></div>
    </header>
</template>
