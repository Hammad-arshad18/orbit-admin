<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import Textarea from 'primevue/textarea';
import Select from 'primevue/select';
import DatePicker from 'primevue/datepicker';
import ToggleSwitch from 'primevue/toggleswitch';
import SelectButton from 'primevue/selectbutton';
import AutoComplete from 'primevue/autocomplete';
import { useToast } from 'primevue/usetoast';
import { articles } from '@/data/apps';

const toast = useToast();
const base = articles[0];

const title = ref(base.title);
const slug = computed(() =>
    title.value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
);
const excerpt = ref(base.excerpt);
const body = ref(
    'Every dashboard starts lean. Then a stakeholder asks for one more chart…\n\n## Start with the decisions, not the data\n\nFor each team we asked a simple question: what do you decide on a typical Monday?\n\n> If a number doesn’t change what you do next, it belongs in a report.'
);
const category = ref(base.category);
const categories = ['Design', 'Engineering', 'Product', 'Growth', 'Culture'];
const tags = ref([...base.tags]);
const tagSuggestions = ref([]);
const allTags = ['dashboards', 'ux', 'data', 'design-systems', 'color', 'release', 'pricing', 'onboarding', 'remote', 'team', 'accessibility'];
const searchTags = (e) => (tagSuggestions.value = allTags.filter((t) => t.includes(e.query.toLowerCase()) && !tags.value.includes(t)));

const visibility = ref('Public');
const publishAt = ref(null);
const featured = ref(true);
const comments = ref(true);
const coverHue = ref(base.hue);
const hues = [262, 230, 190, 152, 28, 330];
const mode = ref('Write');

const words = computed(() => body.value.trim().split(/\s+/).filter(Boolean).length);

const editor = ref();
const wrap = (before, after = before) => {
    const el = editor.value?.$el;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = body.value.slice(s, e) || 'text';
    body.value = body.value.slice(0, s) + before + selected + after + body.value.slice(e);
    requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(s + before.length, s + before.length + selected.length);
    });
};
const prefixLine = (prefix) => {
    const el = editor.value?.$el;
    if (!el) return;
    const s = el.selectionStart;
    const lineStart = body.value.lastIndexOf('\n', s - 1) + 1;
    body.value = body.value.slice(0, lineStart) + prefix + body.value.slice(lineStart);
    requestAnimationFrame(() => el.focus());
};

const tools = [
    { label: 'B', title: 'Bold', run: () => wrap('**'), cls: 'bold' },
    { label: 'I', title: 'Italic', run: () => wrap('_'), cls: 'italic' },
    { label: 'U', title: 'Underline', run: () => wrap('<u>', '</u>'), cls: 'underline' },
    { icon: 'pi pi-code', title: 'Inline code', run: () => wrap('`') },
    { sep: true },
    { label: 'H2', title: 'Heading', run: () => prefixLine('## ') },
    { icon: 'pi pi-list', title: 'Bulleted list', run: () => prefixLine('- ') },
    { icon: 'pi pi-comment', title: 'Quote', run: () => prefixLine('> ') },
    { sep: true },
    { icon: 'pi pi-link', title: 'Link', run: () => wrap('[', '](https://)') },
    { icon: 'pi pi-image', title: 'Image', run: () => wrap('![', '](image.png)') }
];

// Tiny, safe preview: escape HTML first, then apply a handful of markdown rules.
const preview = computed(() => {
    const esc = body.value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc
        .split(/\n{2,}/)
        .map((block) => {
            if (block.startsWith('## ')) return `<h2>${block.slice(3)}</h2>`;
            if (block.startsWith('&gt; ')) return `<blockquote>${block.slice(5)}</blockquote>`;
            if (/^- /m.test(block)) return `<ul>${block.split('\n').map((l) => `<li>${l.replace(/^- /, '')}</li>`).join('')}</ul>`;
            return `<p>${block.replace(/\n/g, '<br>')}</p>`;
        })
        .join('')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/_(.+?)_/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code>$1</code>')
        .replace(/&lt;u&gt;(.+?)&lt;\/u&gt;/g, '<u>$1</u>');
});

