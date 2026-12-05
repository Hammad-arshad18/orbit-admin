<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import SelectButton from 'primevue/selectbutton';
import DatePicker from 'primevue/datepicker';
import Dialog from 'primevue/dialog';
import Textarea from 'primevue/textarea';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { team } from '@/data/apps';
import { initials, avatarStyle } from '@/utils/format';

const toast = useToast();

const priorities = [
    { value: 'high', label: 'High', tone: 'tone-rose' },
    { value: 'medium', label: 'Medium', tone: 'tone-amber' },
    { value: 'low', label: 'Low', tone: 'tone-green' }
];
const priorityOf = (v) => priorities.find((p) => p.value === v);

let nextId = 100;
const t = (title, group, priority, assignee, due, done = false, note = '') => ({ id: nextId++, title, group, priority, assignee, due: new Date(due), done, note });

const tasks = ref([
    t('Finalize Q4 operations deck', 'today', 'high', 'Alex Morgan', '2026-12-04', false, 'Add the churn cohort slide'),
    t('Review release 4.2 on staging', 'today', 'high', 'Kenji Tanaka', '2026-12-04'),
    t('Reply to enterprise trial questions', 'today', 'medium', 'Leila Haddad', '2026-12-04', true),
    t('Approve new icon set', 'today', 'low', 'Alex Morgan', '2026-12-04', true),
    t('Draft H1 hiring plan', 'upcoming', 'medium', 'Alex Morgan', '2026-12-08'),
    t('Pricing page A/B test write-up', 'upcoming', 'medium', 'Diego Reyes', '2026-12-09'),
    t('Book offsite venue in Lisbon', 'upcoming', 'low', 'Priya Mehta', '2026-12-12'),
    t('Renew SOC 2 report', 'upcoming', 'high', 'Alex Morgan', '2026-12-15'),
    t('Migrate analytics to new warehouse', 'later', 'medium', 'Kenji Tanaka', '2027-01-10'),
    t('Customer advisory board kickoff', 'later', 'low', 'Leila Haddad', '2027-01-20')
]);

const groups = [
    { key: 'today', label: 'Today', icon: 'pi pi-sun' },
    { key: 'upcoming', label: 'This week', icon: 'pi pi-calendar' },
    { key: 'later', label: 'Later', icon: 'pi pi-clock' }
];

const filter = ref('All');
const mine = ref(false);
const visibleIn = (g) =>
    tasks.value.filter(
        (x) => x.group === g && (filter.value === 'All' || (filter.value === 'Open' ? !x.done : x.done)) && (!mine.value || x.assignee === 'Alex Morgan')
    );

const doneCount = computed(() => tasks.value.filter((x) => x.done).length);
const progress = computed(() => (tasks.value.length ? Math.round((doneCount.value / tasks.value.length) * 100) : 0));
const overdue = computed(() => tasks.value.filter((x) => !x.done && x.due < new Date('2026-12-04T00:00')).length);
const highOpen = computed(() => tasks.value.filter((x) => !x.done && x.priority === 'high').length);

const quickTitle = ref({ today: '', upcoming: '', later: '' });
const quickAdd = (group) => {
    const title = quickTitle.value[group].trim();
    if (!title) return;
    tasks.value.push(t(title, group, 'medium', 'Alex Morgan', group === 'today' ? '2026-12-04' : group === 'upcoming' ? '2026-12-10' : '2027-01-15'));
    quickTitle.value[group] = '';
};

const remove = (task) => {
    tasks.value = tasks.value.filter((x) => x.id !== task.id);
    toast.add({ severity: 'info', summary: 'Task deleted', detail: task.title, life: 2000 });
};

// Create / edit dialog
const dialog = ref(false);
const editing = ref(null);
const form = ref({});
const submitted = ref(false);
const openNew = (group = 'today') => {
    editing.value = null;
    form.value = { title: '', note: '', group, priority: 'medium', assignee: 'Alex Morgan', due: new Date('2026-12-04') };
    submitted.value = false;
    dialog.value = true;
};
const openEdit = (task) => {
    editing.value = task;
    form.value = { ...task };
    submitted.value = false;
    dialog.value = true;
};
const save = () => {
    submitted.value = true;
    if (!form.value.title.trim()) return;
    if (editing.value) Object.assign(editing.value, form.value);
    else tasks.value.push({ ...form.value, id: nextId++, done: false });
    dialog.value = false;
    toast.add({ severity: 'success', summary: editing.value ? 'Task updated' : 'Task added', life: 2000 });
};

