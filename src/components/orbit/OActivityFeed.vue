<script setup>
/**
 * Recent events, newest first, joined by a thin line.
 * Each item: { icon, title, text?, time?, tone? } where tone is
 * primary | green | amber | rose | sky | neutral.
 *
 *   <OActivityFeed :items="activities" />
 */
defineProps({
    items: { type: Array, required: true },
    connected: { type: Boolean, default: true }
});

const toneClass = (tone = 'neutral') => (tone.startsWith('tone-') ? tone : `tone-${tone}`);
</script>

<template>
    <ol class="o-feed" :class="{ connected }">
        <li v-for="(a, i) in items" :key="a.id ?? i" class="o-feed-item">
            <span class="o-feed-icon" :class="toneClass(a.tone)"><i :class="a.icon || 'pi pi-circle-fill'" aria-hidden="true" /></span>
            <div class="o-feed-body">
                <slot name="item" :item="a">
                    <div class="o-feed-title">{{ a.title }}</div>
                    <div v-if="a.text" class="o-feed-text">{{ a.text }}</div>
                </slot>
            </div>
            <time v-if="a.time" class="o-feed-time">{{ a.time }}</time>
        </li>
    </ol>
</template>

<style scoped>
.o-feed {
    list-style: none;
    margin: 0;
    padding: 0;
}

.o-feed-item {
    position: relative;
    display: flex;
    gap: 0.85rem;
    align-items: flex-start;
    padding-bottom: 1.1rem;
    font-size: 0.9rem;
}

.o-feed-item:last-child {
    padding-bottom: 0;
}

.connected .o-feed-item:not(:last-child)::before {
    content: '';
    position: absolute;
    left: calc(1.125rem - 0.5px);
    top: 2.5rem;
    bottom: 0.25rem;
    width: 1px;
    background: var(--app-border);
}

.o-feed-icon {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 0.9rem;
    flex-shrink: 0;
}

.o-feed-icon.tone-neutral {
    background: var(--app-bg);
    color: var(--app-muted);
}

.o-feed-body {
    flex: 1;
    min-width: 0;
    padding-top: 0.1rem;
}

.o-feed-title {
    font-weight: 600;
}

.o-feed-text {
    color: var(--app-muted);
}

.o-feed-time {
    font-size: 0.78rem;
    color: var(--app-muted);
    white-space: nowrap;
    padding-top: 0.15rem;
}
</style>
