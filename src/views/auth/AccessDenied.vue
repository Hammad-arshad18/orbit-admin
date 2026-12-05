<script setup>
import { ref } from 'vue';
import Button from 'primevue/button';
import Textarea from 'primevue/textarea';
import AuthShell from '@/components/AuthShell.vue';

const requesting = ref(false);
const reason = ref('');
const sent = ref(false);
// Demo only: the request isn't sent anywhere.
const send = () => (sent.value = true);
</script>

<template>
    <AuthShell variant="center" icon="pi pi-ban" tone="tone-amber">
        <span class="code mono">403</span>
        <h1 class="auth-title">Access denied</h1>
        <p class="auth-subtitle">You don’t have permission to view this page. Ask a workspace admin to grant you access.</p>

        <template v-if="!sent">
            <div v-if="requesting" class="auth-form">
                <div class="auth-field">
                    <label for="ad-reason">Why do you need access?</label>
                    <Textarea id="ad-reason" v-model="reason" rows="3" auto-resize placeholder="e.g. I’m preparing the monthly finance report" fluid />
                </div>
                <div class="auth-actions">
                    <Button label="Send request" icon="pi pi-send" @click="send" />
                    <Button label="Cancel" text severity="secondary" @click="requesting = false" />
                </div>
            </div>
            <div v-else class="auth-actions">
                <Button label="Request access" icon="pi pi-key" @click="requesting = true" />
                <router-link to="/"><Button label="Go to dashboard" severity="secondary" outlined /></router-link>
            </div>
        </template>
        <div v-else class="sent">
            <i class="pi pi-check-circle" />
            Request sent. You’ll get an email when an admin responds.
        </div>

        <router-link to="/auth/login" class="auth-link auth-small">Sign in with a different account</router-link>
    </AuthShell>
</template>

<style scoped>
.code {
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    color: var(--p-amber-500);
}

.sent {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.85rem;
    border-radius: var(--radius-sm);
    background: color-mix(in srgb, var(--p-green-500) 12%, transparent);
    color: var(--p-green-600);
    font-weight: 600;
    font-size: 0.9rem;
}

.app-dark .sent {
    color: var(--p-green-400);
}
</style>
