<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import AuthShell from '@/components/AuthShell.vue';

const email = ref('');
const sent = ref(false);
const submitted = ref(false);
const loading = ref(false);
const isValid = () => /^\S+@\S+\.\S+$/.test(email.value);

// Demo only: no email is sent.
const submit = () => {
    submitted.value = true;
    if (!isValid()) return;
    loading.value = true;
    setTimeout(() => {
        loading.value = false;
        sent.value = true;
    }, 600);
};
</script>

<template>
    <AuthShell variant="center" :icon="sent ? 'pi pi-envelope' : 'pi pi-key'" :tone="sent ? 'tone-green' : 'tone-primary'">
        <template v-if="!sent">
            <h1 class="auth-title">Forgot your password?</h1>
            <p class="auth-subtitle">Enter the email you use for Orbit and we’ll send you a reset link.</p>
            <form class="auth-form" novalidate @submit.prevent="submit">
                <div class="auth-field">
                    <label for="fp-email">Email</label>
                    <InputText id="fp-email" v-model="email" type="email" autocomplete="email" placeholder="you@company.com" :invalid="submitted && !isValid()" fluid />
                    <small v-if="submitted && !isValid()" class="auth-error">Enter a valid email.</small>
                </div>
                <Button type="submit" label="Send reset link" :loading="loading" fluid size="large" />
            </form>
        </template>
        <template v-else>
            <h1 class="auth-title">Check your inbox</h1>
            <p class="auth-subtitle">
                If an account exists for <strong>{{ email }}</strong>, a reset link is on its way. It expires in 30 minutes.
            </p>
            <router-link to="/auth/new-password"><Button label="I have the link" fluid size="large" /></router-link>
            <p class="muted auth-small">Didn’t get it? <a href="#" class="auth-link" @click.prevent="sent = false">Try another email</a></p>
        </template>
        <router-link to="/auth/login" class="auth-link auth-small"><i class="pi pi-arrow-left auth-small" /> Back to sign in</router-link>
    </AuthShell>
</template>
