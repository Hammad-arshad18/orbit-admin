<script setup>
import { ref } from 'vue';
import Button from 'primevue/button';
import AuthShell from '@/components/AuthShell.vue';

const ref_ = 'ERR-7F3A-21C9';
const copied = ref(false);
const copy = async () => {
    try {
        await navigator.clipboard.writeText(ref_);
        copied.value = true;
        setTimeout(() => (copied.value = false), 1500);
    } catch {
        /* clipboard unavailable */
    }
};
const reload = () => window.location.reload();
</script>

<template>
    <AuthShell variant="center" icon="pi pi-exclamation-triangle" tone="tone-rose">
        <span class="code mono">500</span>
        <h1 class="auth-title">Something went wrong</h1>
        <p class="auth-subtitle">We hit an unexpected error while loading this page. Our team has been notified.</p>
        <button type="button" class="ref" @click="copy">
            <span class="muted">Reference</span>
            <span class="mono">{{ ref_ }}</span>
            <i :class="copied ? 'pi pi-check' : 'pi pi-copy'" />
        </button>
        <div class="auth-actions">
            <Button label="Try again" icon="pi pi-refresh" @click="reload" />
            <router-link to="/"><Button label="Go to dashboard" severity="secondary" outlined /></router-link>
        </div>
        <p class="muted auth-small">Still stuck? <router-link to="/pages/contact" class="auth-link">Contact support</router-link></p>
    </AuthShell>
</template>

<style scoped>
.code {
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    color: var(--p-red-500);
}

.ref {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.6rem 1rem;
    border: 1px dashed var(--app-border);
    border-radius: var(--radius-sm);
    background: var(--app-bg);
    color: var(--app-text);
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
}

.ref:hover {
    border-color: var(--p-primary-color);
}
</style>