const save = (what) => toast.add({ severity: 'success', summary: what, detail: 'Demo only — nothing was saved.', life: 2500 });
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Edit article</h1>
                <p><span class="status-dot" /> Draft · autosaved 2 min ago</p>
            </div>
            <div class="page-actions">
                <router-link to="/apps/cms/detail"><Button label="Preview" icon="pi pi-eye" severity="secondary" outlined /></router-link>
                <Button label="Save draft" severity="secondary" @click="save('Draft saved')" />
                <Button label="Publish" icon="pi pi-send" @click="save('Article published')" />
            </div>
        </div>

        <div class="edit-grid">
            <div class="card main">
                <button type="button" class="cover" :style="{ '--h': coverHue }" aria-label="Change cover">
                    <span class="cover-hint"><i class="pi pi-image" /> Change cover</span>
                </button>
                <div class="hue-row" role="radiogroup" aria-label="Cover color">
                    <button
                        v-for="h in hues"
                        :key="h"
                        type="button"
                        role="radio"
                        :aria-checked="coverHue === h"
                        class="hue"
                        :class="{ selected: coverHue === h }"
                        :style="{ background: `hsl(${h} 70% 55%)` }"
                        :aria-label="`Cover hue ${h}`"
                        @click="coverHue = h"
                    />
                </div>

                <input v-model="title" class="title-input" aria-label="Title" placeholder="Article title" />
                <div class="muted small slug">orbit.app/blog/<strong>{{ slug }}</strong></div>

                <div class="field">
                    <label for="excerpt">Excerpt</label>
                    <Textarea id="excerpt" v-model="excerpt" rows="2" auto-resize fluid />
                </div>

                <div class="editor">
                    <div class="editor-bar">
                        <div class="tools" role="toolbar" aria-label="Formatting">
                            <template v-for="(t, i) in tools" :key="i">
                                <span v-if="t.sep" class="sep" />
                                <button v-else type="button" class="tool" :class="t.cls" :title="t.title" :aria-label="t.title" :disabled="mode === 'Preview'" @click="t.run">
                                    <i v-if="t.icon" :class="t.icon" />
                                    <template v-else>{{ t.label }}</template>
                                </button>
                            </template>
                        </div>
                        <SelectButton v-model="mode" :options="['Write', 'Preview']" :allow-empty="false" size="small" />
                    </div>
                    <Textarea v-show="mode === 'Write'" ref="editor" v-model="body" rows="14" class="editor-area" aria-label="Article body" />
                    <!-- eslint-disable-next-line vue/no-v-html -- the preview escapes HTML before applying markdown -->
                    <div v-show="mode === 'Preview'" class="preview" v-html="preview" />
                    <div class="editor-foot muted small">
                        <span>Markdown supported</span>
                        <span class="mono">{{ words }} words · {{ Math.max(1, Math.round(words / 220)) }} min read</span>
                    </div>
                </div>
            </div>

            <aside class="side">
                <div class="card">
                    <div class="card-title side-title">Publishing</div>
                    <div class="field">
                        <label>Visibility</label>
                        <SelectButton v-model="visibility" :options="['Public', 'Members', 'Private']" :allow-empty="false" fluid />
                    </div>
                    <div class="field">
                        <label for="publish-at">Schedule</label>
                        <DatePicker v-model="publishAt" input-id="publish-at" show-time hour-format="12" placeholder="Publish immediately" show-icon fluid />
                    </div>
                    <div class="switch-row">
                        <label for="featured">Feature on homepage</label>
                        <ToggleSwitch v-model="featured" input-id="featured" />
                    </div>
                    <div class="switch-row">
                        <label for="comments">Allow comments</label>
                        <ToggleSwitch v-model="comments" input-id="comments" />
                    </div>
                </div>

                <div class="card">
                    <div class="card-title side-title">Organize</div>
                    <div class="field">
                        <label for="category">Category</label>
                        <Select v-model="category" input-id="category" :options="categories" fluid />
                    </div>
                    <div class="field">
                        <label for="tags">Tags</label>
                        <AutoComplete v-model="tags" input-id="tags" multiple :suggestions="tagSuggestions" placeholder="Add a tag" fluid @complete="searchTags" />
                    </div>
                </div>

                <div class="card danger">
                    <div class="card-title side-title">Danger zone</div>
                    <p class="muted small">Deleting an article removes it and its comments for everyone.</p>
                    <Button label="Delete article" icon="pi pi-trash" severity="danger" outlined size="small" />
                </div>
            </aside>
        </div>
    </div>
