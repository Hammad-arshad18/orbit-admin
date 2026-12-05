<script setup>
import Button from 'primevue/button';
import { team, milestones, values } from '@/data/pages';
import { initials, avatarStyle } from '@/utils/format';

const stats = [
    { value: '1,200+', label: 'Teams on Orbit' },
    { value: '30', label: 'Countries' },
    { value: '$2.4B', label: 'Sales tracked yearly' },
    { value: '99.98%', label: 'Uptime last year' }
];
</script>

<template>
    <div class="about">
        <section class="hero">
            <div class="hero-text">
                <span class="eyebrow">About Orbit</span>
                <h1>We help online stores see clearly and move faster.</h1>
                <p>Orbit started with a simple idea: the numbers that run your business should fit on one screen, update in real time, and make sense to everyone on the team.</p>
                <div class="hero-actions">
                    <router-link to="/pages/contact"><Button label="Talk to us" icon="pi pi-comments" /></router-link>
                    <Button label="Careers" severity="secondary" outlined icon="pi pi-briefcase" />
                </div>
            </div>
            <div class="hero-art" aria-hidden="true">
                <span class="ring r1" /><span class="ring r2" /><span class="ring r3" />
                <span class="core" />
            </div>
        </section>

        <section class="stats">
            <div v-for="s in stats" :key="s.label" class="stat">
                <strong class="mono">{{ s.value }}</strong>
                <span class="muted">{{ s.label }}</span>
            </div>
        </section>

        <section class="grid section">
            <div class="card xl-6 story">
                <h2>Our story</h2>
                <p class="muted">
                    In 2021, three friends running a small online shop were tired of switching between six tools to answer one question: “How are we doing today?” They built a dashboard for themselves, then for a few friends, and
                    Orbit was born.
                </p>
                <p class="muted">Today Orbit powers more than a thousand teams, from two-person studios to brands shipping worldwide. We’re still small, still independent, and still answer support emails ourselves.</p>
            </div>
            <div class="card xl-6">
                <h2>Milestones</h2>
                <ol class="milestones">
                    <li v-for="m in milestones" :key="m.year">
                        <span class="year mono">{{ m.year }}</span>
                        <div>
                            <strong>{{ m.title }}</strong>
                            <p class="muted">{{ m.text }}</p>
                        </div>
                    </li>
                </ol>
            </div>
        </section>

        <section class="section">
            <h2 class="section-title">What we value</h2>
            <div class="values">
                <div v-for="v in values" :key="v.title" class="card value">
                    <span class="icon-chip tone-primary"><i :class="v.icon" /></span>
                    <strong>{{ v.title }}</strong>
                    <p class="muted">{{ v.text }}</p>
                </div>
            </div>
        </section>

        <section class="section">
            <h2 class="section-title">Meet the team</h2>
            <div class="team">
                <div v-for="m in team" :key="m.name" class="card member">
                    <span class="avatar" :style="avatarStyle(m.name)">{{ initials(m.name) }}</span>
                    <strong>{{ m.name }}</strong>
                    <span class="role">{{ m.role }}</span>
                    <p class="muted">{{ m.bio }}</p>
                    <div class="socials">
                        <Button icon="pi pi-linkedin" text rounded severity="secondary" size="small" :aria-label="`${m.name} on LinkedIn`" />
                        <Button icon="pi pi-twitter" text rounded severity="secondary" size="small" :aria-label="`${m.name} on X`" />
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.hero {
    position: relative;
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: center;
    padding: 3rem;
    border-radius: calc(var(--radius) + 6px);
    color: #fff;
    background: radial-gradient(circle at 85% 15%, var(--p-primary-400), transparent 50%), linear-gradient(140deg, var(--p-primary-600), var(--p-primary-900));
}

.eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: rgb(255 255 255 / 0.15);
}

.hero h1 {
    font-size: clamp(1.8rem, 3.5vw, 2.6rem);
    line-height: 1.15;
    letter-spacing: -0.03em;
    margin: 1rem 0;
}

.hero p {
    opacity: 0.88;
    max-width: 36rem;
    font-size: 1.05rem;
}

.hero-actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 1.5rem;
}

.hero-actions :deep(.p-button:not(.p-button-outlined)) {
    background: #fff;
    border-color: #fff;
    color: var(--p-primary-700);
}

.hero-actions :deep(.p-button-outlined) {
    color: #fff;
    border-color: rgb(255 255 255 / 0.5);
}

.hero-art {
    position: relative;
    aspect-ratio: 1;
    max-width: 18rem;
    width: 100%;
    justify-self: center;
}

.ring {
    position: absolute;
    border: 1px solid rgb(255 255 255 / 0.3);
    border-radius: 50%;
}

.r1 { inset: 30%; }
.r2 { inset: 15%; transform: rotate(25deg) scaleY(0.6); }
.r3 { inset: 0; transform: rotate(-30deg) scaleY(0.45); }

.core {
    position: absolute;
    inset: 40%;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #fff, var(--p-primary-300));
    box-shadow: 0 0 60px rgb(255 255 255 / 0.4);
}

.stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 1.25rem 0;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    border-radius: var(--radius);
}

.stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem 1rem;
    text-align: center;
}

.stat + .stat {
    border-left: 1px solid var(--app-border);
}

.stat strong {
    font-size: 1.75rem;
    color: var(--p-primary-color);
}

.section {
    margin-top: 2rem;
}

.section-title,
.card h2 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
}

.story p + p {
    margin-top: 0.85rem;
}

.milestones {
    list-style: none;
    margin: 0;
    padding: 0;
    position: relative;
}

.milestones li {
    display: flex;
    gap: 1rem;
    padding-bottom: 1.1rem;
    position: relative;
}

.milestones li:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 1.75rem;
    top: 2rem;
    bottom: 0;
    width: 2px;
    background: var(--app-border);
}

.year {
    flex-shrink: 0;
    width: 3.5rem;
    padding: 0.3rem 0;
    text-align: center;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.85rem;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    height: fit-content;
}

.values {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1.25rem;
}

.value {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
}

.team {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
    gap: 1.25rem;
}

.member {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.25rem;
}

.avatar {
    width: 4.5rem;
    height: 4.5rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-weight: 800;
    font-size: 1.3rem;
    margin-bottom: 0.6rem;
}

.role {
    color: var(--app-primary-text);
    font-weight: 600;
    font-size: 0.85rem;
}

.member p {
    font-size: 0.88rem;
    margin-top: 0.4rem;
}

.socials {
    display: flex;
    margin-top: 0.4rem;
}

@media (max-width: 900px) {
    .hero {
        grid-template-columns: 1fr;
        padding: 2rem 1.5rem;
    }
    .hero-art {
        display: none;
    }
    .stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .stat:nth-child(3) {
        border-left: 0;
    }
    .stat:nth-child(n + 3) {
        border-top: 1px solid var(--app-border);
    }
}
</style>
