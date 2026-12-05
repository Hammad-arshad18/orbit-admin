<script setup>
/**
 * Overlapping avatars with a "+N" count for the rest.
 *
 *   <OAvatarGroup :names="team" :max="4" />
 */
import { computed } from 'vue';
import OAvatar from './OAvatar.vue';

const props = defineProps({
    names: { type: Array, required: true },
    max: { type: Number, default: 4 },
    size: { type: String, default: 'md' }
});

// Accepts plain names or { name, src } objects
const people = computed(() => props.names.map((p) => (typeof p === 'string' ? { name: p } : p)));
const shown = computed(() => people.value.slice(0, props.max));
const rest = computed(() => people.value.length - shown.value.length);
</script>

<template>
    <span class="o-avatar-group" :class="`o-group-${size}`">
        <OAvatar v-for="p in shown" :key="p.name" :name="p.name" :src="p.src" :size="size" />
        <span v-if="rest > 0" class="o-avatar-more" :title="people.slice(max).map((p) => p.name).join(', ')">+{{ rest }}</span>
    </span>
</template>

<style scoped>
.o-avatar-group {
    display: inline-flex;
    align-items: center;
}

.o-avatar-group > * {
    box-shadow: 0 0 0 2px var(--p-surface-0);
}

.app-dark .o-avatar-group > * {
    box-shadow: 0 0 0 2px var(--p-surface-900);
}

.o-avatar-group > * + * {
    margin-left: -0.55rem;
}

.o-avatar-more {
    --size: 2.25rem;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 0.75rem;
    font-weight: 700;
    background: var(--p-surface-200);
    color: var(--p-surface-700);
}

.o-group-sm .o-avatar-more { --size: 1.75rem; }
.o-group-lg .o-avatar-more { --size: 2.75rem; }

.app-dark .o-avatar-more {
    background: var(--p-surface-700);
    color: var(--p-surface-100);
}
</style>
