<script setup>
import { computed, ref } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Select from 'primevue/select';
import Drawer from 'primevue/drawer';
import { useToast } from 'primevue/usetoast';
import { OAvatar, OAvatarGroup, OCard, OKanban, OPageHeader, OProgressRing, ORoadmap, OStatusBadge } from '@/components/orbit';
import { cards as seed, columns, roadmap, roadmapGroups } from '@/data/projects';
import { team } from '@/data/apps';
import { TODAY } from '@/data/analytics';

const toast = useToast();
const view = ref('Board');
const cards = ref(seed.map((c) => ({ ...c })));

const total = computed(() => cards.value.length);
const done = computed(() => cards.value.filter((c) => c.status === 'done').length);
const late = computed(() => cards.value.filter((c) => c.status !== 'done' && c.due && new Date(c.due) < new Date(`${TODAY}T00:00`)).length);
const inFlight = computed(() => cards.value.filter((c) => c.status === 'progress' || c.status === 'review').length);
const launch = new Date('2027-01-27T00:00');
const daysLeft = Math.round((launch - new Date(`${TODAY}T00:00`)) / 86400000);

let nextId = 1000;
function onAdd({ column, title }) {
    cards.value.push({ id: nextId++, status: column, title, priority: 'medium', assignee: 'Alex Morgan' });
}
function onMove({ item, from, to }) {
    if (from === to) return;
    const label = columns.find((c) => c.key === to).label;
    if (to === 'done') toast.add({ severity: 'success', summary: 'Marked as done', detail: item.title, life: 2200 });
    else toast.add({ severity: 'info', summary: `Moved to ${label}`, detail: item.title, life: 1800 });
}

