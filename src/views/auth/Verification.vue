<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import InputOtp from 'primevue/inputotp';
import Button from 'primevue/button';
import Message from 'primevue/message';
import AuthShell from '@/components/AuthShell.vue';

const router = useRouter();
const code = ref('');
const error = ref('');
const resent = ref(false);
const seconds = ref(30);
const loading = ref(false);
let timer;

const tick = () => {
    clearInterval(timer);
    timer = setInterval(() => {
        if (seconds.value > 0) seconds.value--;
        else clearInterval(timer);
    }, 1000);
};
onMounted(tick);
onBeforeUnmount(() => clearInterval(timer));

const resend = () => {
    resent.value = true;
    seconds.value = 30;
    tick();
};

// Demo only: any 6 digits are accepted.
const verify = () => {
    if (String(code.value || '').length < 6) {
        error.value = 'Enter all 6 digits.';
        return;
    }
    error.value = '';
    loading.value = true;
    setTimeout(() => router.push('/'), 600);
};
</script>

<template>
    <AuthShell variant="center" icon="pi pi-shield" tone="tone-primary">
        <h1 class="auth-title">Verify your email</h1>
        <p class="auth-subtitle">We sent a 6-digit code to <strong>a••••@orbit.example</strong>. Enter it below to continue.</p>
        <form class="auth-form" @submit.prevent="verify">
            <div class="otp-wrap">
                <InputOtp v-model="code" :length="6" integer-only aria-label="Verification code" />
            </div>
            <Message v-if="error" severity="error" size="small" variant="simple">{{ error }}</Message>
            <Message v-else-if="resent" severity="success" size="small" variant="simple">A new code is on its way.</Message>
            <Button type="submit" label="Verify" :loading="loading" fluid size="large" />
        </form>
        <p class="muted auth-small">
            Didn’t receive it?
            <a v-if="seconds === 0" href="#" class="auth-link" @click.prevent="resend">Resend code</a>
            <span v-else>Resend in <span class="mono">0:{{ String(seconds).padStart(2, '0') }}</span></span>
        </p>
        <router-link to="/auth/login" class="auth-link auth-small"><i class="pi pi-arrow-left auth-small" /> Back to sign in</router-link>
    </AuthShell>
</template>

<style scoped>
.otp-wrap {
    display: flex;
    justify-content: center;
}

.otp-wrap :deep(.p-inputotp) {
    gap: 0.5rem;
}

.otp-wrap :deep(.p-inputotp-input) {
    width: 3rem;
    height: 3.25rem;
    font-size: 1.25rem;
    font-weight: 700;
}

@media (max-width: 420px) {
    .otp-wrap :deep(.p-inputotp) {
        gap: 0.3rem;
    }
    .otp-wrap :deep(.p-inputotp-input) {
        width: 2.4rem;
        height: 2.8rem;
        font-size: 1.05rem;
    }
}
</style>
