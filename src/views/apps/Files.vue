<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Menu from 'primevue/menu';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputText from 'primevue/inputtext';
import { useToast } from 'primevue/usetoast';
import { storage, storageByType, folders, files as seedFiles, fileIcon } from '@/data/apps';
import { initials, avatarStyle } from '@/utils/format';
import { OCard, OFileDrop, OTreemap } from '@/components/orbit';

const toast = useToast();
const files = ref(seedFiles.map((f) => ({ ...f, starred: false })));
const query = ref('');
const rowMenu = ref();
const selectedRow = ref(null);

const visible = computed(() => {
    const q = query.value.trim().toLowerCase();
    return files.value.filter((f) => !q || f.name.toLowerCase().includes(q));
});
const usedPct = Math.round((storage.used / storage.total) * 100);

const drop = ref();
const addFile = (f) => {
    const ext = f.name.split('.').pop().toLowerCase();
    const type = ext === 'pdf' ? 'pdf' : ['xls', 'xlsx', 'csv'].includes(ext) ? 'sheet' : ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(ext) ? 'image' : ['mp4', 'mov'].includes(ext) ? 'video' : ['doc', 'docx'].includes(ext) ? 'doc' : 'other';
    files.value.unshift({ name: f.name, type, size: f.size > 1e6 ? (f.size / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1e3)) + ' KB', owner: 'Alex Morgan', modified: 'Just now', starred: false });
};

// Space by folder, in GB, for the treemap
const toGB = (s) => parseFloat(s) / (s.endsWith('MB') ? 1024 : 1);
const folderSpace = folders.map((f) => ({ label: f.name, value: +toGB(f.size).toFixed(2), hint: `${f.files} files` }));
const gb = (v) => (v < 1 ? `${Math.round(v * 1024)} MB` : `${v.toFixed(1)} GB`);
const openFolder = (f) => toast.add({ severity: 'info', summary: f.label, detail: `${gb(f.value)} in ${f.hint}`, life: 2000 });

