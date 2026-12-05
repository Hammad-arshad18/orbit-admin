<script setup>
import { ref, computed, nextTick, watch } from 'vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { chatContacts, chatThreads } from '@/data/apps';
import { initials, avatarStyle } from '@/utils/format';

const contacts = ref(chatContacts.map((c) => ({ ...c })));
const activeId = ref(1);
const showList = ref(true); // mobile: list or conversation
const search = ref('');
const draft = ref('');
const scroller = ref();

const active = computed(() => contacts.value.find((c) => c.id === activeId.value));
const messages = computed(() => chatThreads[activeId.value] || []);
const lastMessage = (id) => {
    const t = chatThreads[id] || [];
    return t[t.length - 1];
};
const visibleContacts = computed(() => {
    const q = search.value.trim().toLowerCase();
    return contacts.value.filter((c) => !q || c.name.toLowerCase().includes(q));
});

const scrollToEnd = async () => {
    await nextTick();
    if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight;
};

const open = (c) => {
    activeId.value = c.id;
    c.unread = 0;
    showList.value = false;
};

const now = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

const replies = ['Sounds good 👍', 'Let me check and get back to you.', 'Great, thanks!', 'Can we talk about it in the 3pm sync?'];
let replyTimer;
const send = () => {
    const text = draft.value.trim();
    if (!text) return;
    const id = activeId.value;
    chatThreads[id].push({ from: 'me', text, time: now() });
    draft.value = '';
    scrollToEnd();
    clearTimeout(replyTimer);
    replyTimer = setTimeout(() => {
        chatThreads[id].push({ from: 'them', text: replies[Math.floor(Math.random() * replies.length)], time: now() });
        if (id === activeId.value) scrollToEnd();
    }, 1400);
};

const quick = ['👍', 'Thanks!', 'On it', 'Let’s sync later'];

watch(activeId, scrollToEnd, { immediate: true });
</script>

<template>
    <div class="chat card" :class="{ 'show-thread': !showList }">
        <!-- Contacts -->
        <aside class="contacts">
            <div class="contacts-head">
                <div class="contacts-title">
                    <h2>Messages</h2>
                    <Button icon="pi pi-pen-to-square" text rounded severity="secondary" aria-label="New message" />
                </div>
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="search" placeholder="Search people" aria-label="Search people" fluid />
                </IconField>
            </div>
            <ul class="contact-list">
                <li v-for="c in visibleContacts" :key="c.id">
                    <button type="button" class="contact" :class="{ active: c.id === activeId }" @click="open(c)">
                        <span class="avatar-wrap">
                            <span class="initials" :style="avatarStyle(c.name)">
                                <i v-if="c.group" class="pi pi-users" />
                                <template v-else>{{ initials(c.name) }}</template>
                            </span>
                            <span v-if="c.online" class="presence" aria-label="Online" />
                        </span>
                        <span class="contact-main">
                            <span class="contact-row">
                                <strong>{{ c.name }}</strong>
                                <span class="muted small">{{ lastMessage(c.id)?.time }}</span>
                            </span>
                            <span class="contact-row">
                                <span class="muted preview-text">{{ lastMessage(c.id)?.from === 'me' ? 'You: ' : '' }}{{ lastMessage(c.id)?.text }}</span>
                                <span v-if="c.unread" class="unread">{{ c.unread }}</span>
                            </span>
                        </span>
                    </button>
                </li>
            </ul>
        </aside>

        <!-- Conversation -->
        <section class="thread" aria-label="Conversation">
            <header class="thread-head">
                <Button icon="pi pi-arrow-left" text rounded severity="secondary" class="back-btn" aria-label="Back to messages" @click="showList = true" />
                <span class="avatar-wrap">
                    <span class="initials" :style="avatarStyle(active.name)">
                        <i v-if="active.group" class="pi pi-users" />
                        <template v-else>{{ initials(active.name) }}</template>
                    </span>
                    <span v-if="active.online" class="presence" />
                </span>
                <div class="thread-who">
                    <strong>{{ active.name }}</strong>
                    <span class="muted small">{{ active.online ? 'Online' : active.role }}</span>
                </div>
                <div class="thread-actions">
                    <Button icon="pi pi-phone" text rounded severity="secondary" aria-label="Call" />
                    <Button icon="pi pi-video" text rounded severity="secondary" aria-label="Video call" />
                    <Button icon="pi pi-info-circle" text rounded severity="secondary" aria-label="Details" />
                </div>
            </header>

            <div ref="scroller" class="messages">
                <div class="day"><span>Today</span></div>
                <div v-for="(m, i) in messages" :key="i" class="msg" :class="m.from">
                    <span v-if="m.from === 'them' && (i === messages.length - 1 || messages[i + 1].from !== 'them')" class="initials tiny" :style="avatarStyle(m.author || active.name)">
                        {{ initials(m.author || active.name) }}
                    </span>
                    <span v-else-if="m.from === 'them'" class="tiny-spacer" />
                    <div class="bubble-wrap">
                        <span v-if="m.author" class="author small">{{ m.author }}</span>
                        <div class="bubble">{{ m.text }}</div>
                        <span class="time small">{{ m.time }}<i v-if="m.from === 'me'" class="pi pi-check" /></span>
                    </div>
                </div>
            </div>

            <div class="quick-row">
                <button v-for="q in quick" :key="q" type="button" class="quick" @click="(draft = q), send()">{{ q }}</button>
            </div>

            <form class="composer" @submit.prevent="send">
                <Button icon="pi pi-paperclip" text rounded severity="secondary" type="button" aria-label="Attach file" />
                <InputText v-model="draft" placeholder="Write a message…" aria-label="Message" class="composer-input" />
                <Button icon="pi pi-face-smile" text rounded severity="secondary" type="button" aria-label="Emoji" class="hide-sm" />
                <Button icon="pi pi-send" rounded type="submit" :disabled="!draft.trim()" aria-label="Send" />
            </form>
        </section>
    </div>
