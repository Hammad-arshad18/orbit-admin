<script setup>
/**
 * Upload area: drop files or browse for them, then watch each upload's
 * progress. Files of the wrong type or over the size limit are listed with
 * the reason instead of uploading.
 *
 * Pass an `upload(file, onProgress)` function that returns a promise to send
 * files to your server; without one the progress is simulated, for demos.
 *
 *   <OFileDrop accept="image/*,.pdf" :max-size="10" :upload="sendToS3" @uploaded="refresh" />
 */
import { computed, onBeforeUnmount, ref } from 'vue';

const props = defineProps({
    accept: { type: String, default: '' },
    multiple: { type: Boolean, default: true },
    maxSize: { type: Number, default: 25 }, // MB
    upload: { type: Function, default: null },
    hint: { type: String, default: '' },
    compact: { type: Boolean, default: false }
});
const emit = defineEmits(['uploaded', 'remove']);

const input = ref();
const over = ref(false);
const entries = ref([]);
let depth = 0;
let uid = 0;
const timers = new Set();

const acceptList = computed(() => props.accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean));
const accepts = (file) =>
    !acceptList.value.length ||
    acceptList.value.some((rule) => {
        if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
        if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
        return file.type === rule;
    });

const sizeLabel = (b) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1048576).toFixed(1)} MB`);
const kind = (name) => {
    const ext = name.split('.').pop().toLowerCase();
    if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'avif'].includes(ext)) return { icon: 'pi pi-image', tone: 'tone-sky' };
    if (['pdf'].includes(ext)) return { icon: 'pi pi-file-pdf', tone: 'tone-rose' };
    if (['xls', 'xlsx', 'csv', 'numbers'].includes(ext)) return { icon: 'pi pi-file-excel', tone: 'tone-green' };
    if (['doc', 'docx', 'txt', 'md', 'pages'].includes(ext)) return { icon: 'pi pi-file-word', tone: 'tone-primary' };
    if (['mp4', 'mov', 'webm'].includes(ext)) return { icon: 'pi pi-video', tone: 'tone-amber' };
    if (['zip', 'rar', 'gz', '7z'].includes(ext)) return { icon: 'pi pi-box', tone: 'tone-amber' };
    return { icon: 'pi pi-file', tone: 'tone-primary' };
};

function simulate(entry) {
    // Bigger files take longer; progress eases in like a real upload
    const step = Math.max(2, 14 - entry.file.size / 1048576);
    const id = setInterval(() => {
        entry.progress = Math.min(100, entry.progress + Math.random() * step + 1);
        if (entry.progress >= 100) {
            clearInterval(id);
            timers.delete(id);
            entry.state = 'done';
            emit('uploaded', entry.file);
        }
    }, 120);
    timers.add(id);
}

function add(list) {
    const files = props.multiple ? [...list] : [...list].slice(0, 1);
    for (const file of files) {
        const entry = { id: ++uid, file, progress: 0, state: 'uploading', error: '' };
        if (!accepts(file)) Object.assign(entry, { state: 'error', error: 'This file type isn’t accepted' });
        else if (file.size > props.maxSize * 1048576) Object.assign(entry, { state: 'error', error: `Larger than ${props.maxSize} MB` });
        entries.value.unshift(entry);
        const live = entries.value[0];
        if (live.state !== 'uploading') continue;
        if (props.upload) {
            props
                .upload(file, (p) => (live.progress = p))
                .then(() => {
                    live.progress = 100;
                    live.state = 'done';
                    emit('uploaded', file);
                })
                .catch((e) => Object.assign(live, { state: 'error', error: e?.message || 'Upload failed' }));
        } else simulate(live);
    }
}

const onDrop = (e) => {
    depth = 0;
    over.value = false;
    if (e.dataTransfer?.files?.length) add(e.dataTransfer.files);
};
const onEnter = () => {
    depth++;
    over.value = true;
};
const onLeave = () => {
    depth = Math.max(0, depth - 1);
    if (!depth) over.value = false;
};
const onPick = (e) => {
    add(e.target.files);
    e.target.value = '';
};
const remove = (entry) => {
    entries.value = entries.value.filter((x) => x !== entry);
    emit('remove', entry.file);
};
const clearDone = () => (entries.value = entries.value.filter((x) => x.state !== 'done'));

const doneCount = computed(() => entries.value.filter((x) => x.state === 'done').length);
const typesLabel = computed(() => props.hint || (acceptList.value.length ? acceptList.value.map((a) => a.replace('/*', ' files').replace(/^\./, '').toUpperCase()).join(', ') : 'Any file type'));

onBeforeUnmount(() => timers.forEach(clearInterval));
defineExpose({ browse: () => input.value?.click(), clearDone });
</script>

<template>
    <div class="o-drop" :class="{ compact }">
        <label class="o-drop-zone" :class="{ over }" @dragenter.prevent="onEnter" @dragover.prevent @dragleave.prevent="onLeave" @drop.prevent="onDrop">
            <input ref="input" type="file" class="o-drop-input" :accept="accept" :multiple="multiple" @change="onPick" />
            <span class="o-drop-art" aria-hidden="true">
                <span class="o-drop-sheet back" />
                <span class="o-drop-sheet mid" />
                <span class="o-drop-sheet front"><i class="pi pi-cloud-upload" /></span>
            </span>
            <span class="o-drop-text">
                <strong>{{ over ? 'Drop to upload' : 'Drop files here or browse' }}</strong>
                <span class="muted">{{ typesLabel }}, up to {{ maxSize }} MB each</span>
            </span>
        </label>

        <TransitionGroup v-if="entries.length" tag="ul" name="o-drop-item" class="o-drop-list" aria-live="polite">
            <li v-for="e in entries" :key="e.id" class="o-drop-item" :class="`is-${e.state}`">
                <span class="icon-chip o-drop-kind" :class="kind(e.file.name).tone"><i :class="kind(e.file.name).icon" aria-hidden="true" /></span>
                <div class="o-drop-meta">
                    <div class="o-drop-row">
                        <span class="o-drop-name">{{ e.file.name }}</span>
                        <span class="o-drop-status mono">
                            <template v-if="e.state === 'uploading'">{{ Math.floor(e.progress) }}%</template>
                            <template v-else-if="e.state === 'done'"><i class="pi pi-check-circle" aria-hidden="true" /> Uploaded</template>
                            <template v-else><i class="pi pi-exclamation-circle" aria-hidden="true" /> {{ e.error }}</template>
                        </span>
                    </div>
                    <div class="o-drop-sub muted mono">{{ sizeLabel(e.file.size) }}</div>
                    <div v-if="e.state !== 'error'" class="o-drop-track" role="progressbar" :aria-valuenow="Math.floor(e.progress)" aria-valuemin="0" aria-valuemax="100" :aria-label="`Uploading ${e.file.name}`">
                        <span :style="{ width: `${e.progress}%` }" />
                    </div>
                </div>
                <button type="button" class="o-drop-remove" :aria-label="`Remove ${e.file.name}`" @click="remove(e)"><i class="pi pi-times" aria-hidden="true" /></button>
            </li>
        </TransitionGroup>
        <div v-if="doneCount > 1" class="o-drop-foot">
            <span class="muted">{{ doneCount }} of {{ entries.length }} uploaded</span>
            <button type="button" class="o-drop-clear" @click="clearDone">Clear finished</button>
        </div>
    </div>
</template>

<style scoped>
.o-drop-zone {
    --edge: var(--app-border);
    --edge-w: 1.5px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 2rem 1.5rem;
    border-radius: var(--radius);
    text-align: center;
    cursor: pointer;
    background-color: var(--well);
    /* Dashed edge drawn with gradients, so it can run around the box while dragging */
    background-image:
        linear-gradient(90deg, var(--edge) 50%, transparent 50%),
        linear-gradient(90deg, var(--edge) 50%, transparent 50%),
        linear-gradient(0deg, var(--edge) 50%, transparent 50%),
        linear-gradient(0deg, var(--edge) 50%, transparent 50%);
    background-size: 14px var(--edge-w), 14px var(--edge-w), var(--edge-w) 14px, var(--edge-w) 14px;
    background-position: 0 0, 0 100%, 0 0, 100% 0;
    background-repeat: repeat-x, repeat-x, repeat-y, repeat-y;
    transition: background-color var(--dur-state) ease, box-shadow var(--dur-move) var(--ease-out);
}

.o-drop-zone:hover .o-drop-art,
.o-drop-zone.over .o-drop-art {
    transform: translateY(-3px);
}

.o-drop-zone:focus-within {
    box-shadow: 0 0 0 2px var(--app-card), 0 0 0 4px var(--p-primary-color);
}

/* Dragging over: the dashed edge turns primary and runs around the box */
.o-drop-zone.over {
    --edge: var(--p-primary-color);
    --edge-w: 2px;
    background-color: var(--app-primary-soft);
    animation: o-drop-march 0.5s linear infinite;
}

.o-drop-input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
}

.o-drop-art {
    position: relative;
    width: 4.25rem;
    height: 3.6rem;
    transition: transform var(--dur-move) var(--ease-spring);
}

.o-drop-sheet {
    position: absolute;
    inset: 0;
    margin: auto;
    width: 2.9rem;
    height: 3.5rem;
    border-radius: 8px;
    border: 1px solid var(--app-border);
    background: var(--app-card);
    transition: transform var(--dur-move) var(--ease-spring);
}

.o-drop-sheet.back {
    transform: rotate(-12deg) translateX(-0.9rem);
    opacity: 0.6;
}

.o-drop-sheet.mid {
    transform: rotate(10deg) translateX(0.9rem);
    opacity: 0.8;
}

.o-drop-sheet.front {
    display: grid;
    place-items: center;
    color: var(--p-primary-color);
    font-size: 1.25rem;
    box-shadow: 0 10px 22px -12px rgb(15 23 42 / 0.35);
}

.o-drop-zone.over .o-drop-sheet.back {
    transform: rotate(-20deg) translateX(-1.4rem);
}

.o-drop-zone.over .o-drop-sheet.mid {
    transform: rotate(18deg) translateX(1.4rem);
}

.o-drop-zone.over .o-drop-sheet.front {
    transform: translateY(-4px) scale(1.06);
}

.o-drop-text {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    font-size: 0.875rem;
}

.o-drop-text strong {
    font-size: 0.95rem;
}

.compact .o-drop-zone {
    flex-direction: row;
    text-align: left;
    padding: 1rem 1.25rem;
}

.compact .o-drop-art {
    width: 3.4rem;
    height: 2.9rem;
    flex-shrink: 0;
}

.compact .o-drop-sheet {
    width: 2.3rem;
    height: 2.8rem;
    font-size: 1.05rem;
}

.o-drop-list {
    position: relative;
    list-style: none;
    margin: 1rem 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.o-drop-item {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.7rem 0.8rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--app-border);
    background: var(--glass-strong);
}

.o-drop-item.is-error {
    border-color: color-mix(in srgb, #f43f5e 40%, var(--app-border));
}

.o-drop-kind {
    width: 2.25rem;
    height: 2.25rem;
    font-size: 0.95rem;
    border-radius: var(--radius-sm);
}

.o-drop-meta {
    flex: 1;
    min-width: 0;
}

.o-drop-row {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.875rem;
}

.o-drop-name {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.o-drop-status {
    flex-shrink: 0;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--app-muted);
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
}

.is-done .o-drop-status {
    color: #059669;
}

.is-error .o-drop-status {
    color: #e11d48;
}

.app-dark .is-done .o-drop-status {
    color: #34d399;
}

.app-dark .is-error .o-drop-status {
    color: #fb7185;
}

.o-drop-sub {
    font-size: 0.75rem;
    margin-top: 0.1rem;
}

.o-drop-track {
    height: 4px;
    margin-top: 0.45rem;
    border-radius: 999px;
    background: var(--app-border);
    overflow: hidden;
}

.o-drop-track span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--p-primary-color);
    transition: width 0.15s linear, background-color var(--dur-move) ease;
}

.is-done .o-drop-track span {
    background: #10b981;
}

.o-drop-remove,
.o-drop-clear {
    all: unset;
    cursor: pointer;
    border-radius: 999px;
    color: var(--app-muted);
}

.o-drop-remove {
    width: 1.9rem;
    height: 1.9rem;
    display: grid;
    place-items: center;
    font-size: 0.75rem;
    flex-shrink: 0;
}

.o-drop-remove:hover {
    background: var(--app-hover);
    color: var(--app-text);
}

.o-drop-remove:focus-visible,
.o-drop-clear:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.o-drop-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.75rem;
    font-size: 0.82rem;
}

.o-drop-clear {
    font-weight: 600;
    color: var(--app-primary-text);
    padding: 0.2rem 0.4rem;
}

.o-drop-item-enter-active,
.o-drop-item-leave-active {
    transition: opacity var(--dur-move) ease, transform var(--dur-move) var(--ease-out);
}

.o-drop-item-move {
    transition: transform var(--dur-move) var(--ease-out);
}

.o-drop-item-enter-from {
    opacity: 0;
    transform: translateY(-8px);
}

.o-drop-item-leave-to {
    opacity: 0;
    transform: translateX(12px);
}

.o-drop-item-leave-active {
    position: absolute;
    width: 100%;
}

@keyframes o-drop-march {
    to {
        background-position: 14px 0, -14px 100%, 0 -14px, 100% 14px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-drop-zone.over {
        animation: none;
    }
}
</style>
