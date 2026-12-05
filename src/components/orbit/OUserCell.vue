<script setup>
/**
 * Avatar, name and a second line: for table rows, lists and assignees.
 *
 *   <OUserCell name="Amara Okafor" subtitle="amara@northwind.co" />
 */
import OAvatar from './OAvatar.vue';

defineProps({
    name: { type: String, required: true },
    subtitle: { type: String, default: '' },
    src: { type: String, default: '' },
    size: { type: String, default: 'md' },
    status: { type: String, default: '' }
});
</script>

<template>
    <div class="o-user">
        <OAvatar :name="name" :src="src" :size="size" :status="status" />
        <div class="o-user-text">
            <div class="o-user-name">{{ name }}</div>
            <div v-if="subtitle || $slots.default" class="o-user-sub"><slot>{{ subtitle }}</slot></div>
        </div>
    </div>
</template>

<style scoped>
.o-user {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
}

.o-user-text {
    min-width: 0;
}

.o-user-name {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.o-user-sub {
    font-size: 0.82rem;
    color: var(--app-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
