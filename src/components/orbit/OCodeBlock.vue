<script setup>
/**
 * Code sample with a copy button and an optional file name or language label.
 *
 *   <OCodeBlock :code="snippet" label="main.js" />
 */
import { ref } from 'vue';

const props = defineProps({
    code: { type: String, required: true },
    label: { type: String, default: '' },
    copyable: { type: Boolean, default: true }
});

const copied = ref(false);
let timer;
async function copy() {
    try {
        await navigator.clipboard.writeText(props.code.trim());
        copied.value = true;
        clearTimeout(timer);
        timer = setTimeout(() => (copied.value = false), 1600);
    } catch {
        /* clipboard unavailable (insecure context): the code stays selectable */
    }
}
</script>

<template>
    <div class="o-code">
        <div v-if="label || copyable" class="o-code-bar">
            <span class="o-code-label">{{ label }}</span>
            <button v-if="copyable" type="button" class="o-code-copy" :aria-label="copied ? 'Copied' : 'Copy code'" @click="copy">
                <i :class="copied ? 'pi pi-check' : 'pi pi-copy'" aria-hidden="true" />
                {{ copied ? 'Copied' : 'Copy' }}
            </button>
        </div>
        <pre><code>{{ code.trim() }}</code></pre>
    </div>
</template>

<style scoped>
.o-code {
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--p-surface-900);
    color: var(--p-surface-100);
}

.app-dark .o-code {
    background: var(--p-surface-950);
    border: 1px solid var(--app-border);
}

.o-code-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.4rem 0.5rem 0.4rem 1rem;
    border-bottom: 1px solid rgb(255 255 255 / 0.08);
    font-size: 0.78rem;
    color: var(--p-surface-400);
}

.o-code-copy {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.3rem 0.55rem;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--p-surface-300);
    font: inherit;
    cursor: pointer;
}

.o-code-copy:hover {
    background: rgb(255 255 255 / 0.08);
    color: var(--p-surface-0);
}

.o-code-copy:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 1px;
}

.o-code pre {
    margin: 0;
    padding: 1rem 1.1rem;
    overflow-x: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.82rem;
    line-height: 1.65;
}
</style>
