<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputText from 'primevue/inputtext';
import Paginator from 'primevue/paginator';
import { useToast } from 'primevue/usetoast';
import { folders, labels, mailsIn, moveMail, mailTime } from '@/data/mail';
import { initials, avatarStyle } from '@/utils/format';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const folder = computed(() => route.params.folder);
const folderInfo = computed(() => folders.find((f) => f.key === folder.value) || { label: 'Mail', icon: 'pi pi-inbox' });

const query = ref('');
const selected = ref([]);
const first = ref(0);
const rows = 8;

watch(folder, () => {
    selected.value = [];
    first.value = 0;
    query.value = '';
});
watch(query, () => (first.value = 0));

const all = computed(() => {
    const q = query.value.trim().toLowerCase();
    return mailsIn(folder.value)
        .filter((m) => !q || [m.name, m.subject, m.body].some((s) => s.toLowerCase().includes(q)))
        .sort((a, b) => b.date - a.date);
});
const page = computed(() => all.value.slice(first.value, first.value + rows));

const allChecked = computed({
    get: () => page.value.length > 0 && page.value.every((m) => selected.value.includes(m.id)),
    set: (v) => (selected.value = v ? page.value.map((m) => m.id) : [])
});

const labelOf = (key) => labels.find((l) => l.key === key);

const bulk = (target, verb) => {
    if (!selected.value.length) return;
    const n = selected.value.length;
    moveMail(selected.value, target);
    selected.value = [];
    toast.add({ severity: 'info', summary: `${n} conversation${n > 1 ? 's' : ''} ${verb}`, life: 2000 });
};
const markRead = () => {
    for (const m of all.value) if (selected.value.includes(m.id)) m.unread = false;
    selected.value = [];
};

const open = (m) => {
    m.unread = false;
    router.push(`/apps/mail/message/${m.id}`);
};
</script>

<template>
    <div class="card flush list-card">
        <div class="list-head">
            <div class="title">
                <i :class="folderInfo.icon" />
                <h2>{{ folderInfo.label }}</h2>
                <span class="muted small">{{ all.length }}</span>
            </div>
            <IconField class="search">
                <InputIcon class="pi pi-search" />
                <InputText v-model="query" placeholder="Search mail" aria-label="Search mail" fluid />
            </IconField>
        </div>

        <div class="toolbar">
            <Checkbox v-model="allChecked" binary aria-label="Select all on this page" />
            <template v-if="selected.length">
                <span class="small strong">{{ selected.length }} selected</span>
                <Button v-tooltip.bottom="'Archive'" icon="pi pi-box" text rounded severity="secondary" size="small" aria-label="Archive" @click="bulk('archive', 'archived')" />
                <Button v-tooltip.bottom="'Mark as read'" icon="pi pi-envelope" text rounded severity="secondary" size="small" aria-label="Mark as read" @click="markRead" />
                <Button v-tooltip.bottom="'Spam'" icon="pi pi-ban" text rounded severity="secondary" size="small" aria-label="Report spam" @click="bulk('spam', 'marked as spam')" />
                <Button v-tooltip.bottom="'Delete'" icon="pi pi-trash" text rounded severity="danger" size="small" aria-label="Delete" @click="bulk('trash', 'moved to trash')" />
            </template>
            <Button v-else icon="pi pi-refresh" text rounded severity="secondary" size="small" aria-label="Refresh" />
        </div>

        <ul v-if="page.length" class="rows">
            <li v-for="m in page" :key="m.id" class="row" :class="{ unread: m.unread, checked: selected.includes(m.id) }" @click="open(m)">
                <div class="row-controls" @click.stop>
                    <Checkbox v-model="selected" :value="m.id" :aria-label="`Select ${m.subject}`" />
                    <button type="button" class="star" :class="{ on: m.starred }" :aria-label="m.starred ? 'Unstar' : 'Star'" :aria-pressed="m.starred" @click="m.starred = !m.starred">
                        <i :class="m.starred ? 'pi pi-star-fill' : 'pi pi-star'" />
                    </button>
                </div>
                <span class="initials" :style="avatarStyle(m.name)">{{ initials(m.name) }}</span>
                <div class="row-main">
                    <div class="row-top">
                        <span class="sender">{{ folder === 'sent' || folder === 'drafts' ? 'To: ' + (m.to || 'Priya Mehta') : m.name }}</span>
                        <span class="time muted small">{{ mailTime(m.date) }}</span>
                    </div>
                    <div class="row-sub">
                        <span class="subject">{{ m.subject }}</span>
                        <span class="snippet muted"> — {{ m.body }}</span>
                    </div>
                    <div v-if="m.label || m.attachments.length" class="row-tags">
                        <span v-if="m.label" class="label" :style="{ '--c': labelOf(m.label).color }">{{ labelOf(m.label).label }}</span>
                        <span v-if="m.attachments.length" class="muted small"><i class="pi pi-paperclip" /> {{ m.attachments.length }}</span>
                    </div>
                </div>
            </li>
        </ul>
        <div v-else class="empty">
            <i :class="folderInfo.icon" />
            <p v-if="query">No mail matches “{{ query }}”.</p>
            <p v-else>{{ folderInfo.label }} is empty.</p>
        </div>

        <Paginator v-if="all.length > rows" v-model:first="first" :rows="rows" :total-records="all.length" template="PrevPageLink CurrentPageReport NextPageLink" current-page-report-template="{first}–{last} of {totalRecords}" />
    </div>
</template>

<style scoped>
.small {
    font-size: 0.8rem;
}

.strong {
    font-weight: 600;
}

.list-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 1.1rem 1.25rem 0.75rem;
}

.title {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.title .pi {
    color: var(--app-primary-text);
}

.title h2 {
    font-size: 1.2rem;
}

.search {
    width: min(20rem, 100%);
}

.toolbar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 3rem;
    padding: 0.25rem 1.25rem;
    border-top: 1px solid var(--app-border);
    border-bottom: 1px solid var(--app-border);
}

.rows {
    list-style: none;
    margin: 0;
    padding: 0;
}

.row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.85rem 1.25rem;
    border-bottom: 1px solid var(--app-border);
    cursor: pointer;
    transition: background 0.12s;
}

.row:hover {
    background: var(--app-hover);
}

.row.checked {
    background: var(--app-primary-soft);
}

.row-controls {
    display: flex;
    align-items: center;
    gap: 0.4rem;
}

.star {
    border: 0;
    background: transparent;
    color: var(--app-muted);
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 6px;
    font-size: 1rem;
}

.star.on {
    color: #f59e0b;
}

.star:focus-visible {
    outline: 2px solid var(--p-primary-color);
}

.row-main {
    flex: 1;
    min-width: 0;
}

.row-top {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
}

.sender {
    font-weight: 500;
}

.row.unread .sender,
.row.unread .subject {
    font-weight: 700;
}

.row.unread .initials {
    box-shadow: 0 0 0 2px var(--p-primary-color);
}

.time {
    flex-shrink: 0;
}

.row-sub {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 0.9rem;
}

.row-tags {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.3rem;
}

.label {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.05rem 0.5rem;
    border-radius: 999px;
    color: var(--c);
    background: color-mix(in srgb, var(--c) 14%, transparent);
}

.empty {
    padding: 4rem 1rem;
    text-align: center;
    color: var(--app-muted);
}

.empty .pi {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

@media (max-width: 640px) {
    .row {
        padding: 0.75rem;
        gap: 0.6rem;
    }
    .row > .initials {
        display: none;
    }
    .snippet {
        display: none;
    }
}
</style>
