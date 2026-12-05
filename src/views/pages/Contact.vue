<script setup>
import { ref, computed } from 'vue';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import { useToast } from 'primevue/usetoast';
import { offices } from '@/data/pages';

const toast = useToast();
const topics = ['Sales', 'Support', 'Billing', 'Partnerships', 'Press'];
const blank = () => ({ name: '', email: '', company: '', topic: 'Sales', message: '', newsletter: false });
const form = ref(blank());
const submitted = ref(false);
const sending = ref(false);
const activeOffice = ref(offices[0].city);

const errors = computed(() => ({
    name: !form.value.name.trim() ? 'Please enter your name.' : '',
    email: !/^\S+@\S+\.\S+$/.test(form.value.email) ? 'Please enter a valid email.' : '',
    message: form.value.message.trim().length < 10 ? 'Tell us a bit more (at least 10 characters).' : ''
}));

// Demo only: nothing is sent.
const send = () => {
    submitted.value = true;
    if (Object.values(errors.value).some(Boolean)) return;
    sending.value = true;
    setTimeout(() => {
        sending.value = false;
        toast.add({ severity: 'success', summary: 'Message sent', detail: 'This is a demo, so nothing was actually sent.', life: 3000 });
        form.value = blank();
        submitted.value = false;
    }, 700);
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Contact us</h1>
                <p>Questions, feedback or a demo request — we’d love to hear from you.</p>
            </div>
        </div>

        <div class="grid">
            <form class="card xl-7" novalidate @submit.prevent="send">
                <div class="card-header">
                    <div>
                        <div class="card-title">Send us a message</div>
                        <div class="card-subtitle">We reply within one business day.</div>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="field">
                        <label for="c-name">Name</label>
                        <InputText id="c-name" v-model="form.name" autocomplete="name" :invalid="submitted && !!errors.name" fluid />
                        <small v-if="submitted && errors.name" class="error">{{ errors.name }}</small>
                    </div>
                    <div class="field">
                        <label for="c-email">Email</label>
                        <InputText id="c-email" v-model="form.email" type="email" autocomplete="email" :invalid="submitted && !!errors.email" fluid />
                        <small v-if="submitted && errors.email" class="error">{{ errors.email }}</small>
                    </div>
                    <div class="field">
                        <label for="c-company">Company <span class="muted">(optional)</span></label>
                        <InputText id="c-company" v-model="form.company" autocomplete="organization" fluid />
                    </div>
                    <div class="field">
                        <label for="c-topic">Topic</label>
                        <Select id="c-topic" v-model="form.topic" :options="topics" fluid />
                    </div>
                    <div class="field full">
                        <label for="c-message">Message</label>
                        <Textarea id="c-message" v-model="form.message" rows="6" auto-resize :invalid="submitted && !!errors.message" fluid />
                        <small v-if="submitted && errors.message" class="error">{{ errors.message }}</small>
                    </div>
                    <div class="field full inline">
                        <Checkbox v-model="form.newsletter" input-id="c-news" binary />
                        <label for="c-news">Send me product updates (about once a month)</label>
                    </div>
                </div>
                <div class="actions">
                    <Button type="submit" label="Send message" icon="pi pi-send" :loading="sending" />
                </div>
            </form>

            <div class="xl-5 side">
                <div class="card map-card">
                    <div class="card-header">
                        <div>
                            <div class="card-title">Our offices</div>
                            <div class="card-subtitle">Pick a city to see the address.</div>
                        </div>
                    </div>
                    <div class="map" role="img" aria-label="World map with Orbit office locations">
                        <svg viewBox="0 0 100 56" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                            <defs>
                                <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse">
                                    <circle cx="1" cy="1" r="0.45" class="dot" />
                                </pattern>
                            </defs>
                            <!-- Simplified continents -->
                            <path class="land" d="M8 14 Q14 8 24 10 Q32 12 34 18 Q33 24 28 27 Q26 32 22 34 Q18 30 14 28 Q9 24 8 14Z" />
                            <path class="land" d="M24 36 Q30 34 33 39 Q34 46 30 52 Q27 54 26 49 Q24 43 24 36Z" />
                            <path class="land" d="M44 14 Q50 10 58 12 Q62 16 58 20 Q52 22 48 21 Q44 19 44 14Z" />
                            <path class="land" d="M46 24 Q54 22 58 27 Q60 34 56 42 Q52 47 49 41 Q46 34 46 24Z" />
                            <path class="land" d="M58 12 Q70 8 84 12 Q92 16 90 24 Q84 30 76 30 Q70 34 64 30 Q60 24 58 18Z" />
                            <path class="land" d="M80 40 Q87 38 90 42 Q88 47 82 46 Q79 44 80 40Z" />
                        </svg>
                        <button
                            v-for="o in offices"
                            :key="o.city"
                            type="button"
                            class="pin"
                            :class="{ active: activeOffice === o.city }"
                            :style="{ left: o.x + '%', top: (o.y / 56) * 100 + '%' }"
                            :aria-label="o.city"
                            @click="activeOffice = o.city"
                        >
                            <span />
                        </button>
                    </div>
                    <ul class="offices">
                        <li v-for="o in offices" :key="o.city" :class="{ active: activeOffice === o.city }" @click="activeOffice = o.city">
                            <i class="pi pi-map-marker" />
                            <div>
                                <strong>{{ o.city }}</strong>
                                <div class="muted">{{ o.address }}</div>
                                <div class="muted mono">{{ o.phone }}</div>
                            </div>
                        </li>
                    </ul>
                </div>

                <div class="card quick">
                    <a href="mailto:hello@orbit.example"><span class="icon-chip tone-primary"><i class="pi pi-envelope" /></span><span>hello@orbit.example</span></a>
                    <a href="#" @click.prevent><span class="icon-chip tone-sky"><i class="pi pi-twitter" /></span><span>@orbit</span></a>
                    <a href="#" @click.prevent><span class="icon-chip tone-green"><i class="pi pi-linkedin" /></span><span>Orbit Labs</span></a>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
}