const rowItems = [
    { label: 'Download', icon: 'pi pi-download', command: () => toast.add({ severity: 'info', summary: 'Download started (demo)', life: 2000 }) },
    { label: 'Share', icon: 'pi pi-share-alt' },
    { label: 'Rename', icon: 'pi pi-pencil' },
    { separator: true },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            files.value = files.value.filter((f) => f !== selectedRow.value);
            toast.add({ severity: 'info', summary: 'File deleted', life: 2000 });
        }
    }
];
const openRowMenu = (e, row) => {
    selectedRow.value = row;
    rowMenu.value.toggle(e);
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Files</h1>
                <p>Everything your team has uploaded, in one place.</p>
            </div>
            <div class="page-actions">
                <Button label="New folder" icon="pi pi-folder" severity="secondary" outlined />
                <Button label="Upload" icon="pi pi-cloud-upload" @click="drop.browse()" />
            </div>
        </div>

        <div class="grid">
            <!-- Storage -->
            <div class="card storage xl-4">
                <div class="card-header">
                    <div>
                        <div class="card-title">Storage</div>
                        <div class="card-subtitle">{{ storage.used }} GB of {{ storage.total }} GB used</div>
                    </div>
                    <span class="pct mono">{{ usedPct }}%</span>
                </div>
                <div class="stacked" role="img" :aria-label="`${usedPct}% of storage used`">
                    <span v-for="(t, i) in storageByType" :key="t.label" :style="{ width: (t.size / storage.total) * 100 + '%', opacity: 1 - i * 0.2 }" />
                </div>
                <ul class="types">
                    <li v-for="t in storageByType" :key="t.label">
                        <span class="icon-chip" :class="t.tone"><i :class="t.icon" /></span>
                        <div class="type-main">
                            <strong>{{ t.label }}</strong>
                            <span class="muted small">{{ t.size }} GB</span>
                        </div>
                        <ProgressBar :value="Math.round((t.size / storage.used) * 100)" :show-value="false" class="type-bar" />
                    </li>
                </ul>
                <div class="upgrade">
                    <i class="pi pi-bolt" />
                    <div>
                        <strong>Need more space?</strong>
                        <span class="small">Upgrade to 1 TB for your team.</span>
                    </div>
                    <Button label="Upgrade" size="small" />
                </div>
            </div>

            <!-- Folders + drop zone -->
            <div class="xl-8 right">
                <div class="card">
                    <div class="card-header">
                        <div class="card-title">Folders</div>
                        <Button label="View all" text size="small" />
                    </div>
                    <div class="folder-grid">
                        <button v-for="(f, i) in folders" :key="f.name" type="button" class="folder" :style="{ '--o': 1 - (i % 3) * 0.25 }">
                            <svg viewBox="0 0 48 38" class="folder-icon" aria-hidden="true">
                                <path d="M4 4h14l5 5h21a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="var(--p-primary-color)" :opacity="0.35 * (1 - (i % 3) * 0.25) + 0.2" />
                                <path d="M1 14a3 3 0 0 1 3-3h40a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="var(--p-primary-color)" :opacity="0.9 - (i % 3) * 0.2" />
                            </svg>
                            <strong>{{ f.name }}</strong>
                            <span class="muted small">{{ f.files }} files · {{ f.size }}</span>
                        </button>
                    </div>
                </div>

                <OCard title="Upload" subtitle="Files stay in your browser in this demo">
                    <OFileDrop ref="drop" compact :max-size="50" hint="PDF, images, video or documents" @uploaded="addFile" />
                </OCard>
            </div>

            <!-- Where the space goes -->
            <OCard class="span-all" title="Where the space goes" subtitle="Each folder sized by what it takes up. Archive alone is more than half.">
                <template #actions><Button label="Clean up" icon="pi pi-sparkles" text size="small" /></template>
                <OTreemap :items="folderSpace" :format="gb" :height="200" @select="openFolder" />
            </OCard>

            <!-- Recent files -->
            <div class="card flush span-all">
                <div class="card-header">
                    <div class="card-title">Recent files</div>
                    <IconField>
                        <InputIcon class="pi pi-search" />
                        <InputText v-model="query" placeholder="Search files" aria-label="Search files" />
                    </IconField>
                </div>
                <DataTable :value="visible" size="small" scrollable class="files-table">
                    <template #empty><div class="muted empty">No files match “{{ query }}”.</div></template>
                    <Column header="Name" style="min-width: 16rem">
                        <template #body="{ data }">
                            <div class="avatar-cell">
                                <span class="icon-chip file-chip" :class="fileIcon(data.type).tone"><i :class="fileIcon(data.type).icon" /></span>
                                <span class="name">{{ data.name }}</span>
                            </div>
                        </template>
                    </Column>
                    <Column header="Owner" style="min-width: 11rem">
                        <template #body="{ data }">
                            <div class="avatar-cell">
                                <span class="initials owner" :style="avatarStyle(data.owner)">{{ initials(data.owner) }}</span>
                                <span>{{ data.owner }}</span>
                            </div>
                        </template>
                    </Column>
                    <Column field="size" header="Size" style="min-width: 6rem">
                        <template #body="{ data }"><span class="mono">{{ data.size }}</span></template>
                    </Column>
                    <Column field="modified" header="Modified" style="min-width: 8rem">
                        <template #body="{ data }"><span class="muted">{{ data.modified }}</span></template>
                    </Column>
                    <Column style="width: 6rem">
                        <template #body="{ data }">
                            <div class="row-actions">
                                <Button
                                    :icon="data.starred ? 'pi pi-star-fill' : 'pi pi-star'"
                                    text
                                    rounded
                                    size="small"
                                    :severity="data.starred ? 'warn' : 'secondary'"
                                    :aria-label="data.starred ? 'Unstar' : 'Star'"
                                    @click="data.starred = !data.starred"
                                />
                                <Button icon="pi pi-ellipsis-v" text rounded size="small" severity="secondary" aria-label="File actions" @click="openRowMenu($event, data)" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
                <Menu ref="rowMenu" :model="rowItems" popup />
            </div>
        </div>
    </div>
</template>

<style scoped>
.small {
    font-size: 0.8rem;
}

.block {
    display: block;
}

.span-all {
    grid-column: 1 / -1 !important;
}

.pct {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--app-primary-text);
}

.stacked {
    display: flex;
    gap: 3px;
    height: 0.65rem;
    border-radius: 999px;
    overflow: hidden;
    background: var(--app-hover);
    margin-bottom: 1.5rem;
}

.stacked span {
    background: var(--p-primary-color);
}

.types {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.types li {
    display: flex;
    align-items: center;
    gap: 0.85rem;
}

.type-main {
    display: flex;
    flex-direction: column;
    min-width: 6rem;
}

.type-bar {
    flex: 1;
    height: 6px;
}

.upgrade {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.upgrade div {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.right {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.folder-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
    gap: 0.85rem;
}

.folder {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
    padding: 1rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--app-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s, transform 0.15s;
}

.folder:hover {
    border-color: var(--p-primary-color);
    transform: translateY(-2px);
}

.folder:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.folder-icon {
    width: 2.75rem;
    margin-bottom: 0.6rem;
}

.files-table :deep(td),
.files-table :deep(th) {
    padding-left: 1.35rem;
}

.file-chip {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 10px;
    font-size: 1rem;
}

.initials.owner {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.65rem;
}

.row-actions {
    display: flex;
    gap: 0.1rem;
}

.empty {
    padding: 2rem;
    text-align: center;
}
</style>
