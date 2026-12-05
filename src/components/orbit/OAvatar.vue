<script setup>
/**
 * Person's picture, or their initials on a soft color that is always the same
 * for the same name.
 *
 *   <OAvatar name="Amara Okafor" />
 *   <OAvatar name="Kenji Tanaka" src="/photos/kenji.jpg" size="lg" status="online" />
 */
import { computed, ref, watch } from 'vue';
import { initials, avatarStyle } from '@/utils/format';

const props = defineProps({
    name: { type: String, required: true },
    src: { type: String, default: '' },
    size: { type: String, default: 'md', validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v) },
    square: { type: Boolean, default: false },
    status: { type: String, default: '', validator: (v) => ['', 'online', 'away', 'busy', 'offline'].includes(v) }
});

const broken = ref(false);
watch(() => props.src, () => (broken.value = false));
const tint = computed(() => avatarStyle(props.name));
</script>

<template>
    <span class="o-avatar" :class="[`o-avatar-${size}`, { square }]" :title="name">
        <img v-if="src && !broken" :src="src" :alt="name" @error="broken = true" />
        <span v-else class="o-avatar-initials" :style="tint" role="img" :aria-label="name">{{ initials(name) }}</span>
        <span v-if="status" class="o-avatar-status" :class="`is-${status}`" :aria-label="status" />
    </span>
</template>

<style scoped>
.o-avatar {
    --size: 2.25rem;
    /* Solid base under the tinted initials, so overlapping avatars stay clean */
    --o-avatar-base: var(--p-surface-0);
    position: relative;
    background: var(--o-avatar-base);
    display: inline-flex;
    width: var(--size);
    height: var(--size);
    flex-shrink: 0;
    border-radius: 50%;
    font-size: calc(var(--size) * 0.36);
}

.o-avatar-sm { --size: 1.75rem; }
.o-avatar-lg { --size: 2.75rem; }
.o-avatar-xl { --size: 3.75rem; }

.o-avatar.square {
    border-radius: var(--radius-sm);
}

.o-avatar img,
.o-avatar-initials {
    width: 100%;
    height: 100%;
    border-radius: inherit;
}

.o-avatar img {
    object-fit: cover;
}

.o-avatar-initials {
    display: grid;
    place-items: center;
    font-weight: 700;
    letter-spacing: 0.01em;
}

.o-avatar-status {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 28%;
    height: 28%;
    min-width: 8px;
    min-height: 8px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--o-avatar-base);
}

.app-dark .o-avatar {
    --o-avatar-base: var(--p-surface-900);
}

.is-online { background: #10b981; }
.is-away { background: #f59e0b; }
.is-busy { background: #f43f5e; }
.is-offline { background: var(--p-surface-400); }
</style>
