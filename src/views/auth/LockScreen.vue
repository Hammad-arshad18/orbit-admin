<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';
import AuthShell from '@/components/AuthShell.vue';

const router = useRouter();
const password = ref('');
const loading = ref(false);
const now = ref(new Date());
let timer;
onMounted(() => (timer = setInterval(() => (now.value = new Date()), 1000)));
onBeforeUnmount(() => clearInterval(timer));

const time = computed(() => now.value.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
const day = computed(() => now.value.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));

// Demo only: any password unlocks.
const unlock = () => {
    loading.value = true;
    setTimeout(() => router.push('/'), 500);
};
</script>

<template>
    <AuthShell variant="center">
        <template #header>
            <div class="clock">
                <div class="time mono">{{ time }}</div>
                <div class="muted">{{ day }}</div>
            </div>
            <div class="who">
                <Avatar label="AM" shape="circle" class="lock-avatar" />
                <strong>Alex Morgan</strong>
                <span class="muted auth-small"><i class="pi pi-lock auth-small" /> Session locked</span>
            </div>
        </template>
        <form class="auth-form" @submit.prevent="unlock">
            <div class="auth-field">
                <label for="lock-pw">Password</label>
                <Password v-model="password" input-id="lock-pw" :feedback="false" toggle-mask autocomplete="current-password" fluid autofocus />
            </div>
            <Button type="submit" label="Unlock" icon="pi pi-unlock" :loading="loading" fluid size="large" />
        </form>
        <p class="muted auth-small">Not Alex? <router-link to="/auth/login" class="auth-link">Sign in as someone else</router-link></p>
    </AuthShell>
</template>

<style scoped>
.clock .time {
    font-size: 2.75rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.1;
}

.who {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    margin-top: 0.5rem;
}

.lock-avatar.p-avatar {
    width: 5rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: 700;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    box-shadow: 0 0 0 6px var(--app-card), 0 0 0 8px var(--p-primary-color);
    margin-bottom: 0.5rem;
}
</style>
