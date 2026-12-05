<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import Divider from 'primevue/divider';
import AuthShell from '@/components/AuthShell.vue';

const router = useRouter();
const email = ref('');
const password = ref('');
const remember = ref(true);
const loading = ref(false);

// Demo only: there is no real authentication here.
const signIn = () => {
    loading.value = true;
    setTimeout(() => router.push('/'), 600);
};
</script>

<template>
    <AuthShell title="Welcome back" subtitle="Sign in to your workspace to continue.">
        <div class="auth-socials">
            <Button label="Google" icon="pi pi-google" severity="secondary" outlined fluid type="button" />
            <Button label="GitHub" icon="pi pi-github" severity="secondary" outlined fluid type="button" />
        </div>
        <Divider align="center"><span class="muted auth-small">or continue with email</span></Divider>

        <form class="auth-form" @submit.prevent="signIn">
            <div class="auth-field">
                <label for="email">Email</label>
                <InputText id="email" v-model="email" type="email" placeholder="you@company.com" autocomplete="email" fluid />
            </div>
            <div class="auth-field">
                <div class="auth-label-row">
                    <label for="password">Password</label>
                    <router-link to="/auth/forgot-password" class="auth-link auth-small">Forgot password?</router-link>
                </div>
                <Password v-model="password" input-id="password" :feedback="false" toggle-mask autocomplete="current-password" fluid />
            </div>
            <div class="auth-check">
                <Checkbox v-model="remember" input-id="remember" binary />
                <label for="remember">Keep me signed in</label>
            </div>
            <Button type="submit" label="Sign in" :loading="loading" fluid size="large" />
            <p class="muted auth-small auth-center">
                Don’t have an account? <router-link to="/auth/register" class="auth-link">Create one</router-link>
            </p>
        </form>
    </AuthShell>
</template>
