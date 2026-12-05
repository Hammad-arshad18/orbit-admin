<script setup>
import { ref } from 'vue';
import Button from 'primevue/button';
import ButtonGroup from 'primevue/buttongroup';
import SplitButton from 'primevue/splitbutton';
import SpeedDial from 'primevue/speeddial';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const severities = ['primary', 'secondary', 'success', 'info', 'warn', 'help', 'danger', 'contrast'];
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const sev = (s) => (s === 'primary' ? undefined : s);

const loading = ref(false);
const load = () => {
    loading.value = true;
    setTimeout(() => (loading.value = false), 1800);
};

const notify = (summary) => toast.add({ severity: 'info', summary, life: 1800 });
const splitItems = [
    { label: 'Save as draft', icon: 'pi pi-file', command: () => notify('Saved as draft') },
    { label: 'Save & publish', icon: 'pi pi-send', command: () => notify('Published') },
    { separator: true },
    { label: 'Discard', icon: 'pi pi-trash', command: () => notify('Discarded') }
];
const dialItems = [
    { label: 'Add', icon: 'pi pi-plus', command: () => notify('Add') },
    { label: 'Edit', icon: 'pi pi-pencil', command: () => notify('Edit') },
    { label: 'Share', icon: 'pi pi-share-alt', command: () => notify('Share') },
    { label: 'Delete', icon: 'pi pi-trash', command: () => notify('Delete') }
];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Button</h1>
                <p>Severities, variants, sizes, states and grouped actions.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">Severities</div>
                <div class="wrap">
                    <Button v-for="s in severities" :key="s" :label="label(s)" :severity="sev(s)" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Outlined</div>
                <div class="wrap">
                    <Button v-for="s in severities" :key="s" :label="label(s)" :severity="sev(s)" outlined />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Text</div>
                <div class="wrap">
                    <Button v-for="s in severities" :key="s" :label="label(s)" :severity="sev(s)" text />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Raised &amp; rounded</div>
                <div class="wrap">
                    <Button v-for="s in severities.slice(0, 4)" :key="'r' + s" :label="label(s)" :severity="sev(s)" raised />
                    <Button v-for="s in severities.slice(4)" :key="'o' + s" :label="label(s)" :severity="sev(s)" rounded />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Icons</div>
                <div class="wrap">
                    <Button label="Download" icon="pi pi-download" />
                    <Button label="Next" icon="pi pi-arrow-right" icon-pos="right" severity="secondary" />
                    <Button label="Upload" icon="pi pi-upload" icon-pos="top" outlined />
                    <Button icon="pi pi-heart" aria-label="Favorite" rounded severity="danger" />
                    <Button icon="pi pi-bookmark" aria-label="Bookmark" rounded outlined />
                    <Button icon="pi pi-cog" aria-label="Settings" rounded text severity="secondary" />
                    <Button icon="pi pi-check" aria-label="Done" rounded severity="success" variant="outlined" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Sizes &amp; states</div>
                <div class="wrap align">
                    <Button label="Small" size="small" icon="pi pi-check" />
                    <Button label="Normal" icon="pi pi-check" />
                    <Button label="Large" size="large" icon="pi pi-check" />
                </div>
                <div class="wrap gap-top">
                    <Button label="Disabled" disabled />
                    <Button :label="loading ? 'Saving…' : 'Click to load'" :loading="loading" icon="pi pi-save" @click="load" />
                    <Button label="Badge" icon="pi pi-bell" badge="8" badge-severity="danger" outlined />
                    <Button as="a" label="Link button" href="#" link />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">ButtonGroup</div>
                <div class="stack">
                    <ButtonGroup>
                        <Button label="Day" severity="secondary" outlined />
                        <Button label="Week" />
                        <Button label="Month" severity="secondary" outlined />
                    </ButtonGroup>
                    <ButtonGroup>
                        <Button icon="pi pi-align-left" aria-label="Align left" severity="secondary" outlined />
                        <Button icon="pi pi-align-center" aria-label="Align center" severity="secondary" outlined />
                        <Button icon="pi pi-align-right" aria-label="Align right" severity="secondary" outlined />
                        <Button icon="pi pi-align-justify" aria-label="Justify" severity="secondary" outlined />
                    </ButtonGroup>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">SplitButton</div>
                <div class="wrap">
                    <SplitButton label="Save" icon="pi pi-check" :model="splitItems" @click="notify('Saved')" />
                    <SplitButton label="Export" :model="splitItems" severity="secondary" outlined @click="notify('Exported')" />
                    <SplitButton label="Danger" :model="splitItems" severity="danger" text @click="notify('Clicked')" />
                </div>
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">SpeedDial</div>
                        <div class="card-subtitle">Floating action menus in different directions.</div>
                    </div>
                </div>
                <div class="dial-area">
                    <SpeedDial :model="dialItems" direction="up" :style="{ position: 'absolute', left: '15%', bottom: '1rem' }" :tooltip-options="{ position: 'left' }" />
                    <SpeedDial :model="dialItems" direction="right" :style="{ position: 'absolute', left: '40%', top: 'calc(50% - 1.5rem)' }" />
                    <SpeedDial :model="dialItems" :radius="90" type="quarter-circle" direction="up-left" :style="{ position: 'absolute', right: '1rem', bottom: '1rem' }" />
                    <SpeedDial :model="dialItems" :radius="80" type="circle" :style="{ position: 'absolute', left: 'calc(70% - 1.5rem)', top: 'calc(50% - 1.5rem)' }" button-class="p-button-help" />
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1.1rem;
}

.wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
}

.align {
    align-items: center;
}

.gap-top {
    margin-top: 1rem;
}

.stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
}

.dial-area {
    position: relative;
    height: 20rem;
    border-radius: var(--radius-sm);
    background: radial-gradient(circle at 1px 1px, var(--app-border) 1px, transparent 0) 0 0 / 18px 18px;
    overflow: hidden;
}
</style>