// Card details
const open = ref(false);
const current = ref(null);
const statusOptions = columns.map((c) => ({ label: c.label, value: c.key }));
const priorityOptions = [
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' }
];
function openCard(item) {
    current.value = cards.value.find((c) => c.id === item.id);
    open.value = true;
}
const statusOf = (key) => columns.find((c) => c.key === key);
const fmt = (d) => new Date(`${d}T00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
</script>

<template>
    <div class="projects">
        <OPageHeader title="Orbit 4.0 launch" :description="`Ships January 27, ${daysLeft} days from today. Templates, SSO and shared dashboards.`">
            <template #actions>
                <OAvatarGroup :names="team" :max="4" size="sm" />
                <Button label="Share" icon="pi pi-share-alt" severity="secondary" outlined />
                <Button label="New task" icon="pi pi-plus" @click="onAdd({ column: 'next', title: 'Untitled task' })" />
            </template>
        </OPageHeader>

        <div class="card strip">
            <div class="strip-progress">
                <OProgressRing :value="done" :max="total" :size="58" :stroke="6" label="Tasks done" />
                <div>
                    <div class="strip-label">Progress</div>
                    <div class="strip-value mono">{{ done }} of {{ total }} tasks</div>
                </div>
            </div>
            <div class="strip-item">
                <div class="strip-label">In flight</div>
                <div class="strip-value mono">{{ inFlight }}</div>
            </div>
            <div class="strip-item">
                <div class="strip-label">Past due</div>
                <div class="strip-value mono" :class="{ warn: late }">{{ late }}</div>
            </div>
            <div class="strip-item">
                <div class="strip-label">Health</div>
                <OStatusBadge :status="late > 1 ? 'At risk' : 'On track'" :severity="late > 1 ? 'warn' : 'success'" pulse />
            </div>
            <SelectButton v-model="view" :options="['Board', 'Roadmap']" :allow-empty="false" class="strip-switch" aria-label="View" />
        </div>

        <Transition name="view" mode="out-in">
            <OKanban v-if="view === 'Board'" key="board" v-model="cards" :columns="columns" addable class="board" @add="onAdd" @move="onMove" @open="openCard" />
            <OCard v-else key="roadmap" title="Roadmap" subtitle="October to launch. Hover a bar for its dates; striped bars are past their end date.">
                <ORoadmap :items="roadmap" :groups="roadmapGroups" :today="TODAY" />
            </OCard>
        </Transition>

        <Drawer v-model:visible="open" position="right" class="task-drawer" :style="{ width: 'min(28rem, 100vw)' }" :header="current ? `Task #${current.id}` : ''">
            <div v-if="current" class="task">
                <textarea v-model="current.title" class="task-title" rows="2" aria-label="Title" />
                <dl class="task-fields">
                    <dt>Status</dt>
                    <dd>
                        <Select v-model="current.status" :options="statusOptions" option-label="label" option-value="value" class="w-full" aria-label="Status">
                            <template #value="{ value }"><span class="status-opt"><i :style="{ background: statusOf(value)?.color }" />{{ statusOf(value)?.label }}</span></template>
                            <template #option="{ option }"><span class="status-opt"><i :style="{ background: statusOf(option.value).color }" />{{ option.label }}</span></template>
                        </Select>
                    </dd>
                    <dt>Assignee</dt>
                    <dd>
                        <Select v-model="current.assignee" :options="team" class="w-full" aria-label="Assignee">
                            <template #value="{ value }"><span v-if="value" class="status-opt"><OAvatar :name="value" size="sm" />{{ value }}</span></template>
                            <template #option="{ option }"><span class="status-opt"><OAvatar :name="option" size="sm" />{{ option }}</span></template>
                        </Select>
                    </dd>
                    <dt>Priority</dt>
                    <dd><SelectButton v-model="current.priority" :options="priorityOptions" option-label="label" option-value="value" :allow-empty="false" size="small" aria-label="Priority" /></dd>
                    <dt>Due</dt>
                    <dd class="muted">{{ current.due ? fmt(current.due) : 'No due date' }}</dd>
                    <dt>Tags</dt>
                    <dd class="tags"><span v-for="t in current.tags || []" :key="t">{{ t }}</span><span v-if="!current.tags?.length" class="muted">None</span></dd>
                </dl>
                <div v-if="current.progress !== undefined" class="task-progress">
                    <div class="task-progress-head"><span>Checklist</span><span class="mono">{{ current.progress }}%</span></div>
                    <input v-model.number="current.progress" type="range" min="0" max="100" step="5" aria-label="Progress" />
                </div>
            </div>
        </Drawer>
    </div>
</template>

<style scoped>
.strip {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
    padding: 1rem 1.35rem;
}

.strip-progress {
    display: flex;
    align-items: center;
    gap: 0.9rem;
}

.strip-item {
    padding-left: 2rem;
    border-left: 1px solid var(--app-border);
}

.strip-label {
    font-size: 0.78rem;
    color: var(--app-muted);
    font-weight: 560;
    margin-bottom: 0.2rem;
}

.strip-value {
    font-size: 1.15rem;
    font-weight: 680;
    letter-spacing: -0.02em;
}

.strip-value.warn {
    color: #e11d48;
}

.app-dark .strip-value.warn {
    color: #fb7185;
}

.strip-switch {
    margin-left: auto;
}

.view-enter-active,
.view-leave-active {
    transition: opacity var(--dur-state) ease, transform var(--dur-move) var(--ease-out);
}

.view-enter-from {
    opacity: 0;
    transform: translateY(6px);
}

.view-leave-to {
    opacity: 0;
}

.task {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.task-title {
    font: inherit;
    font-size: 1.2rem;
    font-weight: 650;
    letter-spacing: -0.01em;
    line-height: 1.35;
    resize: none;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    padding: 0.4rem 0.5rem;
    margin: -0.4rem -0.5rem 0;
    background: transparent;
    color: var(--app-text);
}

.task-title:hover {
    border-color: var(--app-border);
}

.task-title:focus {
    outline: none;
    border-color: var(--p-primary-color);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--p-primary-color) 20%, transparent);
}

.task-fields {
    display: grid;
    grid-template-columns: 6rem minmax(0, 1fr);
    align-items: center;
    gap: 0.9rem 1rem;
    margin: 0;
    font-size: 0.875rem;
}

.task-fields dt {
    color: var(--app-muted);
    font-weight: 560;
}

.task-fields dd {
    margin: 0;
}

.w-full {
    width: 100%;
}

.status-opt {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
}

.status-opt > i {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
}

.tags span:not(.muted) {
    font-size: 0.75rem;
    font-weight: 650;
    padding: 0.15rem 0.55rem;
    border-radius: 999px;
    background: var(--app-hover);
}

.task-progress {
    padding-top: 1.25rem;
    border-top: 1px solid var(--app-border);
}

.task-progress-head {
    display: flex;
    justify-content: space-between;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.6rem;
}

.task-progress input {
    width: 100%;
    accent-color: var(--p-primary-color);
}

@media (max-width: 768px) {
    .strip {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
    }

    .strip-progress,
    .strip-switch {
        grid-column: 1 / -1;
    }

    .strip-item {
        padding-left: 0;
        border-left: 0;
    }

    .strip-switch {
        margin-left: 0;
    }
}
</style>
