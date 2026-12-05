<script setup>
import { ref } from 'vue';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import Textarea from 'primevue/textarea';
import { useToast } from 'primevue/usetoast';
import { articles, comments as seedComments } from '@/data/apps';
import { initials, avatarStyle, compact } from '@/utils/format';

const toast = useToast();
const article = articles[0];
const related = articles.slice(1, 4);
const liked = ref(false);
const comments = ref([...seedComments]);
const draft = ref('');

const postComment = () => {
    if (!draft.value.trim()) return;
    comments.value.unshift({ name: 'Alex Morgan', time: 'Just now', text: draft.value.trim() });
    draft.value = '';
    toast.add({ severity: 'success', summary: 'Comment posted', life: 2000 });
};
</script>

<template>
    <div class="detail">
        <router-link to="/apps/cms/list" class="back muted"><i class="pi pi-arrow-left" /> All articles</router-link>

        <div class="layout">
            <article class="card post">
                <div class="hero" :style="{ '--h': article.hue }">
                    <span class="hero-ring" />
                    <span class="hero-ring two" />
                </div>
                <div class="post-body">
                    <div class="meta">
                        <Tag :value="article.category" rounded />
                        <span class="muted small">{{ article.date }} · {{ article.read }} min read · {{ compact(article.views) }} views</span>
                    </div>
                    <h1>{{ article.title }}</h1>
                    <div class="author avatar-cell">
                        <span class="initials" :style="avatarStyle(article.author)">{{ initials(article.author) }}</span>
                        <div>
                            <div class="name">{{ article.author }}</div>
                            <div class="sub">Head of Operations</div>
                        </div>
                        <div class="post-actions">
                            <Button :icon="liked ? 'pi pi-heart-fill' : 'pi pi-heart'" :label="liked ? '249' : '248'" text :severity="liked ? 'danger' : 'secondary'" aria-label="Like" @click="liked = !liked" />
                            <Button icon="pi pi-share-alt" text severity="secondary" aria-label="Share" />
                            <router-link to="/apps/cms/edit"><Button icon="pi pi-pencil" label="Edit" outlined severity="secondary" size="small" /></router-link>
                        </div>
                    </div>

                    <div class="prose">
                        <p class="lead">{{ article.excerpt }}</p>
                        <p>
                            Every dashboard starts lean. Then a stakeholder asks for one more chart, a quarterly review adds three KPIs, and a year later the
                            screen looks like a cockpit. We decided to measure what people actually used: which widgets got hovered, filtered or exported, and
                            which were scrolled past.
                        </p>
                        <h2>Start with the decisions, not the data</h2>
                        <p>
                            For each team we asked a simple question: what do you decide on a typical Monday? Revenue owners wanted to know if they were on
                            track. Support leads wanted to know where the queue was piling up. Neither needed twelve line charts to answer that.
                        </p>
                        <blockquote>“If a number doesn’t change what you do next, it belongs in a report, not on a dashboard.”</blockquote>
                        <h2>What we removed</h2>
                        <ul>
                            <li>Vanity totals that only ever went up, like lifetime signups.</li>
                            <li>Duplicate charts showing the same metric at different zoom levels.</li>
                            <li>Decorative gauges that took up a whole row for one percentage.</li>
                        </ul>
                        <h2>What we kept, and made better</h2>
                        <p>
                            Four headline numbers with a clear comparison period, one trend chart per question, and a short list of things that need attention
                            today. The result: 40% fewer widgets and a page that loads twice as fast.
                        </p>
                    </div>

                    <div class="tags">
                        <span v-for="t in article.tags" :key="t" class="tag-pill">#{{ t }}</span>
                    </div>
                </div>
            </article>

            <aside class="side">
                <div class="card">
                    <div class="card-title side-title">About the author</div>
                    <div class="author-card">
                        <span class="initials big" :style="avatarStyle(article.author)">{{ initials(article.author) }}</span>
                        <strong>{{ article.author }}</strong>
                        <span class="muted small">Writes about operations, data and calm software.</span>
                        <Button label="Follow" icon="pi pi-user-plus" size="small" outlined />
                    </div>
                </div>
                <div class="card">
                    <div class="card-title side-title">Related</div>
                    <ul class="related">
                        <li v-for="r in related" :key="r.id">
                            <span class="thumb" :style="{ '--h': r.hue }" />
                            <div>
                                <router-link to="/apps/cms/detail-2" class="related-title">{{ r.title }}</router-link>
                                <div class="muted small">{{ r.read }} min read</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </aside>
        </div>

        <section class="card comments">
            <div class="card-header">
                <div class="card-title">Comments ({{ comments.length }})</div>
            </div>
            <form class="comment-form" @submit.prevent="postComment">
                <span class="initials" :style="avatarStyle('Alex Morgan')">AM</span>
                <Textarea v-model="draft" rows="2" auto-resize placeholder="Add a comment…" aria-label="Comment" fluid />
                <Button type="submit" label="Post" :disabled="!draft.trim()" />
            </form>
            <ul class="comment-list">
                <li v-for="(c, i) in comments" :key="i">
                    <span class="initials" :style="avatarStyle(c.name)">{{ initials(c.name) }}</span>
                    <div>
                        <div><strong>{{ c.name }}</strong> <span class="muted small">· {{ c.time }}</span></div>
                        <p>{{ c.text }}</p>
                    </div>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped>
