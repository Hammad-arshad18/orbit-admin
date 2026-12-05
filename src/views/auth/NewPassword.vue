<script setup>
import { ref, computed } from 'vue';
import Password from 'primevue/password';
import Button from 'primevue/button';
import AuthShell from '@/components/AuthShell.vue';

const password = ref('');
const confirm = ref('');
const done = ref(false);
const submitted = ref(false);

const rules = computed(() => [
    { label: 'At least 8 characters', ok: password.value.length >= 8 },
    { label: 'An uppercase letter', ok: /[A-Z]/.test(password.value) },
    { label: 'A number', ok: /\d/.test(password.value) },
    { label: 'A symbol', ok: /[^A-Za-z0-9]/.test(password.value) }
]);
const strong = computed(() => rules.value.every((r) => r.ok));
const matches = computed(() => password.value && password.value === confirm.value);

// Demo only: nothing is saved.
const submit = () => {
    submitted.value = true;
    if (strong.value && matches.value) done.value = true;
};
</script>

<template>
    <AuthShell variant="center" :icon="done ? 'pi pi-check' : 'pi pi-lock'" :tone="done ? 'tone-green' : 'tone-primary'">
        <template v-if="!done">
            <h1 class="auth-title">Set a new password</h1>
            <p class="auth-subtitle">Choose a strong password you don’t use anywhere else.</p>
            <form class="auth-form" novalidate @submit.prevent="submit">
                <div class="auth-field">
                    <label for="np-password">New password</label>
                    <Password v-model="password" input-id="np-password" toggle-mask autocomplete="new-password" :invalid="submitted && !strong" fluid />
                </div>
                <ul class="np-rules">
                    <li v-for="r in rules" :key="r.label" :class="{ ok: r.ok }">
                        <i :class="r.ok ? 'pi pi-check-circle' : 'pi pi-circle'" />
                        {{ r.label }}
                    </li>
                </ul>
                <div class="auth-field">
                    <label for="np-confirm">Confirm password</label>
                    <Password v-model="confirm" input-id="np-confirm" :feedback="false" toggle-mask autocomplete="new-password" :invalid="submitted && !matches" fluid />
                    <small v-if="submitted && !matches" class="auth-error">Passwords don’t match.</small>
                </div>
                <Button type="submit" label="Update password" fluid size="large" />
            </form>
        </template>
        <template v-else>
            <h1 class="auth-title">Password updated</h1>
            <p class="auth-subtitle">You can now sign in with your new password.</p>
            <router-link to="/auth/login"><Button label="Go to sign in" fluid size="large" /></router-link>
        </template>
    </AuthShell>
</template>

<style scoped>
.np-rules {
    list-style: none;
    margin: -0.25rem 0 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.4rem 0.75rem;
    font-size: 0.85rem;
    color: var(--app-muted);
}

.np-rules li {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    transition: color 0.15s;
}

.np-rules li.ok {
    color: var(--p-green-500);
}

.np-rules .pi {
    font-size: 0.85rem;
}

@media (max-width: 420px) {
    .np-rules {
        grid-template-columns: 1fr;
    }
}
</style>
