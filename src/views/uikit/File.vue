<script setup>
import { ref } from 'vue';
import FileUpload from 'primevue/fileupload';
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import Badge from 'primevue/badge';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const maxSize = 2_000_000;

const formatSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / 1024 ** i).toFixed(i ? 1 : 0)} ${units[i]}`;
};

// Demo only: files are "uploaded" in the browser with a fake progress bar.
const fakeUpload = (files, onProgress) =>
    new Promise((resolve) => {
        let p = 0;
        const timer = setInterval(() => {
            p = Math.min(100, p + 8 + Math.random() * 14);
            onProgress(Math.round(p));
            if (p >= 100) {
                clearInterval(timer);
                resolve();
            }
        }, 120);
    });

// Advanced
const advancedProgress = ref(0);
const uploaded = ref([]);
const onAdvancedUpload = async (event) => {
    const files = event.files;
    advancedProgress.value = 0;
    await fakeUpload(files, (p) => (advancedProgress.value = p));
    uploaded.value.unshift(...files.map((f) => ({ name: f.name, size: f.size, type: f.type })));
    toast.add({ severity: 'success', summary: 'Upload complete', detail: `${files.length} file(s) uploaded (demo)`, life: 2500 });
    advancedProgress.value = 0;
};

// Custom template
const templateUpload = ref();
const totalSize = ref(0);
const templateProgress = ref(0);
const onTemplateSelect = (event) => {
    totalSize.value = event.files.reduce((a, f) => a + f.size, 0);
};
const onTemplateRemove = (file, removeFileCallback, index) => {
    removeFileCallback(index);
    totalSize.value -= file.size;
};
const uploadTemplate = async (files, clearCallback) => {
    if (!files.length) return;
    templateProgress.value = 0;
    await fakeUpload(files, (p) => (templateProgress.value = p));
    toast.add({ severity: 'success', summary: 'Files uploaded', detail: `${files.length} file(s), ${formatSize(totalSize.value)} (demo)`, life: 2500 });
    clearCallback();
    totalSize.value = 0;
    templateProgress.value = 0;
};

// Basic
const basicFile = ref(null);
const onBasicSelect = (event) => (basicFile.value = event.files[0]);
const onBasicUpload = () => {
    toast.add({ severity: 'info', summary: 'Uploaded', detail: basicFile.value?.name || 'File', life: 2000 });
    basicFile.value = null;
};
const onAutoUpload = (event) => toast.add({ severity: 'success', summary: 'Auto upload', detail: `${event.files.length} file(s) (demo)`, life: 2000 });
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>File</h1>
                <p>Upload with drag and drop, previews, limits and progress. Uploads here are simulated — nothing leaves your browser.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card xl-7">
                <div class="card-title">Advanced</div>
                <FileUpload name="files[]" multiple accept="image/*,application/pdf" :max-file-size="maxSize" custom-upload @uploader="onAdvancedUpload">
                    <template #empty>
                        <div class="drop">
                            <i class="pi pi-cloud-upload" />
                            <strong>Drag and drop files here</strong>
                            <span class="muted">Images or PDF, up to 2 MB each</span>
                        </div>
                    </template>
                </FileUpload>
                <ProgressBar v-if="advancedProgress" :value="advancedProgress" class="progress" />
                <ul v-if="uploaded.length" class="done-list">
                    <li v-for="(f, i) in uploaded" :key="f.name + i">
                        <i class="pi pi-check-circle" />
                        <span class="grow">{{ f.name }}</span>
                        <span class="muted mono">{{ formatSize(f.size) }}</span>
                    </li>
                </ul>
            </section>

            <section class="card xl-5">
                <div class="card-title">Basic</div>
                <div class="stack">
                    <div class="row">
                        <FileUpload mode="basic" name="avatar" accept="image/*" :max-file-size="maxSize" choose-label="Choose image" custom-upload @select="onBasicSelect" />
                        <Button label="Upload" icon="pi pi-upload" :disabled="!basicFile" severity="secondary" @click="onBasicUpload" />
                    </div>
                    <span class="muted small">{{ basicFile ? `${basicFile.name} · ${formatSize(basicFile.size)}` : 'No file chosen' }}</span>

                    <div class="card-title second">Auto upload</div>
                    <FileUpload mode="basic" name="auto" auto custom-upload choose-label="Browse & upload" choose-icon="pi pi-upload" @uploader="onAutoUpload" />
                    <span class="muted small">Uploads as soon as a file is picked.</span>
                </div>
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Custom template</div>
                        <div class="card-subtitle">Your own header, file cards and storage meter.</div>
                    </div>
                </div>
                <FileUpload ref="templateUpload" name="docs[]" multiple accept="image/*" :max-file-size="maxSize * 2" custom-upload @select="onTemplateSelect">
                    <template #header="{ chooseCallback, clearCallback, files }">
                        <div class="tpl-head">
                            <div class="row">
                                <Button icon="pi pi-images" rounded outlined aria-label="Choose" @click="chooseCallback()" />
                                <Button icon="pi pi-cloud-upload" rounded outlined severity="success" aria-label="Upload" :disabled="!files || !files.length" @click="uploadTemplate(files, clearCallback)" />
                                <Button icon="pi pi-times" rounded outlined severity="danger" aria-label="Clear" :disabled="!files || !files.length" @click="clearCallback(), (totalSize = 0)" />
                            </div>
                            <div class="meter">
                                <ProgressBar :value="Math.min(100, Math.round((totalSize / (maxSize * 2)) * 100))" :show-value="false" class="meter-bar" />
                                <span class="muted small mono">{{ formatSize(totalSize) }} / 4 MB</span>
                            </div>
                        </div>
                        <ProgressBar v-if="templateProgress" :value="templateProgress" class="progress" />
                    </template>
                    <template #content="{ files, removeFileCallback }">
                        <div v-if="files.length" class="file-cards">
                            <div v-for="(file, index) in files" :key="file.name + file.size" class="file-card">
                                <img v-if="file.objectURL" :src="file.objectURL" :alt="file.name" />
                                <span v-else class="file-icon"><i class="pi pi-file" /></span>
                                <span class="file-name" :title="file.name">{{ file.name }}</span>
                                <span class="muted small mono">{{ formatSize(file.size) }}</span>
                                <Badge value="Pending" severity="warn" />
                                <Button icon="pi pi-times" outlined rounded severity="danger" size="small" aria-label="Remove" @click="onTemplateRemove(file, removeFileCallback, index)" />
                            </div>
                        </div>
                    </template>
                    <template #empty>
                        <div class="drop">
                            <i class="pi pi-images" />
                            <strong>Drop images here</strong>
                            <span class="muted">or use the picture button above</span>
                        </div>
                    </template>
                </FileUpload>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.card-title.second {
    margin: 1.25rem 0 0;
}

.drop {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    padding: 2rem 1rem;
    text-align: center;
}

.drop .pi {
    font-size: 2.5rem;
    padding: 1rem;
    border-radius: 50%;
    border: 2px dashed var(--app-border);
    color: var(--p-primary-color);
    margin-bottom: 0.5rem;
}

.progress {
    height: 6px;
    margin-top: 0.75rem;
}

.done-list {
    list-style: none;
    margin: 1rem 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.done-list li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
}

.done-list .pi {
    color: var(--p-green-500);
}

.grow {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.stack {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
}

.row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    flex-wrap: wrap;
}

.small {
    font-size: 0.85rem;
}

.tpl-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    width: 100%;
}

.meter {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1 1 14rem;
    max-width: 22rem;
}

.meter-bar {
    flex: 1;
    height: 6px;
}

.file-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
    gap: 1rem;
}

.file-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    padding: 1rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    min-width: 0;
}

.file-card img {
    width: 100%;
    height: 6rem;
    object-fit: cover;
    border-radius: 8px;
}

.file-icon {
    width: 100%;
    height: 6rem;
    display: grid;
    place-items: center;
    font-size: 2rem;
    color: var(--app-muted);
}

.file-name {
    font-weight: 600;
    font-size: 0.85rem;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
