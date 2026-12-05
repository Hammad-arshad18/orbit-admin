<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from 'primevue/button';
import Textarea from 'primevue/textarea';
import { useToast } from 'primevue/usetoast';
import { findMail, moveMail, sendMail, labels } from '@/data/mail';
import { initials, avatarStyle } from '@/utils/format';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const mail = computed(() => findMail(route.params.id));
const label = computed(() => labels.find((l) => l.key === mail.value?.label));
const fullDate = computed(() => mail.value?.date.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));

const replying = ref(false);
const reply = ref('');

const back = () => router.push(`/apps/mail/${mail.value?.folder === 'sent' ? 'sent' : 'inbox'}`);
const move = (folder, verb) => {
    moveMail([mail.value.id], folder);
    toast.add({ severity: 'info', summary: `Conversation ${verb}`, life: 2000 });
    router.push('/apps/mail/inbox');
};
const sendReply = () => {
    if (!reply.value.trim()) return;
    sendMail({ to: mail.value.name, subject: 'Re: ' + mail.value.subject, body: reply.value.trim() });
    reply.value = '';
    replying.value = false;
    toast.add({ severity: 'success', summary: 'Reply sent', detail: 'Saved to Sent (demo).', life: 2500 });
};
</script>

<template>
    <div v-if="mail" class="card detail">
        <div class="detail-bar">
            <Button icon="pi pi-arrow-left" text rounded severity="secondary" aria-label="Back" @click="back" />
            <div class="bar-actions">
                <Button v-tooltip.bottom="'Archive'" icon="pi pi-box" text rounded severity="secondary" aria-label="Archive" @click="move('archive', 'archived')" />
                <Button v-tooltip.bottom="'Spam'" icon="pi pi-ban" text rounded severity="secondary" aria-label="Report spam" @click="move('spam', 'marked as spam')" />
                <Button v-tooltip.bottom="'Delete'" icon="pi pi-trash" text rounded severity="secondary" aria-label="Delete" @click="move('trash', 'moved to trash')" />
                <Button v-tooltip.bottom="'Print'" icon="pi pi-print" text rounded severity="secondary" aria-label="Print" />
                <Button
                    :icon="mail.starred ? 'pi pi-star-fill' : 'pi pi-star'"
                    text
                    rounded
                    :severity="mail.starred ? 'warn' : 'secondary'"
                    :aria-label="mail.starred ? 'Unstar' : 'Star'"
                    @click="mail.starred = !mail.starred"
                />
            </div>
        </div>

        <h1>
            {{ mail.subject }}
            <span v-if="label" class="label" :style="{ '--c': label.color }">{{ label.label }}</span>
        </h1>

        <div class="sender">
            <span class="initials" :style="avatarStyle(mail.name)">{{ initials(mail.name) }}</span>
            <div class="sender-info">
                <div><strong>{{ mail.name }}</strong> <span class="muted small">&lt;{{ mail.email }}&gt;</span></div>
                <div class="muted small">to me</div>
            </div>
            <span class="muted small date">{{ fullDate }}</span>
        </div>

        <div class="body">
            <p>Hi Alex,</p>
            <p>{{ mail.body }}</p>
            <p>Thanks,<br />{{ mail.name.split(' ')[0] }}</p>
        </div>

        <div v-if="mail.attachments.length" class="attachments">
            <div class="muted small strong">{{ mail.attachments.length }} attachment</div>
            <div class="att-list">
                <div v-for="a in mail.attachments" :key="a.name" class="att">
                    <span class="icon-chip tone-primary"><i class="pi pi-file" /></span>
                    <div>
                        <strong>{{ a.name }}</strong>
                        <div class="muted small">{{ a.size }}</div>
                    </div>
                    <Button icon="pi pi-download" text rounded severity="secondary" size="small" :aria-label="`Download ${a.name}`" />
                </div>
            </div>
        </div>

        <form v-if="replying" class="reply" @submit.prevent="sendReply">
            <div class="muted small">Replying to {{ mail.name }}</div>
            <Textarea v-model="reply" rows="5" auto-resize autofocus placeholder="Write your reply…" aria-label="Reply" fluid />
            <div class="reply-actions">
                <Button label="Discard" text severity="secondary" type="button" @click="(replying = false), (reply = '')" />
                <Button label="Send" icon="pi pi-send" type="submit" :disabled="!reply.trim()" />
            </div>
        </form>
        <div v-else class="reply-buttons">
            <Button label="Reply" icon="pi pi-reply" outlined @click="replying = true" />
            <Button label="Forward" icon="pi pi-forward" outlined severity="secondary" @click="router.push('/apps/mail/compose')" />
        </div>
    </div>

    <div v-else class="card missing">
        <i class="pi pi-envelope" />
        <p>This message doesn’t exist or was deleted.</p>
        <router-link to="/apps/mail/inbox"><Button label="Back to inbox" text /></router-link>
    </div>
</template>

<style scoped>
.small {
    font-size: 0.82rem;
}

.strong {
    font-weight: 600;
}

.detail-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: -0.5rem -0.5rem 1rem;
}

.bar-actions {
    display: flex;
    flex-wrap: wrap;
}

h1 {
    font-size: 1.5rem;
    letter-spacing: -0.01em;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.label {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.1rem 0.6rem;
    border-radius: 999px;
    color: var(--c);
    background: color-mix(in srgb, var(--c) 14%, transparent);
}

.sender {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin: 1.5rem 0;
    flex-wrap: wrap;
}

.sender .initials {
    width: 2.75rem;
    height: 2.75rem;
}

.sender-info {
    flex: 1;
    min-width: 12rem;
}

.body {
    max-width: 46rem;
    line-height: 1.75;
    font-size: 1rem;
}

.body p {
    margin-bottom: 1rem;
}

.attachments {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--app-border);
}

.att-list {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 0.75rem;
}

.att {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.65rem 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    min-width: 15rem;
}

.att > div {
    flex: 1;
}

.reply-buttons {
    display: flex;
    gap: 0.5rem;
    margin-top: 2rem;
}

.reply {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-top: 2rem;
    padding: 1rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.reply-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
}

.missing {
    text-align: center;
    padding: 4rem 1rem;
    color: var(--app-muted);
}

.missing .pi {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}
</style>
