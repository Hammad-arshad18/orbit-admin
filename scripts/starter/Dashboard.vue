<script setup>
import Button from 'primevue/button';
import { useLayout } from '@/layout/composables/layout';

const { layoutState } = useLayout();

const steps = [
    { icon: 'pi pi-file-plus', title: 'Add a page', text: 'Copy src/views/pages/Empty.vue, then register it in src/router/index.js.' },
    { icon: 'pi pi-bars', title: 'Put it in the menu', text: 'Add an entry to src/layout/menu.js. The ⌘K palette finds it too.' },
    { icon: 'pi pi-palette', title: 'Pick the default look', text: 'Set preset, colors and menu type in src/layout/composables/layout.js.' },
    { icon: 'pi pi-server', title: 'Connect your data', text: 'Swap the sample notifications in src/data/notifications.js for your API.' }
];
</script>

<template>
    <div>
        <OPageHeader title="Dashboard" description="This is the Orbit starter: the app shell, auth pages and components, without the demo pages.">
            <template #actions>
                <Button label="Theme settings" icon="pi pi-palette" severity="secondary" @click="layoutState.configOpen = true" />
            </template>
        </OPageHeader>

        <div class="grid">
            <OStatCard class="xl-4 md-6" label="Your first figure" value="1,284" icon="pi pi-chart-line" :delta="8.2" compare="vs last month" :trend="[4, 6, 5, 8, 9, 12]" />
            <OStatCard class="xl-4 md-6" label="Another figure" value="$42,900" icon="pi pi-wallet" :delta="3.1" compare="vs last month" :trend="[9, 8, 10, 11, 10, 13]" />
            <OStatCard class="xl-4" label="One more" value="97.4%" icon="pi pi-check-circle" :delta="-0.4" compare="vs last month" :trend="[12, 11, 12, 10, 11, 10]" />

            <OCard title="Start building" subtitle="Four files you'll change first">
                <ol class="steps">
                    <li v-for="s in steps" :key="s.title">
                        <span class="steps-icon"><i :class="s.icon" aria-hidden="true" /></span>
                        <div>
                            <strong>{{ s.title }}</strong>
                            <p class="muted">{{ s.text }}</p>
                        </div>
                    </li>
                </ol>
            </OCard>
        </div>
    </div>
</template>

<style scoped>
.steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1.25rem;
}

.steps li {
    display: flex;
    gap: 0.85rem;
    align-items: flex-start;
}

.steps-icon {
    flex: none;
    width: 2.5rem;
    height: 2.5rem;
    display: grid;
    place-items: center;
    border-radius: var(--radius-sm);
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.steps p {
    margin-top: 0.2rem;
    font-size: 0.875rem;
}
</style>