</template>

<style scoped>
.chat {
    display: grid;
    grid-template-columns: 21rem minmax(0, 1fr);
    padding: 0;
    overflow: hidden;
    height: calc(100vh - var(--topbar-h) - 7.5rem);
    min-height: 32rem;
}

.small {
    font-size: 0.78rem;
}

/* Contacts */
.contacts {
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--app-border);
    min-height: 0;
}

.contacts-head {
    padding: 1.1rem 1rem 0.75rem;
}

.contacts-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
}

.contacts-title h2 {
    font-size: 1.25rem;
}

.contact-list {
    list-style: none;
    margin: 0;
    padding: 0 0.5rem 0.75rem;
    overflow-y: auto;
    flex: 1;
}

.contact {
    width: 100%;
    display: flex;
    gap: 0.75rem;
    align-items: center;
    padding: 0.7rem 0.6rem;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--app-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
}

.contact:hover {
    background: var(--app-hover);
}

.contact.active {
    background: var(--app-primary-soft);
}

.contact:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: -2px;
}

.avatar-wrap {
    position: relative;
    flex-shrink: 0;
}

.avatar-wrap .initials {
    width: 2.6rem;
    height: 2.6rem;
}

.presence {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: #10b981;
    border: 2px solid var(--app-card);
}

.contact-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
}

.contact-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
}

.preview-text {
    font-size: 0.85rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.unread {
    min-width: 1.25rem;
    height: 1.25rem;
    padding: 0 0.35rem;
    border-radius: 999px;
    display: grid;
    place-items: center;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    font-size: 0.72rem;
    font-weight: 700;
}

/* Thread */
.thread {
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
}

.thread-head {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.85rem 1rem;
    border-bottom: 1px solid var(--app-border);
}

.back-btn {
    display: none !important;
}

.thread-who {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.3;
}

.thread-actions {
    display: flex;
}

.messages {
    flex: 1;
    overflow-y: auto;
    padding: 1.25rem 1.25rem 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    background:
        radial-gradient(circle at 100% 0%, var(--app-primary-soft), transparent 40%),
        var(--app-bg);
}

.day {
    text-align: center;
    margin-bottom: 0.5rem;
}

.day span {
    padding: 0.2rem 0.75rem;
    border-radius: 999px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--app-muted);
}

.msg {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
    max-width: 75%;
}

.msg.me {
    align-self: flex-end;
    flex-direction: row-reverse;
}

.initials.tiny {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.65rem;
    margin-bottom: 1.2rem;
}

.tiny-spacer {
    width: 1.75rem;
    flex-shrink: 0;
}

.bubble-wrap {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.msg.me .bubble-wrap {
    align-items: flex-end;
}

.author {
    font-weight: 700;
    color: var(--app-primary-text);
    margin: 0 0 0.2rem 0.25rem;
}

.bubble {
    padding: 0.6rem 0.9rem;
    border-radius: 16px 16px 16px 4px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    line-height: 1.45;
    overflow-wrap: anywhere;
}

.msg.me .bubble {
    border-radius: 16px 16px 4px 16px;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    border-color: transparent;
}

.time {
    margin-top: 0.2rem;
    color: var(--app-muted);
    display: inline-flex;
    gap: 0.25rem;
    align-items: center;
}

.time .pi {
    font-size: 0.7rem;
    color: var(--app-primary-text);
}

.quick-row {
    display: flex;
    gap: 0.4rem;
    padding: 0.6rem 1rem 0;
    overflow-x: auto;
    scrollbar-width: none;
    background: var(--app-bg);
}

.quick {
    flex-shrink: 0;
    padding: 0.3rem 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: 999px;
    background: var(--app-card);
    color: var(--app-text);
    font: inherit;
    font-size: 0.82rem;
    cursor: pointer;
}

.quick:hover {
    border-color: var(--p-primary-color);
    color: var(--app-primary-text);
}

.composer {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.75rem 1rem 1rem;
    background: var(--app-bg);
}

.composer-input {
    flex: 1;
    min-width: 0;
    border-radius: 999px;
}

@media (max-width: 860px) {
    .chat {
        grid-template-columns: 1fr;
        height: calc(100vh - var(--topbar-h) - 5rem);
    }
    .chat .thread {
        display: none;
    }
    .chat.show-thread .contacts {
        display: none;
    }
    .chat.show-thread .thread {
        display: flex;
    }
    .back-btn {
        display: inline-flex !important;
    }
    .msg {
        max-width: 88%;
    }
}

@media (max-width: 480px) {
    .thread-actions :deep(.p-button:not(:first-child)) {
        display: none;
    }
    .hide-sm {
        display: none !important;
    }
}
</style>
