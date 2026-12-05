<script setup>
import { ref } from 'vue';
import Message from 'primevue/message';
import Toast from 'primevue/toast';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

const severities = [
    { severity: 'success', summary: 'Payment received', detail: '$1,240.00 from Lumen & Co.' },
    { severity: 'info', summary: 'New version available', detail: 'Reload to get the latest features.' },
    { severity: 'warn', summary: 'Storage almost full', detail: 'You have used 92% of your plan.' },
    { severity: 'error', summary: 'Sync failed', detail: 'We could not reach the server. Retrying in 30s.' },
    { severity: 'secondary', summary: 'Draft saved', detail: 'Last edited 2 minutes ago.' },
    { severity: 'contrast', summary: 'Keyboard shortcuts', detail: 'Press ? anywhere to see them.' }
];

const show = (s) => toast.add({ ...s, life: 3000 });
const showSticky = () => toast.add({ severity: 'info', summary: 'Sticky message', detail: 'Stays until you close it.' });
const showMultiple = () => severities.slice(0, 3).forEach((s, i) => setTimeout(() => show(s), i * 150));
const showPosition = (position) => toast.add({ group: position, severity: 'info', summary: position, detail: `Shown at ${position}`, life: 2500 });
const showAction = () => toast.add({ group: 'action', severity: 'warn', summary: 'Delete 3 files?', detail: 'They move to trash for 30 days.' });
const resolveAction = (ok) => {
    toast.removeGroup('action');
    toast.add({ severity: ok ? 'success' : 'info', summary: ok ? 'Files deleted' : 'Kept your files', life: 2000 });
};

const username = ref('');
const email = ref('alex@');
const dismissed = ref([]);
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Message</h1>
                <p>Toasts for transient feedback and inline messages for context.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">Toast</div>
                <div class="wrap">
                    <Button label="Success" severity="success" @click="show(severities[0])" />
                    <Button label="Info" severity="info" @click="show(severities[1])" />
                    <Button label="Warn" severity="warn" @click="show(severities[2])" />
                    <Button label="Error" severity="danger" @click="show(severities[3])" />
                    <Button label="Secondary" severity="secondary" @click="show(severities[4])" />
                    <Button label="Contrast" severity="contrast" @click="show(severities[5])" />
                </div>
                <div class="wrap gap-top">
                    <Button label="Multiple" outlined @click="showMultiple" />
                    <Button label="Sticky" outlined @click="showSticky" />
                    <Button label="With actions" outlined icon="pi pi-trash" @click="showAction" />
                    <Button label="Clear all" text severity="secondary" @click="toast.removeAllGroups()" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Toast positions</div>
                <div class="positions">
                    <Button label="Top left" severity="secondary" outlined @click="showPosition('top-left')" />
                    <Button label="Top center" severity="secondary" outlined @click="showPosition('top-center')" />
                    <Button label="Bottom left" severity="secondary" outlined @click="showPosition('bottom-left')" />
                    <Button label="Bottom center" severity="secondary" outlined @click="showPosition('bottom-center')" />
                    <Button label="Bottom right" severity="secondary" outlined @click="showPosition('bottom-right')" />
                    <Button label="Center" severity="secondary" outlined @click="showPosition('center')" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Message</div>
                <div class="stack">
                    <Message v-for="s in severities" :key="s.severity" :severity="s.severity">
                        <strong>{{ s.summary }}.</strong> {{ s.detail }}
                    </Message>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Variants</div>
                <div class="stack">
                    <Message severity="success" icon="pi pi-check-circle">With an icon</Message>
                    <Message severity="info" variant="outlined" icon="pi pi-info-circle">Outlined variant</Message>
                    <Message severity="warn" variant="simple" icon="pi pi-exclamation-triangle">Simple variant, no background</Message>
                    <Message severity="secondary" size="small">Small size</Message>
                    <Message severity="contrast" size="large" icon="pi pi-bolt">Large size</Message>
                    <template v-for="s in ['success', 'info', 'error']" :key="s">
                        <Message v-if="!dismissed.includes(s)" :severity="s" closable @close="dismissed.push(s)">Closable {{ s }} message</Message>
                    </template>
                    <Message severity="info" :life="4000">This one disappears after 4 seconds.</Message>
                </div>
            </section>

            <section class="card">
                <div class="card-title">Inline validation</div>
                <div class="inline-grid">
                    <div class="field">
                        <label for="msg-user">Username</label>
                        <InputText id="msg-user" v-model="username" :invalid="!username" placeholder="Required" fluid />
                        <Message v-if="!username" severity="error" variant="simple" size="small">Username is required.</Message>
                        <Message v-else severity="success" variant="simple" size="small">Looks good.</Message>
                    </div>
                    <div class="field">
                        <label for="msg-email">Email</label>
                        <InputText id="msg-email" v-model="email" :invalid="!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)" fluid />
                        <Message v-if="!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)" severity="error" variant="simple" size="small">Enter a valid email address.</Message>
                        <Message v-else severity="success" variant="simple" size="small">Valid email.</Message>
                    </div>
                    <div class="field">
                        <label for="msg-plan">Plan</label>
                        <InputText id="msg-plan" model-value="Team" disabled fluid />
                        <Message severity="secondary" variant="simple" size="small">Contact your admin to change plans.</Message>
                    </div>
                </div>
            </section>
        </div>

        <Toast v-for="p in ['top-left', 'top-center', 'bottom-left', 'bottom-center', 'bottom-right', 'center']" :key="p" :position="p" :group="p" />
        <Toast position="bottom-center" group="action">
            <template #message="{ message }">
                <div class="action-toast">
                    <div class="action-head">
                        <i class="pi pi-exclamation-triangle" />
                        <strong>{{ message.summary }}</strong>
                    </div>
                    <p>{{ message.detail }}</p>
                    <div class="action-btns">
                        <Button label="Keep" size="small" severity="secondary" outlined @click="resolveAction(false)" />
                        <Button label="Delete" size="small" severity="danger" @click="resolveAction(true)" />
                    </div>
                </div>
            </template>
        </Toast>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
}

.gap-top {
    margin-top: 1rem;
}

.positions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 0.6rem;
}

.stack {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.inline-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1.25rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
}

.field label {
    font-weight: 600;
    font-size: 0.9rem;
}

.action-toast {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
}

.action-head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.action-btns {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.25rem;
}
</style>