.field.full {
    grid-column: 1 / -1;
}

.field > label {
    font-weight: 600;
    font-size: 0.9rem;
}

.field.inline {
    flex-direction: row;
    align-items: center;
    gap: 0.6rem;
}

.field.inline label {
    font-weight: 500;
}

.error {
    color: var(--p-red-500);
}

.actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 1.5rem;
}

.side {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.map {
    position: relative;
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: radial-gradient(circle at 50% 40%, var(--app-primary-soft), transparent 70%), var(--app-bg);
    aspect-ratio: 100 / 56;
}

.map svg {
    width: 100%;
    height: 100%;
    display: block;
}

.dot {
    fill: var(--p-primary-color);
    opacity: 0.55;
}

.land {
    fill: url(#dots);
}

.pin {
    position: absolute;
    width: 1.6rem;
    height: 1.6rem;
    transform: translate(-50%, -50%);
    border: 0;
    background: transparent;
    cursor: pointer;
    display: grid;
    place-items: center;
}

.pin span {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: var(--p-primary-color);
    box-shadow: 0 0 0 3px var(--app-card);
    transition: transform 0.15s;
}

.pin.active span {
    transform: scale(1.3);
    box-shadow: 0 0 0 3px var(--app-card), 0 0 0 7px color-mix(in srgb, var(--p-primary-color) 35%, transparent);
    animation: pulse 1.8s ease-out infinite;
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 3px var(--app-card), 0 0 0 4px color-mix(in srgb, var(--p-primary-color) 50%, transparent); }
    100% { box-shadow: 0 0 0 3px var(--app-card), 0 0 0 14px transparent; }
}

.offices {
    list-style: none;
    margin: 1rem 0 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
}

.offices li {
    display: flex;
    gap: 0.6rem;
    padding: 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    font-size: 0.82rem;
    cursor: pointer;
}

.offices li:hover {
    background: var(--app-hover);
}

.offices li.active {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
}

.offices .pi {
    color: var(--app-primary-text);
    margin-top: 0.15rem;
}

.offices strong {
    font-size: 0.92rem;
}

.quick {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.quick a {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    font-weight: 600;
}

.quick a:hover span:last-child {
    color: var(--app-primary-text);
}

@media (max-width: 640px) {
    .form-grid,
    .offices {
        grid-template-columns: 1fr;
    }
}
</style>
