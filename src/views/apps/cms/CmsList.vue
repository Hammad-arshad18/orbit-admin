<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Tag from 'primevue/tag';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputText from 'primevue/inputtext';
import { articles } from '@/data/apps';
import { compact, initials, avatarStyle } from '@/utils/format';

const status = ref('All');
const query = ref('');
const layout = ref('grid');

const filtered = computed(() => {
    const q = query.value.trim().toLowerCase();
    return articles.filter((a) => (status.value === 'All' || a.status === status.value) && (!q || a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)));
});

const counts = computed(() => ({
    total: articles.length,
    published: articles.filter((a) => a.status === 'Published').length,
    drafts: articles.filter((a) => a.status === 'Draft').length,
    views: articles.reduce((s, a) => s + a.views, 0)
}));

const severity = (s) => ({ Published: 'success', Draft: 'secondary', Scheduled: 'info' })[s];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Content</h1>
                <p>Write, schedule and track articles for your blog and help center.</p>
            </div>
            <div class="page-actions">
                <router-link to="/apps/cms/edit"><Button label="New article" icon="pi pi-plus" /></router-link>
            </div>
        </div>

        <div class="grid stats">
            <div class="card stat md-6 xl-3">
                <span class="icon-chip tone-primary"><i class="pi pi-file" /></span>
                <div><div class="muted">Articles</div><div v-count-up class="stat-value mono">{{ counts.total }}</div></div>
            </div>
            <div class="card stat md-6 xl-3">
                <span class="icon-chip tone-green"><i class="pi pi-check-circle" /></span>
                <div><div class="muted">Published</div><div v-count-up class="stat-value mono">{{ counts.published }}</div></div>
            </div>
            <div class="card stat md-6 xl-3">
                <span class="icon-chip tone-amber"><i class="pi pi-pencil" /></span>
                <div><div class="muted">Drafts</div><div v-count-up class="stat-value mono">{{ counts.drafts }}</div></div>
            </div>
            <div class="card stat md-6 xl-3">
                <span class="icon-chip tone-sky"><i class="pi pi-eye" /></span>
                <div><div class="muted">Total views</div><div v-count-up class="stat-value mono">{{ compact(counts.views) }}</div></div>
            </div>
        </div>

        <div class="card toolbar">
            <SelectButton v-model="status" :options="['All', 'Published', 'Draft', 'Scheduled']" :allow-empty="false" class="status-buttons" />
            <div class="toolbar-right">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="query" placeholder="Search articles" aria-label="Search articles" />
                </IconField>
                <div class="view-toggle" role="group" aria-label="Layout">
                    <Button icon="pi pi-th-large" :text="layout !== 'grid'" severity="secondary" aria-label="Grid view" @click="layout = 'grid'" />
                    <Button icon="pi pi-bars" :text="layout !== 'list'" severity="secondary" aria-label="List view" @click="layout = 'list'" />
                </div>
            </div>
        </div>

        <div v-if="!filtered.length" class="card empty">
            <i class="pi pi-search" />
            <p>No articles match your filters.</p>
        </div>

        <div v-else :class="layout === 'grid' ? 'article-grid' : 'article-list'">
            <article v-for="a in filtered" :key="a.id" class="card article">
                <router-link to="/apps/cms/detail" class="cover" :style="{ '--h': a.hue }" :aria-label="a.title">
                    <span class="cover-orb" />
                    <span class="cover-cat">{{ a.category }}</span>
                </router-link>
                <div class="article-body">
                    <div class="meta">
                        <Tag :value="a.status" :severity="severity(a.status)" rounded />
                        <span class="muted small">{{ a.date }} · {{ a.read }} min read</span>
                    </div>
                    <router-link to="/apps/cms/detail" class="title">{{ a.title }}</router-link>
                    <p class="muted excerpt">{{ a.excerpt }}</p>
                    <div class="article-foot">
                        <div class="avatar-cell">
                            <span class="initials" :style="avatarStyle(a.author)">{{ initials(a.author) }}</span>
                            <span class="name small">{{ a.author }}</span>
                        </div>
                        <div class="foot-actions">
                            <span v-if="a.views" class="muted small"><i class="pi pi-eye" /> {{ compact(a.views) }}</span>
                            <router-link to="/apps/cms/edit"><Button icon="pi pi-pencil" text rounded severity="secondary" size="small" :aria-label="`Edit ${a.title}`" /></router-link>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    </div>
</template>

<style scoped>
.stats {
    margin-bottom: 1.25rem;
}

.stat {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.stat-value {
    font-size: 1.4rem;
    font-weight: 700;
}

.toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 0.85rem;
    margin-bottom: 1.25rem;
}

.status-buttons {
    flex-wrap: wrap;
}

.toolbar-right {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.view-toggle {
    display: flex;
    gap: 0.25rem;
}

.small {
    font-size: 0.8rem;
}

.article-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));
    gap: 1.25rem;
}

.article-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.article {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.article:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgb(15 23 42 / 0.08);
}

.article-list .article {
    flex-direction: row;
}

.cover {
    position: relative;
    display: block;
    height: 10.5rem;
    overflow: hidden;
    background:
        radial-gradient(circle at 80% 20%, hsl(var(--h) 85% 70% / 0.55), transparent 50%),
        linear-gradient(135deg, hsl(var(--h) 70% 55% / 0.25), hsl(calc(var(--h) + 40) 70% 50% / 0.12));
}

.article-list .cover {
    width: 15rem;
    height: auto;
    flex-shrink: 0;
}

.cover-orb {
    position: absolute;
    left: 1.25rem;
    bottom: -2.5rem;
    width: 7rem;
    height: 7rem;
    border-radius: 50%;
    border: 1.25rem solid hsl(var(--h) 70% 55% / 0.25);
}

.cover-cat {
    position: absolute;
    top: 0.85rem;
    left: 0.85rem;
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    background: var(--app-card);
    color: var(--app-text);
    font-size: 0.75rem;
    font-weight: 700;
}

.article-body {
    padding: 1.1rem 1.2rem 1.2rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
}

.meta {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
}

.title {
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.35;
    margin: 0.65rem 0 0.4rem;
}

.title:hover {
    color: var(--app-primary-text);
}

.excerpt {
    font-size: 0.9rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.article-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 1rem;
}

.article-foot .initials {
    width: 1.9rem;
    height: 1.9rem;
    font-size: 0.7rem;
}

.foot-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.empty {
    text-align: center;
    color: var(--app-muted);
    padding: 3rem 1rem;
}

.empty .pi {
    font-size: 1.75rem;
    margin-bottom: 0.5rem;
}

@media (max-width: 640px) {
    .article-list .article {
        flex-direction: column;
    }
    .article-list .cover {
        width: auto;
        height: 9rem;
    }
}
</style>