const dueLabel = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Tasks</h1>
                <p>Plan your week and keep the team moving.</p>
            </div>
            <div class="page-actions">
                <Button label="New task" icon="pi pi-plus" @click="openNew()" />
            </div>
        </div>

        <div class="grid">
            <div class="card summary xl-8">
                <div class="summary-main">
                    <div>
                        <div class="muted">Overall progress</div>
                        <div class="big mono">{{ progress }}%</div>
                    </div>
                    <div class="summary-bar">
                        <ProgressBar :value="progress" :show-value="false" class="bar" />
                        <div class="muted small">{{ doneCount }} of {{ tasks.length }} tasks complete</div>
                    </div>
                </div>
                <div class="summary-stats">
                    <div><span class="icon-chip tone-rose"><i class="pi pi-flag" /></span><div><strong class="mono">{{ highOpen }}</strong><span class="muted small">High priority</span></div></div>
                    <div><span class="icon-chip tone-amber"><i class="pi pi-exclamation-circle" /></span><div><strong class="mono">{{ overdue }}</strong><span class="muted small">Overdue</span></div></div>
                    <div><span class="icon-chip tone-green"><i class="pi pi-check-circle" /></span><div><strong class="mono">{{ doneCount }}</strong><span class="muted small">Done</span></div></div>
                </div>
            </div>
            <div class="card team xl-4">
                <div class="card-title">Team load</div>
                <ul>
                    <li v-for="p in team" :key="p">
                        <span class="initials" :style="avatarStyle(p)">{{ initials(p) }}</span>
                        <span class="team-name">{{ p }}</span>
                        <span class="mono muted small">{{ tasks.filter((x) => x.assignee === p && !x.done).length }} open</span>
                    </li>
                </ul>
            </div>
        </div>

        <div class="card filters">
            <SelectButton v-model="filter" :options="['All', 'Open', 'Done']" :allow-empty="false" />
            <label class="mine">
                <Checkbox v-model="mine" binary input-id="mine" />
                <span>Only my tasks</span>
            </label>
        </div>

        <div class="groups">
            <section v-for="g in groups" :key="g.key" class="card group">
                <header class="group-head">
                    <div class="group-title">
                        <i :class="g.icon" />
                        <h2>{{ g.label }}</h2>
                        <span class="count">{{ visibleIn(g.key).length }}</span>
                    </div>
                    <Button icon="pi pi-plus" text rounded severity="secondary" size="small" :aria-label="`Add task to ${g.label}`" @click="openNew(g.key)" />
                </header>

                <ul class="tasks">
                    <li v-for="task in visibleIn(g.key)" :key="task.id" class="task" :class="{ done: task.done }">
                        <Checkbox v-model="task.done" binary :input-id="`task-${task.id}`" />
                        <div class="task-main">
                            <label :for="`task-${task.id}`" class="task-title">{{ task.title }}</label>
                            <div class="task-meta">
                                <span class="prio" :class="priorityOf(task.priority).tone">{{ priorityOf(task.priority).label }}</span>
                                <span class="muted small"><i class="pi pi-calendar" /> {{ dueLabel(task.due) }}</span>
                                <span v-if="task.note" class="muted small note"><i class="pi pi-align-left" /> {{ task.note }}</span>
                            </div>
                        </div>
                        <span class="initials sm" :style="avatarStyle(task.assignee)" :title="task.assignee">{{ initials(task.assignee) }}</span>
                        <div class="task-actions">
                            <Button icon="pi pi-pencil" text rounded severity="secondary" size="small" :aria-label="`Edit ${task.title}`" @click="openEdit(task)" />
                            <Button icon="pi pi-trash" text rounded severity="danger" size="small" :aria-label="`Delete ${task.title}`" @click="remove(task)" />
                        </div>
                    </li>
                    <li v-if="!visibleIn(g.key).length" class="none muted small">Nothing here.</li>
                </ul>

                <form class="quick-add" @submit.prevent="quickAdd(g.key)">
                    <i class="pi pi-plus muted" />
                    <InputText v-model="quickTitle[g.key]" placeholder="Add a task and press Enter" :aria-label="`Quick add to ${g.label}`" class="quick-input" />
                </form>
            </section>
        </div>

        <Dialog v-model:visible="dialog" :header="editing ? 'Edit task' : 'New task'" modal :style="{ width: '30rem' }" :breakpoints="{ '575px': '92vw' }">
            <div class="form">
                <div class="field">
                    <label for="t-title">Title</label>
                    <InputText id="t-title" v-model="form.title" :invalid="submitted && !form.title.trim()" autofocus fluid />
                    <small v-if="submitted && !form.title.trim()" class="error">Give the task a title.</small>
                </div>
                <div class="field">
                    <label for="t-note">Notes</label>
                    <Textarea id="t-note" v-model="form.note" rows="2" auto-resize fluid />
                </div>
                <div class="field-row">
                    <div class="field">
                        <label for="t-group">List</label>
                        <Select input-id="t-group" v-model="form.group" :options="groups" option-label="label" option-value="key" fluid />
                    </div>
                    <div class="field">
                        <label for="t-due">Due</label>
                        <DatePicker v-model="form.due" input-id="t-due" show-icon fluid />
                    </div>
                </div>
                <div class="field-row">
                    <div class="field">
                        <label for="t-prio">Priority</label>
                        <Select input-id="t-prio" v-model="form.priority" :options="priorities" option-label="label" option-value="value" fluid />
                    </div>
                    <div class="field">
                        <label for="t-assignee">Assignee</label>
                        <Select input-id="t-assignee" v-model="form.assignee" :options="team" fluid />
                    </div>
                </div>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="dialog = false" />
                <Button :label="editing ? 'Save changes' : 'Add task'" icon="pi pi-check" @click="save" />
            </template>
        </Dialog>
    </div>
