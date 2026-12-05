<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Button from 'primevue/button';
import { folders, labels, folderCount } from '@/data/mail';

const route = useRoute();
const navOpen = ref(false); // mobile: folder list expanded

watch(() => route.fullPath, () => (navOpen.value = false));

const isActive = (key) => route.params.folder === key;
</script>

<template>
    <div class="mail">
        <aside class="mail-nav card" :class="{ open: navOpen }">
            <router-link to="/apps/mail/compose" class="compose-link">
                <Button label="Compose" icon="pi pi-pencil" fluid />
            </router-link>
            <button type="button" class="nav-toggle" :aria-expanded="navOpen" @click="navOpen = !navOpen">
                <span>Folders</span>
                <i class="pi pi-chevron-down" :class="{ rotated: navOpen }" />
            </button>
            <div class="nav-body">
                <nav aria-label="Mail folders">
                    <router-link v-for="f in folders" :key="f.key" :to="`/apps/mail/${f.key}`" class="folder" :class="{ active: isActive(f.key) }">
                        <i :class="f.icon" />
                        <span class="folder-label">{{ f.label }}</span>
                        <span v-if="folderCount(f.key)" class="count">{{ folderCount(f.key) }}</span>
                    </router-link>
                </nav>
                <div class="labels-title">Labels</div>
                <div class="label-list">
                    <span v-for="l in labels" :key="l.key" class="label-item">
                        <span class="label-dot" :style="{ background: l.color }" />
                        {{ l.label }}
                    </span>
                </div>
            </div>
        </aside>
        <section class="mail-main">
            <router-view />
        </section>
    </div>
</template>

<style scoped>
.mail {
    display: grid;
    grid-template-columns: 15.5rem minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
}

.mail-nav {
    padding: 1rem;
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
}

.compose-link {
    display: block;
    margin-bottom: 1rem;
}

.nav-toggle {
    display: none;
}

nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.folder {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.6rem 0.75rem;
    border-radius: var(--radius-sm);
    font-weight: 500;
    color: var(--app-muted);
}

.folder:hover {
    background: var(--app-hover);
    color: var(--app-text);
}

.folder.active {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 600;
}

.folder-label {
    flex: 1;
}

.count {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.05rem 0.5rem;
    border-radius: 999px;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.labels-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--app-muted);
    margin: 1.25rem 0.75rem 0.5rem;
}

.label-list {
    display: flex;
    flex-direction: column;
}

.label-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.45rem 0.75rem;
    font-size: 0.9rem;
}

.label-dot {
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 3px;
}

.mail-main {
    min-width: 0;
}

@media (max-width: 991px) {
    .mail {
        grid-template-columns: 1fr;
    }
    .mail-nav {
        position: static;
        padding: 0.75rem;
    }
    .compose-link {
        margin-bottom: 0.5rem;
    }
    .nav-toggle {
        display: flex;
        width: 100%;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0.25rem;
        border: 0;
        background: transparent;
        color: var(--app-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }
    .nav-toggle .pi {
        transition: transform 0.2s;
    }
    .nav-toggle .rotated {
        transform: rotate(180deg);
    }
    .nav-body {
        display: none;
    }
    .mail-nav.open .nav-body {
        display: block;
    }
}
</style>