.back {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
}

.back:hover {
    color: var(--app-primary-text);
}

.layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 20rem;
    gap: 1.25rem;
    align-items: start;
}

.post {
    padding: 0;
    overflow: hidden;
}

.hero {
    position: relative;
    height: 15rem;
    overflow: hidden;
    background:
        radial-gradient(circle at 75% 25%, hsl(var(--h) 85% 70% / 0.6), transparent 45%),
        linear-gradient(135deg, var(--p-primary-600), var(--p-primary-900));
}

.hero-ring {
    position: absolute;
    right: 10%;
    top: 50%;
    width: 18rem;
    height: 18rem;
    border-radius: 50%;
    border: 1px solid rgb(255 255 255 / 0.25);
    transform: translateY(-50%);
}

.hero-ring.two {
    width: 28rem;
    height: 28rem;
    right: 2%;
}

.post-body {
    padding: 1.75rem 2rem 2rem;
}

.meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.small {
    font-size: 0.82rem;
}

h1 {
    font-size: 2rem;
    line-height: 1.2;
    letter-spacing: -0.02em;
    margin: 0.85rem 0 1.25rem;
}

.author {
    flex-wrap: wrap;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--app-border);
}

.post-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.prose {
    max-width: 44rem;
    font-size: 1.05rem;
    line-height: 1.75;
    padding-top: 1.5rem;
}

.prose p {
    margin-bottom: 1.1rem;
}

.prose .lead {
    font-size: 1.2rem;
    color: var(--app-muted);
}

.prose h2 {
    font-size: 1.3rem;
    margin: 1.75rem 0 0.6rem;
}

.prose ul {
    padding-left: 1.25rem;
    margin: 0 0 1.1rem;
}

.prose li {
    margin-bottom: 0.4rem;
}

blockquote {
    margin: 1.5rem 0;
    padding: 1rem 1.25rem;
    border-left: 4px solid var(--p-primary-color);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    background: var(--app-primary-soft);
    font-size: 1.1rem;
    font-weight: 600;
}

.tags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 1rem;
}

.tag-pill {
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    background: var(--app-hover);
    font-size: 0.85rem;
    font-weight: 600;
}

.side {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
}

.side-title {
    margin-bottom: 1rem;
}

.author-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.5rem;
}

.initials.big {
    width: 4rem;
    height: 4rem;
    font-size: 1.2rem;
}

.related {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.related li {
    display: flex;
    gap: 0.75rem;
}

.thumb {
    width: 3.5rem;
    height: 3.5rem;
    flex-shrink: 0;
    border-radius: 10px;
    background: linear-gradient(135deg, hsl(var(--h) 70% 60% / 0.55), hsl(var(--h) 70% 45% / 0.2));
}

.related-title {
    font-weight: 600;
    font-size: 0.9rem;
    line-height: 1.35;
}

.related-title:hover {
    color: var(--app-primary-text);
}

.comments {
    margin-top: 1.25rem;
    max-width: calc(100% - 21.25rem);
}

.comment-form {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
    margin-bottom: 1.5rem;
}

.comment-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.comment-list li {
    display: flex;
    gap: 0.75rem;
}

.comment-list p {
    margin-top: 0.25rem;
}

@media (max-width: 1100px) {
    .layout {
        grid-template-columns: 1fr;
    }
    .side {
        position: static;
    }
    .comments {
        max-width: none;
    }
}

@media (max-width: 640px) {
    .post-body {
        padding: 1.25rem;
    }
    h1 {
        font-size: 1.5rem;
    }
    .hero {
        height: 10rem;
    }
    .post-actions {
        margin-left: 0;
        width: 100%;
    }
    .comment-form {
        flex-wrap: wrap;
    }
    .comment-form .initials {
        display: none;
    }
}
</style>