</template>

<style scoped>
.small {
    font-size: 0.8rem;
}

.summary {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.summary-main {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
}

.big {
    font-size: 2.25rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--app-primary-text);
}

.summary-bar {
    flex: 1;
    min-width: 12rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bar {
    height: 10px;
}

.summary-stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
}

.summary-stats > div {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.summary-stats > div > div {
    display: flex;
    flex-direction: column;
}

.summary-stats strong {
    font-size: 1.2rem;
}

.team ul {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
}

.team li {
    display: flex;
    align-items: center;
    gap: 0.65rem;
}

.team .initials {
    width: 2rem;
    height: 2rem;
    font-size: 0.7rem;
}

.team-name {
    flex: 1;
    font-weight: 500;
}

.filters {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 0.85rem;
    margin: 1.25rem 0;
}

.mine {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    font-weight: 500;
}

.groups {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
    gap: 1.25rem;
    align-items: start;
}

.group {
    padding: 1rem;
}

.group-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}

.group-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.group-title .pi {
    color: var(--app-primary-text);
}

.group-title h2 {
    font-size: 1rem;
}

.count {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.05rem 0.5rem;
    border-radius: 999px;
    background: var(--app-hover);
}

.tasks {
    list-style: none;
    padding: 0;
    margin: 0;
}

.task {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.75rem 0.5rem;
    border-radius: var(--radius-sm);
    transition: background 0.12s;
}

.task:hover {
    background: var(--app-hover);
}

.task + .task {
    border-top: 1px solid var(--app-border);
}

.task-main {
    flex: 1;
    min-width: 0;
}

.task-title {
    display: block;
    font-weight: 600;
    cursor: pointer;
    line-height: 1.35;
}

.task.done .task-title {
    text-decoration: line-through;
    color: var(--app-muted);
}

.task-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.35rem;
}

.prio {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.05rem 0.5rem;
    border-radius: 999px;
}

.note {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.initials.sm {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.65rem;
}

.task-actions {
    display: flex;
    opacity: 0;
    transition: opacity 0.12s;
}

.task:hover .task-actions,
.task:focus-within .task-actions {
    opacity: 1;
}

.none {
    padding: 1rem 0.5rem;
}

.quick-add {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
    padding: 0 0.5rem;
    border-top: 1px dashed var(--app-border);
}

.quick-input {
    flex: 1;
    border: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    flex: 1;
    min-width: 0;
}

.field label {
    font-weight: 600;
    font-size: 0.875rem;
}

.field-row {
    display: flex;
    gap: 1rem;
}

.error {
    color: var(--p-red-500);
}

@media (hover: none) {
    .task-actions {
        opacity: 1;
    }
}

@media (max-width: 640px) {
    .summary-stats {
        grid-template-columns: 1fr;
    }
    .field-row {
        flex-direction: column;
    }
    .groups {
        grid-template-columns: 1fr;
    }
}
</style>
