<script setup>
import Button from 'primevue/button';
import { articles } from '@/data/apps';
import { initials, avatarStyle } from '@/utils/format';

const article = articles[5];
const more = articles.filter((a) => a.id !== article.id && a.status === 'Published').slice(0, 3);

const toc = [
    { id: 'jobs', label: 'Give every color a job' },
    { id: 'tokens', label: 'Name tokens by role' },
    { id: 'contrast', label: 'Check contrast both ways' },
    { id: 'ship', label: 'Ship it gradually' }
];

const palette = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
</script>

<template>
    <div class="detail2">
        <header class="banner" :style="{ '--h': article.hue }">
            <div class="banner-inner">
                <router-link to="/apps/cms/list" class="back"><i class="pi pi-arrow-left" /> Back to content</router-link>
                <span class="kicker">{{ article.category }} · {{ article.read }} min read</span>
                <h1>{{ article.title }}</h1>
                <p>{{ article.excerpt }}</p>
                <div class="byline">
                    <span class="initials" :style="avatarStyle(article.author)">{{ initials(article.author) }}</span>
                    <div>
                        <strong>{{ article.author }}</strong>
                        <span>{{ article.date }}</span>
                    </div>
                </div>
            </div>
            <div class="swatch-strip" aria-hidden="true">
                <span v-for="s in palette" :key="s" :style="{ background: `var(--p-primary-${s})` }" />
            </div>
        </header>

        <div class="body">
            <nav class="toc card" aria-label="On this page">
                <div class="toc-title">On this page</div>
                <a v-for="t in toc" :key="t.id" :href="`#${t.id}`">{{ t.label }}</a>
                <div class="share">
                    <span class="muted small">Share</span>
                    <Button icon="pi pi-link" text rounded severity="secondary" size="small" aria-label="Copy link" />
                    <Button icon="pi pi-twitter" text rounded severity="secondary" size="small" aria-label="Share on X" />
                    <Button icon="pi pi-linkedin" text rounded severity="secondary" size="small" aria-label="Share on LinkedIn" />
                </div>
            </nav>

            <article class="prose">
                <section id="jobs">
                    <h2>Give every color a job</h2>
                    <p>
                        Before a color gets a hex code it should get a job description: “marks the primary action”, “separates surfaces”, “warns about
                        destructive changes”. Colors without a job end up used for everything, and that’s exactly when dark mode falls apart.
                    </p>
                </section>

                <div class="callout">
                    <i class="pi pi-lightbulb" />
                    <p>Switch the primary color from the palette button in the top bar. Everything on this page, including the strip above, follows it.</p>
                </div>

                <section id="tokens">
                    <h2>Name tokens by role, not by shade</h2>
                    <p>
                        <code>--surface-card</code> survives a redesign; <code>--gray-100</code> doesn’t. Role-based names let you swap the whole palette in
                        one place and keep every component readable.
                    </p>
                    <div class="token-grid">
                        <div class="token"><span class="chip" style="background: var(--p-primary-color)" /> <code>primary</code></div>
                        <div class="token"><span class="chip" style="background: var(--app-card); border: 1px solid var(--app-border)" /> <code>surface-card</code></div>
                        <div class="token"><span class="chip" style="background: var(--app-bg); border: 1px solid var(--app-border)" /> <code>surface-ground</code></div>
                        <div class="token"><span class="chip" style="background: var(--app-text)" /> <code>text-color</code></div>
                    </div>
                </section>

                <section id="contrast">
                    <h2>Check contrast both ways</h2>
                    <p>
                        A color that passes on white can fail on near-black. We test every text and icon pairing in both schemes and keep a lighter step of
                        the primary color for dark mode, so buttons and links stay readable without glowing.
                    </p>
                </section>

                <section id="ship">
                    <h2>Ship it gradually</h2>
                    <p>
                        Start with surfaces and text, then interactive states, then charts. Each step is small enough to review, and nobody has to approve a
                        three-thousand-line pull request.
                    </p>
                </section>
            </article>
        </div>

        <section class="more">
            <h3>Keep reading</h3>
            <div class="more-grid">
                <router-link v-for="a in more" :key="a.id" to="/apps/cms/detail" class="card more-card">
                    <span class="more-cover" :style="{ '--h': a.hue }" />
                    <span class="muted small">{{ a.category }}</span>
                    <strong>{{ a.title }}</strong>
                </router-link>
            </div>
        </section>
    </div>
