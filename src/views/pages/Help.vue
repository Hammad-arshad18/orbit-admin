<script setup>
import { ref, computed } from 'vue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import { helpCategories, helpArticles } from '@/data/pages';

const query = ref('');
const category = ref(null);

const results = computed(() => {
    const q = query.value.trim().toLowerCase();
    return helpArticles.filter((a) => (!category.value || a.category === category.value) && (!q || a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)));
});

const pick = (title) => (category.value = category.value === title ? null : title);
const popular = ['Invite teammates', 'Refunds', 'Two-factor', 'API keys'];
</script>

<template>
    <div>
        <section class="help-hero">
            <h1>How can we help?</h1>
            <p>Search our guides or browse by topic.</p>
            <IconField class="help-search">
                <InputIcon class="pi pi-search" />
                <InputText v-model="query" placeholder="Search for articles, e.g. “refund”" aria-label="Search help articles" />
            </IconField>
            <div class="popular">
                <span>Popular:</span>
                <button v-for="p in popular" :key="p" type="button" @click="query = p.split(' ')[0]">{{ p }}</button>
            </div>
        </section>

        <section class="categories">
            <button v-for="c in helpCategories" :key="c.title" type="button" class="card cat" :class="{ selected: category === c.title }" :aria-pressed="category === c.title" @click="pick(c.title)">
                <span class="icon-chip tone-primary"><i :class="c.icon" /></span>
                <div>
                    <strong>{{ c.title }}</strong>
                    <p class="muted">{{ c.text }}</p>
                    <span class="count">{{ c.count }} articles</span>
                </div>
            </button>
        </section>

        <section class="grid">
            <div class="card xl-8">
                <div class="card-header">
                    <div>
                        <div class="card-title">{{ category || 'Popular articles' }}</div>
                        <div class="card-subtitle">{{ results.length }} {{ results.length === 1 ? 'article' : 'articles' }}</div>
                    </div>
                    <Button v-if="category || query" label="Clear" text size="small" @click="(category = null), (query = '')" />
                </div>
                <ul v-if="results.length" class="articles">
                    <li v-for="a in results" :key="a.title">
                        <a href="#" @click.prevent>
                            <i class="pi pi-file muted" />
                            <div>
                                <strong>{{ a.title }}</strong>
                                <div class="meta">
                                    <Tag :value="a.category" severity="secondary" />
                                    <span class="muted"><i class="pi pi-eye" /> {{ a.views }} views</span>
                                </div>
                            </div>
                            <i class="pi pi-angle-right muted" />
                        </a>
                    </li>
                </ul>
                <div v-else class="none">
                    <i class="pi pi-search" />
                    <p>No articles match “{{ query }}”.</p>
                </div>
            </div>

            <div class="xl-4 side">
                <div class="card contact-card">
                    <div class="card-title">Still need help?</div>
                    <p class="muted">Our team usually replies within two hours on weekdays.</p>
                    <ul class="channels">
                        <li>
                            <span class="icon-chip tone-green"><i class="pi pi-comments" /></span>
                            <div>
                                <strong>Live chat</strong>
                                <span class="muted">Mon–Fri, 9am–6pm</span>
                            </div>
                        </li>
                        <li>
                            <span class="icon-chip tone-sky"><i class="pi pi-envelope" /></span>
                            <div>
                                <strong>Email</strong>
                                <span class="muted">support@orbit.example</span>
                            </div>
                        </li>
                        <li>
                            <span class="icon-chip tone-amber"><i class="pi pi-phone" /></span>
                            <div>
                                <strong>Phone</strong>
                                <span class="muted">+92 21 3456 7890</span>
                            </div>
                        </li>
                    </ul>
                    <router-link to="/pages/contact"><Button label="Contact support" icon="pi pi-send" fluid /></router-link>
                </div>
                <div class="card status">
                    <span class="dot" />
                    <div>
                        <strong>All systems operational</strong>
                        <div class="muted">Updated 2 minutes ago</div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.help-hero {
    text-align: center;
    padding: 3rem 1.5rem;
    border-radius: calc(var(--radius) + 6px);
    margin-bottom: 1.5rem;
    color: #fff;
    background: radial-gradient(circle at 15% 20%, var(--p-primary-400), transparent 45%), linear-gradient(140deg, var(--p-primary-600), var(--p-primary-900));
}

.help-hero h1 {
    font-size: clamp(1.75rem, 3.5vw, 2.4rem);
    letter-spacing: -0.03em;
}

.help-hero > p {
    opacity: 0.85;
    margin-top: 0.4rem;
}

.help-search {
    max-width: 36rem;
    margin: 1.5rem auto 0;
}

.help-search :deep(.p-inputtext) {
    width: 100%;
    padding-top: 0.9rem;
    padding-bottom: 0.9rem;
    border-radius: 999px;
    border: 0;
    box-shadow: 0 12px 30px rgb(0 0 0 / 0.15);
}

.popular {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
    font-size: 0.85rem;
}

.popular span {
    opacity: 0.8;
}

.popular button {
    border: 1px solid rgb(255 255 255 / 0.35);
    background: rgb(255 255 255 / 0.1);
    color: #fff;
    border-radius: 999px;
    padding: 0.25rem 0.75rem;
    font: inherit;
    cursor: pointer;
}

.popular button:hover {
    background: rgb(255 255 255 / 0.2);
}

.categories {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
    gap: 1.25rem;
    margin-bottom: 1.25rem;
}

.cat {
    display: flex;
    gap: 1rem;
    text-align: left;
    font: inherit;
    color: inherit;
    cursor: pointer;
    transition: border-color 0.15s, transform 0.15s;
}

.cat:hover {
    transform: translateY(-2px);
    border-color: var(--p-primary-color);
}

.cat.selected {
    border-color: var(--p-primary-color);
    box-shadow: 0 0 0 3px var(--app-primary-soft);
}

.cat p {
    font-size: 0.88rem;
    margin: 0.2rem 0 0.5rem;
}

.count {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--app-primary-text);
}

.articles {
    list-style: none;
    margin: 0;
    padding: 0;
}

.articles a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem 0.5rem;
    border-bottom: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.articles li:last-child a {
    border-bottom: 0;
}

.articles a:hover {
    background: var(--app-hover);
}

.articles a > div {
    flex: 1;
    min-width: 0;
}

.meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 0.35rem;
    font-size: 0.8rem;
}

.none {
    text-align: center;
    padding: 2.5rem 1rem;
    color: var(--app-muted);
}

.none .pi {
    font-size: 1.75rem;
}

.side {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.contact-card p {
    margin: 0.3rem 0 1rem;
}

.channels {
    list-style: none;
    margin: 0 0 1.25rem;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
}

.channels li {
    display: flex;
    align-items: center;
    gap: 0.85rem;
}

.channels li div {
    display: flex;
    flex-direction: column;
    font-size: 0.9rem;
}

.status {
    display: flex;
    align-items: center;
    gap: 0.85rem;
}

.dot {
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background: var(--p-green-500);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--p-green-500) 25%, transparent);
    flex-shrink: 0;
}
</style>