</template>

<style scoped>
.status-dot {
    display: inline-block;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #f59e0b;
    margin-right: 0.25rem;
}

.edit-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 21rem;
    gap: 1.25rem;
    align-items: start;
}

.cover {
    width: 100%;
    height: 11rem;
    border: 0;
    border-radius: var(--radius-sm);
    cursor: pointer;
    position: relative;
    background:
        radial-gradient(circle at 80% 20%, hsl(var(--h) 85% 70% / 0.6), transparent 50%),
        linear-gradient(135deg, hsl(var(--h) 70% 50%), hsl(calc(var(--h) + 30) 60% 30%));
}

.cover-hint {
    position: absolute;
    right: 0.85rem;
    bottom: 0.85rem;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.75rem;
    border-radius: 999px;
    background: rgb(0 0 0 / 0.35);
    color: #fff;
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    backdrop-filter: blur(6px);
}

.cover:focus-visible,
.hue:focus-visible,
.tool:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.hue-row {
    display: flex;
    gap: 0.5rem;
    margin: 0.75rem 0 1.25rem;
}

.hue {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 50%;
    border: 0;
    cursor: pointer;
    outline: 2px solid transparent;
    outline-offset: 2px;
}

.hue.selected {
    outline-color: var(--app-text);
}

.title-input {
    width: 100%;
    border: 0;
    background: transparent;
    color: var(--app-text);
    font: inherit;
    font-size: 1.85rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    padding: 0;
}

.title-input:focus {
    outline: none;
}

.slug {
    margin: 0.35rem 0 1.25rem;
    word-break: break-all;
}

.small {
    font-size: 0.82rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    margin-bottom: 1rem;
}

.field label,
.switch-row label {
    font-weight: 600;
    font-size: 0.875rem;
}

.editor {
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    overflow: hidden;
}

.editor-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    padding: 0.4rem 0.5rem;
    border-bottom: 1px solid var(--app-border);
    background: var(--app-bg);
}

.tools {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.1rem;
}

.tool {
    min-width: 2rem;
    height: 2rem;
    padding: 0 0.4rem;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--app-text);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
}

.tool:hover:not(:disabled) {
    background: var(--app-hover);
}

.tool:disabled {
    opacity: 0.4;
    cursor: default;
}

.tool.italic {
    font-style: italic;
    font-family: Georgia, serif;
}

.tool.underline {
    text-decoration: underline;
}

.sep {
    width: 1px;
    height: 1.25rem;
    background: var(--app-border);
    margin: 0 0.3rem;
}

.editor-area {
    width: 100%;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    resize: vertical;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.92rem;
    line-height: 1.7;
    padding: 1rem;
}

.preview {
    min-height: 20rem;
    padding: 1rem 1.25rem;
    line-height: 1.7;
}

.preview :deep(h2) {
    font-size: 1.25rem;
    margin: 1rem 0 0.5rem;
}

.preview :deep(p) {
    margin-bottom: 0.9rem;
}

.preview :deep(blockquote) {
    margin: 1rem 0;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--p-primary-color);
    background: var(--app-primary-soft);
}

.preview :deep(code) {
    padding: 0.1rem 0.35rem;
    border-radius: 5px;
    background: var(--app-hover);
}

.editor-foot {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.5rem 0.85rem;
    border-top: 1px solid var(--app-border);
    background: var(--app-bg);
}

.side {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.side-title {
    margin-bottom: 1rem;
}

.switch-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.6rem 0;
    border-top: 1px solid var(--app-border);
}

.danger p {
    margin-bottom: 0.85rem;
}

@media (max-width: 1100px) {
    .edit-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 640px) {
    .title-input {
        font-size: 1.4rem;
    }
}
</style>
