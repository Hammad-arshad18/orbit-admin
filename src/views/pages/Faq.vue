<script setup>
import { ref, computed } from 'vue';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Button from 'primevue/button';
import { faqs } from '@/data/pages';

const active = ref(faqs[0].category);
const query = ref('');

const visible = computed(() => {
    const q = query.value.trim().toLowerCase();
    if (q) {
        return faqs
            .map((g) => ({ ...g, items: g.items.filter((i) => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q)) }))
            .filter((g) => g.items.length);
    }
    return faqs.filter((g) => g.category === active.value);
});
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Frequently asked questions</h1>
                <p>Quick answers to the questions we hear most.</p>
            </div>
            <IconField class="faq-search">
                <InputIcon class="pi pi-search" />
                <InputText v-model="query" placeholder="Search questions" aria-label="Search questions" />
            </IconField>
        </div>

        <div class="faq-layout">
            <nav class="card faq-nav" aria-label="FAQ categories">
                <button
                    v-for="g in faqs"
                    :key="g.category"
                    type="button"
                    :class="{ active: !query && active === g.category }"
                    :aria-current="!query && active === g.category ? 'true' : undefined"
                    @click="(active = g.category), (query = '')"
                >
                    <i :class="g.icon" />
                    <span>{{ g.category }}</span>
                    <span class="n">{{ g.items.length }}</span>
                </button>
            </nav>

            <div class="faq-main">
                <section v-for="g in visible" :key="g.category" class="card">
                    <div class="card-header">
                        <div class="g-title">
                            <span class="icon-chip tone-primary"><i :class="g.icon" /></span>
                            <div class="card-title">{{ g.category }}</div>
                        </div>
                    </div>
                    <Accordion :value="query ? g.items.map((_, i) => i) : [0]" multiple class="faq-acc">
                        <AccordionPanel v-for="(item, i) in g.items" :key="item.q" :value="i">
                            <AccordionHeader>{{ item.q }}</AccordionHeader>
                            <AccordionContent>
                                <p class="muted">{{ item.a }}</p>
                            </AccordionContent>
                        </AccordionPanel>
                    </Accordion>
                </section>

                <div v-if="!visible.length" class="card none">
                    <i class="pi pi-search" />
                    <p>No questions match “{{ query }}”.</p>
                </div>

                <div class="card ask">
                    <div>
                        <strong>Can’t find your answer?</strong>
                        <p class="muted">Send us a message and we’ll get back to you within a day.</p>
                    </div>
                    <router-link to="/pages/contact"><Button label="Ask a question" icon="pi pi-envelope" /></router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.faq-search {
    width: min(20rem, 100%);
}

.faq-search :deep(.p-inputtext) {
    width: 100%;
}

.faq-layout {
    display: grid;
    grid-template-columns: 16rem minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
}

.faq-nav {
    padding: 0.6rem;
    display: flex;
    flex-direction: column;
    gap: 2px;
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
}

.faq-nav button {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 0.8rem;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--app-muted);
    font: inherit;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
}

.faq-nav button:hover {
    background: var(--app-hover);
    color: var(--app-text);
}

.faq-nav button.active {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 600;
}

.faq-nav span:not(.n) {
    flex: 1;
}

.n {
    font-size: 0.75rem;
    padding: 0.05rem 0.5rem;
    border-radius: 999px;
    background: var(--app-hover);
}

.faq-main {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.g-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.faq-acc :deep(.p-accordionpanel) {
    border-color: var(--app-border);
}

.faq-acc :deep(.p-accordionheader) {
    background: transparent;
    font-weight: 600;
    padding-left: 0.25rem;
    padding-right: 0.25rem;
}

.faq-acc :deep(.p-accordioncontent-content) {
    background: transparent;
    padding-left: 0.25rem;
    padding-right: 0.25rem;
}

.none {
    text-align: center;
    color: var(--app-muted);
    padding: 2.5rem 1rem;
}

.ask {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    background: var(--app-primary-soft);
    border-color: transparent;
}

@media (max-width: 900px) {
    .faq-layout {
        grid-template-columns: 1fr;
    }
    .faq-nav {
        position: static;
        flex-direction: row;
        overflow-x: auto;
    }
    .faq-nav button {
        white-space: nowrap;
    }
}
</style>
