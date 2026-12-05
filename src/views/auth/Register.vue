<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import Divider from 'primevue/divider';
import AuthShell from '@/components/AuthShell.vue';

const router = useRouter();
const form = ref({ name: '', email: '', password: '', terms: false });
const submitted = ref(false);
const loading = ref(false);

const errors = computed(() => ({
    name: !form.value.name.trim() ? 'Enter your name.' : '',
    email: !/^\S+@\S+\.\S+$/.test(form.value.email) ? 'Enter a valid email.' : '',
    password: form.value.password.length < 8 ? 'Use at least 8 characters.' : '',
    terms: !form.value.terms ? 'Please accept the terms to continue.' : ''
}));
const valid = computed(() => Object.values(errors.value).every((e) => !e));

// Demo only: nothing is sent anywhere.
const submit = () => {
    submitted.value = true;
    if (!valid.value) return;
    loading.value = true;
    setTimeout(() => router.push('/auth/verification'), 600);
};
</script>

<template>
    <AuthShell
        title="Create your account"
        subtitle="Start your 14-day free trial. No card needed."
        :quote="{ text: 'Setting up took an afternoon. The low-stock alerts alone paid for the subscription in the first month.', name: 'Lucas Fischer', role: 'Founder, Ferro Works' }"
    >
        <div class="auth-socials">
            <Button label="Google" icon="pi pi-google" severity="secondary" outlined fluid type="button" />
            <Button label="GitHub" icon="pi pi-github" severity="secondary" outlined fluid type="button" />
        </div>
        <Divider align="center"><span class="muted auth-small">or sign up with email</span></Divider>

        <form class="auth-form" novalidate @submit.prevent="submit">
            <div class="auth-field">
                <label for="r-name">Full name</label>
                <InputText id="r-name" v-model="form.name" autocomplete="name" :invalid="submitted && !!errors.name" fluid />
                <small v-if="submitted && errors.name" class="auth-error">{{ errors.name }}</small>
            </div>
            <div class="auth-field">
                <label for="r-email">Work email</label>
                <InputText id="r-email" v-model="form.email" type="email" autocomplete="email" placeholder="you@company.com" :invalid="submitted && !!errors.email" fluid />
                <small v-if="submitted && errors.email" class="auth-error">{{ errors.email }}</small>
            </div>
            <div class="auth-field">
                <label for="r-password">Password</label>
                <Password v-model="form.password" input-id="r-password" toggle-mask autocomplete="new-password" :invalid="submitted && !!errors.password" fluid />
                <small v-if="submitted && errors.password" class="auth-error">{{ errors.password }}</small>
            </div>
            <div class="auth-field">
                <div class="auth-check">
                    <Checkbox v-model="form.terms" input-id="r-terms" binary :invalid="submitted && !!errors.terms" />
                    <label for="r-terms">I agree to the <a href="#" class="auth-link" @click.prevent>terms</a> and <a href="#" class="auth-link" @click.prevent>privacy policy</a></label>
                </div>
                <small v-if="submitted && errors.terms" class="auth-error">{{ errors.terms }}</small>
            </div>
            <Button type="submit" label="Create account" :loading="loading" fluid size="large" />
            <p class="muted auth-small auth-center">
                Already have an account? <router-link to="/auth/login" class="auth-link">Sign in</router-link>
            </p>
        </form>
    </AuthShell>
</template>