</template>

<style scoped>
.banner {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius);
    color: #fff;
    background:
        radial-gradient(circle at 90% 0%, hsl(var(--h) 90% 75% / 0.45), transparent 45%),
        linear-gradient(120deg, var(--p-primary-700), var(--p-primary-950));
}

.banner-inner {
    max-width: 52rem;
    padding: 2rem 2.5rem 3rem;
}

.back {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    opacity: 0.85;
}

.back:hover {
    opacity: 1;
}

.kicker {
    display: block;
    margin-top: 2rem;
    font-size: 0.8rem;
    font-weight: 700;
    opacity: 0.8;
}

h1 {
    font-size: clamp(1.6rem, 3.5vw, 2.6rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
    margin: 0.5rem 0 0.75rem;
}

.banner p {
    font-size: 1.1rem;
    opacity: 0.85;
}

.byline {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1.75rem;
}

.byline .initials {
    background: rgb(255 255 255 / 0.2) !important;
    color: #fff !important;
}

.byline div {
    display: flex;
    flex-direction: column;
    font-size: 0.9rem;
}

.byline span {
    opacity: 0.8;
}

.swatch-strip {
    display: flex;
    height: 0.6rem;
}

.swatch-strip span {
    flex: 1;
}

.body {
    display: grid;
    grid-template-columns: 15rem minmax(0, 1fr);
    gap: 2.5rem;
    margin-top: 2rem;
    align-items: start;
}

.toc {
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding: 1rem;
}

.toc-title {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--app-muted);
    margin-bottom: 0.5rem;
}

.toc a {
    padding: 0.45rem 0.65rem;
    border-radius: 8px;
    font-weight: 500;
    font-size: 0.9rem;
}

.toc a:hover {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.share {
    display: flex;
    align-items: center;
    gap: 0.1rem;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--app-border);
}

.share .muted {
    margin-right: auto;
}

.small {
    font-size: 0.8rem;
}

.prose {
    max-width: 46rem;
    font-size: 1.05rem;
    line-height: 1.8;
}

.prose section {
    scroll-margin-top: calc(var(--topbar-h) + 1rem);
}

.prose h2 {
    font-size: 1.45rem;
    letter-spacing: -0.01em;
    margin: 0 0 0.6rem;
}

.prose section + section,
.callout + section {
    margin-top: 2rem;
}

code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.88em;
    padding: 0.1rem 0.4rem;
    border-radius: 6px;
    background: var(--app-hover);
}

.callout {
    display: flex;
    gap: 0.9rem;
    margin: 1.75rem 0;
    padding: 1.1rem 1.25rem;
    border-radius: var(--radius-sm);
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 500;
}

.callout .pi {
    font-size: 1.2rem;
    margin-top: 0.3rem;
}

.token-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
    gap: 0.75rem;
    margin-top: 1rem;
}

.token {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    font-size: 0.9rem;
}

.chip {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 6px;
    flex-shrink: 0;
}

.more {
    margin-top: 3rem;
}

.more h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
}

.more-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: 1.25rem;
}

.more-card {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    transition: border-color 0.15s;
}

.more-card:hover {
    border-color: var(--p-primary-color);
}

.more-cover {
    height: 6rem;
    border-radius: var(--radius-sm);
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, hsl(var(--h) 70% 60% / 0.5), hsl(var(--h) 70% 45% / 0.15));
}

@media (max-width: 991px) {
    .body {
        grid-template-columns: 1fr;
        gap: 1.25rem;
    }
    .toc {
        position: static;
    }
}

@media (max-width: 640px) {
    .banner-inner {
        padding: 1.25rem 1.25rem 2rem;
    }
}
</style>
