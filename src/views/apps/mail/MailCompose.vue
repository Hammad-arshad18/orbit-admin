<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import { useToast } from 'primevue/usetoast';
import { sendMail, mailStore } from '@/data/mail';

const router = useRouter();
const toast = useToast();

const to = ref('');
const cc = ref('');
const showCc = ref(false);
const subject = ref('');
const body = ref('');
const attachments = ref([]);
const picker = ref();
const submitted = ref(false);

const validTo = () => /\S+@\S+\.\S+/.test(to.value);

const attach = (e) => {
    attachments.value.push(...[...(e.target.files || [])].map((f) => ({ name: f.name, size: f.size > 1e6 ? (f.size / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1e3)) + ' KB' })));
    e.target.value = '';
};

const send = () => {
    submitted.value = true;
    if (!validTo()) return;
    sendMail({ to: to.value, subject: subject.value, body: body.value });
    toast.add({ severity: 'success', summary: 'Message sent', detail: 'Saved to Sent (demo, nothing was emailed).', life: 2500 });
    router.push('/apps/mail/sent');
};

const saveDraft = () => {
    const id = Math.max(...mailStore.mails.map((m) => m.id)) + 1;
    mailStore.mails.unshift({ id, name: 'Alex Morgan', email: 'alex@orbit.example', to: to.value, subject: subject.value || '(no subject)', body: body.value, folder: 'drafts', date: new Date(), starred: false, unread: false, label: null, attachments: [] });
    toast.add({ severity: 'info', summary: 'Draft saved', life: 2000 });
    router.push('/apps/mail/drafts');
};
</script>

<template>
    <form class="card compose" @submit.prevent="send">
        <div class="compose-head">
            <h2>New message</h2>
            <Button icon="pi pi-times" text rounded severity="secondary" aria-label="Close" type="button" @click="router.back()" />
        </div>

        <div class="line">
            <label for="to">To</label>
            <InputText id="to" v-model="to" placeholder="name@company.com" :invalid="submitted && !validTo()" class="bare" />
            <button v-if="!showCc" type="button" class="link small" @click="showCc = true">Cc</button>
        </div>
        <small v-if="submitted && !validTo()" class="error">Enter a valid email address.</small>
        <div v-if="showCc" class="line">
            <label for="cc">Cc</label>
            <InputText id="cc" v-model="cc" class="bare" />
        </div>
        <div class="line">
            <label for="subject">Subject</label>
            <InputText id="subject" v-model="subject" class="bare" />
        </div>

        <Textarea v-model="body" rows="12" auto-resize placeholder="Write your message…" aria-label="Message" class="body" />

        <div v-if="attachments.length" class="atts">
            <span v-for="(a, i) in attachments" :key="i" class="att">
                <i class="pi pi-paperclip" /> {{ a.name }} <span class="muted">{{ a.size }}</span>
                <button type="button" class="remove" :aria-label="`Remove ${a.name}`" @click="attachments.splice(i, 1)"><i class="pi pi-times" /></button>
            </span>
        </div>

        <div class="compose-foot">
            <div class="foot-left">
                <Button label="Send" icon="pi pi-send" type="submit" />
                <Button icon="pi pi-paperclip" text rounded severity="secondary" type="button" aria-label="Attach files" @click="picker.click()" />
                <Button icon="pi pi-image" text rounded severity="secondary" type="button" aria-label="Insert image" @click="picker.click()" />
                <input ref="picker" type="file" multiple hidden @change="attach" />
            </div>
            <div class="foot-right">
                <Button label="Save draft" text severity="secondary" type="button" @click="saveDraft" />
                <Button icon="pi pi-trash" text rounded severity="danger" type="button" aria-label="Discard" @click="router.push('/apps/mail/inbox')" />
            </div>
        </div>
    </form>
</template>

<style scoped>
.compose {
    display: flex;
    flex-direction: column;
}

.compose-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
}

.compose-head h2 {
    font-size: 1.2rem;
}

.line {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    border-bottom: 1px solid var(--app-border);
}

.line label {
    width: 4.5rem;
    color: var(--app-muted);
    font-weight: 500;
}

.bare {
    flex: 1;
    min-width: 0;
    border: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
    padding-left: 0;
}

.link {
    border: 0;
    background: transparent;
    color: var(--app-primary-text);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}

.small {
    font-size: 0.85rem;
}

.error {
    color: var(--p-red-500);
    margin: 0.3rem 0 0 5.25rem;
}

.body {
    margin-top: 1rem;
    width: 100%;
    min-height: 16rem;
    line-height: 1.6;
}

.atts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.75rem;
}

.att {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.5rem 0.35rem 0.75rem;
    border-radius: 999px;
    background: var(--app-hover);
    font-size: 0.85rem;
}

.remove {
    border: 0;
    background: transparent;
    color: var(--app-muted);
    cursor: pointer;
    font-size: 0.7rem;
    padding: 0.2rem;
}

.compose-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
}

.foot-left,
.foot-right {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.foot-left > :first-child {
    margin-right: 0.5rem;
}
</style>
