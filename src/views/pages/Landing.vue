<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import InputText from 'primevue/inputtext';
import AppLogo from '@/layout/AppLogo.vue';
import { useLayout } from '@/layout/composables/layout';
import { features, plans, testimonials, logos, faqs } from '@/data/pages';
import { initials, avatarStyle } from '@/utils/format';

const { layoutConfig, toggleDarkMode } = useLayout();

const nav = [
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'testimonials', label: 'Customers' },
    { id: 'faq', label: 'FAQ' }
];
const mobileOpen = ref(false);
const scrolled = ref(false);
const billing = ref('Monthly');
const email = ref('');
const subscribed = ref(false);

// Buttons + scrollIntoView instead of #hash links, so the router doesn't reset the scroll.
const go = (id) => {
    mobileOpen.value = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const onScroll = () => (scrolled.value = window.scrollY > 8);
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));

const stats = [
    { value: '1,200+', label: 'teams run on Orbit' },
    { value: '$2.4B', label: 'in sales tracked each year' },
    { value: '38%', label: 'less time spent on reporting' },
    { value: '4.9/5', label: 'average customer rating' }
];
const landingFaq = faqs.flatMap((g) => g.items).slice(0, 5);
const bars = [38, 52, 44, 66, 58, 74, 69, 88, 80, 96];

// Demo only.
const subscribe = () => {
    if (/^\S+@\S+\.\S+$/.test(email.value)) subscribed.value = true;
};
</script>

<template>
    <div class="landing">
        <!-- Nav -->
        <header class="l-nav" :class="{ scrolled }">
            <div class="l-container l-nav-row">
                <router-link to="/landing" class="l-brand">
                    <AppLogo />
                    <span>Orbit</span>
                </router-link>
                <nav class="l-links" aria-label="Sections">
                    <button v-for="n in nav" :key="n.id" type="button" @click="go(n.id)">{{ n.label }}</button>
                </nav>
                <div class="l-nav-actions">
                    <Button
                        :icon="layoutConfig.darkMode ? 'pi pi-sun' : 'pi pi-moon'"
                        text
                        rounded
                        severity="secondary"
                        :aria-label="layoutConfig.darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
                        @click="toggleDarkMode"
                    />
                    <router-link to="/auth/login" class="hide-sm"><Button label="Sign in" text severity="secondary" /></router-link>
                    <router-link to="/auth/register" class="hide-sm"><Button label="Get started" /></router-link>
                    <Button class="l-burger" :icon="mobileOpen ? 'pi pi-times' : 'pi pi-bars'" text rounded severity="secondary" :aria-expanded="mobileOpen" aria-label="Open menu" @click="mobileOpen = !mobileOpen" />
                </div>
            </div>
            <transition name="drop">
                <div v-if="mobileOpen" class="l-mobile">
                    <button v-for="n in nav" :key="n.id" type="button" @click="go(n.id)">{{ n.label }}</button>
                    <div class="l-mobile-actions">
                        <router-link to="/auth/login"><Button label="Sign in" severity="secondary" outlined fluid /></router-link>
                        <router-link to="/auth/register"><Button label="Get started" fluid /></router-link>
                    </div>
                </div>
            </transition>
        </header>

        <!-- Hero -->
        <section class="l-hero">
            <div class="l-hero-glow" aria-hidden="true" />
            <div class="l-container l-hero-grid">
                <div class="l-hero-copy">
                    <span class="l-pill"><span class="l-pill-tag">New</span> Orbit 2.0 is here — apps, themes and more <i class="pi pi-arrow-right" /></span>
                    <h1>Run your whole store from <span class="l-grad">one calm dashboard</span>.</h1>
                    <p>Orbit brings orders, customers, inventory and reports together, updates them in real time, and looks good doing it.</p>
                    <div class="l-hero-cta">
                        <router-link to="/auth/register"><Button label="Start free trial" icon="pi pi-arrow-right" icon-pos="right" size="large" /></router-link>
                        <router-link to="/"><Button label="View live demo" icon="pi pi-play" severity="secondary" outlined size="large" /></router-link>
                    </div>
                    <div class="l-trust">
                        <div class="l-avatars">
                            <span v-for="t in testimonials" :key="t.name" :style="avatarStyle(t.name)">{{ initials(t.name) }}</span>
                        </div>
                        <span class="muted"><strong>4.9/5</strong> from 600+ reviews · no card required</span>
                    </div>
                </div>

                <div class="l-mock" aria-hidden="true">
                    <div class="l-mock-bar"><span /><span /><span /></div>
                    <div class="l-mock-body">
                        <div class="l-mock-side">
                            <i v-for="n in 6" :key="n" :class="{ on: n === 1 }" />
                        </div>
                        <div class="l-mock-main">
                            <div class="l-mock-kpis">
                                <div v-for="(k, i) in ['$98.4k', '1,284', '342']" :key="k">
                                    <small>{{ ['Revenue', 'Orders', 'Customers'][i] }}</small>
                                    <strong>{{ k }}</strong>
                                </div>
                            </div>
                            <div class="l-mock-chart">
                                <span v-for="(b, i) in bars" :key="i" :style="{ height: b + '%' }" />
                            </div>
                            <div class="l-mock-rows">
                                <div v-for="n in 3" :key="n"><i /><b /><em /></div>
                            </div>
                        </div>
                    </div>
                    <div class="l-float l-float-a"><i class="pi pi-arrow-up" /> Revenue +12.4%</div>
                    <div class="l-float l-float-b"><i class="pi pi-check-circle" /> Order #48210 shipped</div>
                </div>
            </div>

            <div class="l-container l-logos">
                <span class="muted">Trusted by fast-growing teams</span>
                <div>
                    <span v-for="l in logos" :key="l" class="l-logo"><i class="pi pi-circle-fill" />{{ l }}</span>
                </div>
            </div>
        </section>

        <!-- Features -->
        <section id="features" class="l-section">
            <div class="l-container">
                <div class="l-head">
                    <span class="l-eyebrow">Features</span>
                    <h2>Everything you need to run the day</h2>
                    <p class="muted">Built for operators, not analysts. Every screen answers a question in seconds.</p>
                </div>
                <div class="l-features">
                    <article v-for="f in features" :key="f.title" class="l-feature">
                        <span class="icon-chip tone-primary"><i :class="f.icon" /></span>
                        <h3>{{ f.title }}</h3>
                        <p class="muted">{{ f.text }}</p>
                    </article>
                </div>
            </div>
        </section>

        <!-- Stats -->
        <section class="l-stats-band">
            <div class="l-container l-stats">
                <div v-for="s in stats" :key="s.label">
                    <strong class="mono">{{ s.value }}</strong>
                    <span>{{ s.label }}</span>
                </div>
            </div>
        </section>

        <!-- Pricing -->
        <section id="pricing" class="l-section">
            <div class="l-container">
                <div class="l-head">
                    <span class="l-eyebrow">Pricing</span>
                    <h2>Simple plans that grow with you</h2>
                    <p class="muted">Start free. Upgrade when your team does. Cancel any time.</p>
                    <div class="l-billing">
                        <SelectButton v-model="billing" :options="['Monthly', 'Yearly']" :allow-empty="false" aria-label="Billing period" />
                        <span class="l-save">Save 20% yearly</span>
                    </div>
                </div>
                <div class="l-plans">
                    <article v-for="p in plans" :key="p.name" class="l-plan" :class="{ featured: p.featured }">
                        <span v-if="p.featured" class="l-plan-badge">Most popular</span>
                        <h3>{{ p.name }}</h3>
                        <p class="muted">{{ p.desc }}</p>
                        <div class="l-price">
                            <strong class="mono">${{ billing === 'Monthly' ? p.monthly : p.yearly }}</strong>
                            <span class="muted">/ month{{ billing === 'Yearly' && p.yearly ? ', billed yearly' : '' }}</span>
                        </div>
                        <router-link :to="p.name === 'Scale' ? '/pages/contact' : '/auth/register'">
                            <Button :label="p.cta" fluid :severity="p.featured ? undefined : 'secondary'" :outlined="!p.featured" />
                        </router-link>
                        <ul>
                            <li v-for="f in p.features" :key="f"><i class="pi pi-check" /> {{ f }}</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section id="testimonials" class="l-section l-alt">
            <div class="l-container">
                <div class="l-head">
                    <span class="l-eyebrow">Customers</span>
                    <h2>Teams love working in Orbit</h2>
                </div>
                <div class="l-quotes">
                    <figure v-for="t in testimonials" :key="t.name" class="l-quote">
                        <div class="l-stars" aria-label="5 out of 5 stars"><i v-for="n in 5" :key="n" class="pi pi-star-fill" /></div>
                        <blockquote>“{{ t.text }}”</blockquote>
                        <figcaption class="avatar-cell">
                            <span class="initials" :style="avatarStyle(t.name)">{{ initials(t.name) }}</span>
                            <div>
                                <div class="name">{{ t.name }}</div>
                                <div class="sub">{{ t.role }}</div>
                            </div>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>

        <!-- FAQ -->
        <section id="faq" class="l-section">
            <div class="l-container l-faq">
                <div class="l-head left">
                    <span class="l-eyebrow">FAQ</span>
                    <h2>Questions, answered</h2>
                    <p class="muted">Can’t find what you need? <router-link to="/pages/contact" class="l-link">Talk to our team</router-link>.</p>
                </div>
                <Accordion :value="0" class="l-acc">
                    <AccordionPanel v-for="(f, i) in landingFaq" :key="f.q" :value="i">
                        <AccordionHeader>{{ f.q }}</AccordionHeader>
                        <AccordionContent><p class="muted">{{ f.a }}</p></AccordionContent>
                    </AccordionPanel>
                </Accordion>
            </div>
        </section>

        <!-- CTA -->
        <section class="l-container">
            <div class="l-cta">
                <div class="l-cta-rings" aria-hidden="true"><span /><span /></div>
                <h2>Ready to see your store clearly?</h2>
                <p>Start a 14-day trial in under a minute. No credit card needed.</p>
                <div class="l-cta-actions">
                    <router-link to="/auth/register"><Button label="Start free trial" size="large" class="l-cta-primary" /></router-link>
                    <router-link to="/pages/contact"><Button label="Book a demo" size="large" outlined class="l-cta-ghost" /></router-link>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="l-footer">
            <div class="l-container l-footer-grid">
                <div class="l-footer-brand">
                    <router-link to="/landing" class="l-brand">
                        <AppLogo />
                        <span>Orbit</span>
                    </router-link>
                    <p class="muted">The calm admin workspace for online stores.</p>
                    <form v-if="!subscribed" class="l-sub" @submit.prevent="subscribe">
                        <InputText v-model="email" type="email" placeholder="you@company.com" aria-label="Email for newsletter" />
                        <Button type="submit" label="Subscribe" />
                    </form>
                    <p v-else class="l-subbed"><i class="pi pi-check-circle" /> Thanks! You’re on the list.</p>
                </div>
                <div>
                    <h4>Product</h4>
                    <button type="button" @click="go('features')">Features</button>
                    <button type="button" @click="go('pricing')">Pricing</button>
                    <router-link to="/">Live demo</router-link>
                    <router-link to="/docs">Documentation</router-link>
                </div>
                <div>
                    <h4>Company</h4>
                    <router-link to="/pages/about">About</router-link>
                    <router-link to="/pages/contact">Contact</router-link>
                    <router-link to="/pages/help">Help center</router-link>
                    <router-link to="/pages/faq">FAQ</router-link>
                </div>
                <div>
                    <h4>Account</h4>
                    <router-link to="/auth/login">Sign in</router-link>
                    <router-link to="/auth/register">Create account</router-link>
                    <router-link to="/auth/forgot-password">Reset password</router-link>
                </div>
            </div>
            <div class="l-container l-footer-bottom">
                <span class="muted">© 2026 Orbit Labs. All rights reserved.</span>
                <div class="l-social">
                    <Button icon="pi pi-twitter" text rounded severity="secondary" aria-label="Orbit on X" />
                    <Button icon="pi pi-github" text rounded severity="secondary" aria-label="Orbit on GitHub" />
                    <Button icon="pi pi-linkedin" text rounded severity="secondary" aria-label="Orbit on LinkedIn" />
                </div>
            </div>
        </footer>
    </div>
</template>

<style scoped>
.landing {
    background: var(--app-card);
    color: var(--app-text);
    overflow-x: hidden;
}

.l-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

/* Nav */
.l-nav {
    position: sticky;
    top: 0;
    z-index: 50;
    transition: background 0.2s, border-color 0.2s;
    border-bottom: 1px solid transparent;
}

.l-nav.scrolled {
    background: color-mix(in srgb, var(--app-card) 85%, transparent);
    backdrop-filter: saturate(160%) blur(10px);
    border-color: var(--app-border);
}

.l-nav-row {
    height: 4.25rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.l-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: -0.02em;
}

.l-brand :deep(.app-logo) {
    width: 2rem;
    height: 2rem;
}

.l-links {
    display: flex;
    gap: 0.25rem;
    margin-left: 1rem;
}

.l-links button,
.l-mobile > button,
.l-footer-grid button {
    border: 0;
    background: transparent;
    font: inherit;
    color: var(--app-muted);
    cursor: pointer;
}

.l-links button {
    padding: 0.5rem 0.85rem;
    border-radius: 999px;
    font-weight: 500;
}

.l-links button:hover {
    color: var(--app-text);
    background: var(--app-hover);
}

.l-nav-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.35rem;
}

.l-burger {
    display: none !important;
}

.l-mobile {
    display: flex;
    flex-direction: column;
    padding: 0.5rem 1.5rem 1.25rem;
    background: var(--app-card);
    border-bottom: 1px solid var(--app-border);
}

.l-mobile > button {
    text-align: left;
    padding: 0.85rem 0;
    font-weight: 600;
    color: var(--app-text);
    border-bottom: 1px solid var(--app-border);
}

.l-mobile-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    margin-top: 1rem;
}

.drop-enter-active,
.drop-leave-active {
    transition: opacity 0.18s, transform 0.18s;
}

.drop-enter-from,
.drop-leave-to {
    opacity: 0;
    transform: translateY(-6px);
}

/* Hero */
.l-hero {
    position: relative;
    padding: 4rem 0 3rem;
}

.l-hero-glow {
    position: absolute;
    inset: -10rem 0 auto;
    height: 40rem;
    background: radial-gradient(ellipse at 60% 30%, color-mix(in srgb, var(--p-primary-400) 28%, transparent), transparent 60%),
        radial-gradient(ellipse at 15% 10%, color-mix(in srgb, var(--p-primary-200) 30%, transparent), transparent 50%);
    pointer-events: none;
}

.l-hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 3rem;
    align-items: center;
}

.l-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0.85rem 0.3rem 0.3rem;
    border-radius: 999px;
    border: 1px solid var(--app-border);
    background: var(--app-card);
    font-size: 0.85rem;
    font-weight: 500;
}

.l-pill .pi {
    font-size: 0.7rem;
}

.l-pill-tag {
    padding: 0.1rem 0.6rem;
    border-radius: 999px;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    font-weight: 700;
    font-size: 0.75rem;
}

.l-hero h1 {
    font-size: clamp(2.2rem, 5vw, 3.6rem);
    line-height: 1.08;
    letter-spacing: -0.04em;
    font-weight: 800;
    margin: 1.25rem 0 1rem;
}

.l-grad {
    background: linear-gradient(120deg, var(--p-primary-500), var(--p-primary-300));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.l-hero-copy > p {
    font-size: 1.15rem;
    color: var(--app-muted);
    max-width: 34rem;
}

.l-hero-cta {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 2rem;
}

.l-trust {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin-top: 1.75rem;
    font-size: 0.9rem;
    flex-wrap: wrap;
}

.l-avatars {
    display: flex;
}

.l-avatars span {
    width: 2.1rem;
    height: 2.1rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 0.72rem;
    font-weight: 700;
    border: 2px solid var(--app-card);
    margin-left: -0.5rem;
}

.l-avatars span:first-child {
    margin-left: 0;
}

/* Product mockup */
.l-mock {
    position: relative;
    border-radius: 18px;
    border: 1px solid var(--app-border);
    background: var(--app-bg);
    box-shadow: 0 30px 80px color-mix(in srgb, var(--p-primary-700) 22%, transparent), 0 2px 6px rgb(15 23 42 / 0.06);
    transform: perspective(1400px) rotateY(-6deg) rotateX(3deg);
}

.l-mock-bar {
    display: flex;
    gap: 0.4rem;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--app-border);
}

.l-mock-bar span {
    width: 0.65rem;
    height: 0.65rem;
    border-radius: 50%;
    background: var(--app-border);
}

.l-mock-body {
    display: flex;
    min-height: 19rem;
}

.l-mock-side {
    width: 3.25rem;
    padding: 0.85rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.7rem;
    border-right: 1px solid var(--app-border);
    background: var(--app-card);
    border-bottom-left-radius: 18px;
}

.l-mock-side i {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 7px;
    background: var(--app-hover);
}

.l-mock-side i.on {
    background: var(--p-primary-color);
}

.l-mock-main {
    flex: 1;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    min-width: 0;
}

.l-mock-kpis {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
}

.l-mock-kpis div {
    padding: 0.7rem;
    border-radius: 10px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    display: flex;
    flex-direction: column;
}

.l-mock-kpis small {
    color: var(--app-muted);
    font-size: 0.7rem;
}

.l-mock-kpis strong {
    font-size: 1.05rem;
}

.l-mock-chart {
    flex: 1;
    min-height: 7rem;
    display: flex;
    align-items: flex-end;
    gap: 0.4rem;
    padding: 0.85rem;
    border-radius: 10px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
}

.l-mock-chart span {
    flex: 1;
    border-radius: 5px 5px 2px 2px;
    background: linear-gradient(to top, var(--p-primary-color), var(--p-primary-300));
    opacity: 0.9;
}

.l-mock-rows {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.l-mock-rows div {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.5rem 0.65rem;
    border-radius: 8px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
}

.l-mock-rows i {
    width: 1.2rem;
    height: 1.2rem;
    border-radius: 50%;
    background: var(--app-primary-soft);
}

.l-mock-rows b {
    flex: 1;
    height: 0.45rem;
    border-radius: 4px;
    background: var(--app-hover);
}

.l-mock-rows em {
    width: 2.5rem;
    height: 0.45rem;
    border-radius: 4px;
    background: color-mix(in srgb, var(--p-green-500) 40%, transparent);
}

.l-float {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 0.9rem;
    border-radius: 12px;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    box-shadow: 0 12px 30px rgb(15 23 42 / 0.12);
    font-size: 0.82rem;
    font-weight: 600;
    white-space: nowrap;
    animation: bob 5s ease-in-out infinite;
}

.l-float-a {
    top: 18%;
    left: -2rem;
}

.l-float-a .pi {
    color: var(--p-green-500);
}

.l-float-b {
    bottom: 10%;
    right: -1.5rem;
    animation-delay: -2.5s;
}

.l-float-b .pi {
    color: var(--p-primary-color);
}

@keyframes bob {
    50% {
        transform: translateY(-8px);
    }
}

.l-logos {
    position: relative;
    margin-top: 4rem;
    text-align: center;
    font-size: 0.85rem;
}

.l-logos > div {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem 2.5rem;
    margin-top: 1rem;
}

.l-logo {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--app-muted);
    opacity: 0.75;
}

.l-logo .pi {
    font-size: 0.6rem;
    color: var(--p-primary-color);
}

/* Sections */
.l-section {
    padding: 5rem 0;
}

.l-alt {
    background: var(--app-bg);
}

.l-head {
    text-align: center;
    max-width: 40rem;
    margin: 0 auto 3rem;
}

.l-head.left {
    text-align: left;
    margin: 0;
}

.l-eyebrow {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--app-primary-text);
}

.l-head h2 {
    font-size: clamp(1.75rem, 3.5vw, 2.5rem);
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0.5rem 0 0.75rem;
}

.l-head p {
    font-size: 1.05rem;
}

.l-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
}

.l-feature {
    padding: 1.75rem;
    border-radius: var(--radius);
    border: 1px solid var(--app-border);
    background: var(--app-card);
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.l-feature:hover {
    transform: translateY(-3px);
    border-color: color-mix(in srgb, var(--p-primary-color) 50%, var(--app-border));
    box-shadow: 0 16px 40px color-mix(in srgb, var(--p-primary-700) 10%, transparent);
}

.l-feature h3 {
    font-size: 1.1rem;
    margin: 1rem 0 0.4rem;
}

.l-stats-band {
    padding: 3rem 0;
    color: #fff;
    background: radial-gradient(circle at 85% 0%, var(--p-primary-400), transparent 50%), linear-gradient(120deg, var(--p-primary-700), var(--p-primary-900));
}

.l-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    text-align: center;
}

.l-stats div {
    display: flex;
    flex-direction: column;
}

.l-stats strong {
    font-size: clamp(1.8rem, 3.5vw, 2.5rem);
    font-weight: 800;
    letter-spacing: -0.03em;
}

.l-stats span {
    opacity: 0.8;
}

/* Pricing */
.l-billing {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
    flex-wrap: wrap;
}

.l-save {
    font-size: 0.8rem;
    font-weight: 700;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--p-green-500) 14%, transparent);
    color: var(--p-green-600);
}

.app-dark .l-save {
    color: var(--p-green-400);
}

.l-plans {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
    align-items: stretch;
}

.l-plan {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 2rem;
    border-radius: calc(var(--radius) + 4px);
    border: 1px solid var(--app-border);
    background: var(--app-card);
}

.l-plan.featured {
    border: 2px solid var(--p-primary-color);
    box-shadow: 0 24px 60px color-mix(in srgb, var(--p-primary-700) 18%, transparent);
}

.l-plan-badge {
    position: absolute;
    top: -0.8rem;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.2rem 0.85rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    white-space: nowrap;
}

.l-plan h3 {
    font-size: 1.2rem;
}

.l-price {
    display: flex;
    align-items: baseline;
    gap: 0.35rem;
    flex-wrap: wrap;
    margin: 0.5rem 0;
}

.l-price strong {
    font-size: 2.75rem;
    font-weight: 800;
    letter-spacing: -0.03em;
}

.l-plan ul {
    list-style: none;
    margin: 0.75rem 0 0;
    padding: 1rem 0 0;
    border-top: 1px solid var(--app-border);
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
}

.l-plan li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.l-plan li .pi {
    font-size: 0.75rem;
    width: 1.3rem;
    height: 1.3rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

/* Testimonials */
.l-quotes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
}

.l-quote {
    margin: 0;
    padding: 1.75rem;
    border-radius: var(--radius);
    background: var(--app-card);
    border: 1px solid var(--app-border);
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.l-stars {
    display: flex;
    gap: 0.2rem;
    color: #f59e0b;
}

.l-stars .pi {
    font-size: 0.9rem;
}

.l-quote blockquote {
    margin: 0;
    font-size: 1.02rem;
    line-height: 1.65;
    flex: 1;
}

/* FAQ */
.l-faq {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 3rem;
}

.l-link {
    color: var(--app-primary-text);
    font-weight: 600;
}

.l-acc :deep(.p-accordionheader),
.l-acc :deep(.p-accordioncontent-content) {
    background: transparent;
}

.l-acc :deep(.p-accordionheader) {
    font-weight: 600;
    font-size: 1.02rem;
    padding: 1.15rem 0.25rem;
}

/* CTA */
.l-cta {
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 4rem 1.5rem;
    border-radius: 24px;
    color: #fff;
    background: radial-gradient(circle at 20% 0%, var(--p-primary-400), transparent 50%), linear-gradient(135deg, var(--p-primary-600), var(--p-primary-900));
}

.l-cta-rings span {
    position: absolute;
    border: 1px solid rgb(255 255 255 / 0.18);
    border-radius: 50%;
    aspect-ratio: 1;
}

.l-cta-rings span:first-child {
    width: 28rem;
    right: -8rem;
    top: -10rem;
}

.l-cta-rings span:last-child {
    width: 18rem;
    left: -6rem;
    bottom: -9rem;
}

.l-cta h2 {
    position: relative;
    font-size: clamp(1.7rem, 3.5vw, 2.4rem);
    letter-spacing: -0.03em;
}

.l-cta p {
    position: relative;
    opacity: 0.85;
    margin-top: 0.6rem;
    font-size: 1.05rem;
}

.l-cta-actions {
    position: relative;
    display: flex;
    justify-content: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 1.75rem;
}

.l-cta-actions :deep(.l-cta-primary) {
    background: #fff;
    border-color: #fff;
    color: var(--p-primary-700);
}

.l-cta-actions :deep(.l-cta-ghost) {
    color: #fff;
    border-color: rgb(255 255 255 / 0.5);
}

.l-cta-actions :deep(.l-cta-ghost:hover) {
    background: rgb(255 255 255 / 0.1);
}

/* Footer */
.l-footer {
    margin-top: 5rem;
    border-top: 1px solid var(--app-border);
    padding-top: 3.5rem;
}

.l-footer-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) repeat(3, minmax(0, 1fr));
    gap: 2rem;
}

.l-footer-grid > div:not(.l-footer-brand) {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    align-items: flex-start;
}

.l-footer-grid h4 {
    font-size: 0.85rem;
    margin-bottom: 0.25rem;
}

.l-footer-grid a,
.l-footer-grid button {
    color: var(--app-muted);
    font-size: 0.92rem;
    padding: 0;
}

.l-footer-grid a:hover,
.l-footer-grid button:hover {
    color: var(--app-text);
}

.l-footer-brand p {
    margin: 0.75rem 0 1rem;
}

.l-sub {
    display: flex;
    gap: 0.5rem;
    max-width: 24rem;
}

.l-sub :deep(.p-inputtext) {
    flex: 1;
    min-width: 0;
}

.l-subbed {
    color: var(--p-green-500);
    font-weight: 600;
}

.l-footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 3rem;
    padding-top: 1.25rem;
    padding-bottom: 1.25rem;
    border-top: 1px solid var(--app-border);
    font-size: 0.85rem;
}

.l-social {
    display: flex;
}

/* Responsive */
@media (max-width: 1024px) {
    .l-hero-grid {
        grid-template-columns: 1fr;
    }
    .l-hero-copy {
        text-align: center;
    }
    .l-hero-copy > p {
        margin: 0 auto;
    }
    .l-hero-cta,
    .l-trust {
        justify-content: center;
    }
    .l-mock {
        transform: none;
        max-width: 40rem;
        margin: 0 auto;
        width: 100%;
    }
    .l-features,
    .l-plans,
    .l-quotes {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .l-faq {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }
    .l-footer-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .l-footer-brand {
        grid-column: 1 / -1;
    }
}

@media (max-width: 860px) {
    .l-links,
    .hide-sm {
        display: none;
    }
    .l-burger {
        display: inline-flex !important;
    }
    .l-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 640px) {
    .l-container {
        padding: 0 1rem;
    }
    .l-hero {
        padding-top: 2rem;
    }
    .l-section {
        padding: 3.5rem 0;
    }
    .l-features,
    .l-plans,
    .l-quotes {
        grid-template-columns: 1fr;
    }
    .l-plans {
        gap: 1.75rem;
    }
    .l-float {
        display: none;
    }
    .l-mock-kpis strong {
        font-size: 0.9rem;
    }
    .l-footer-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .l-sub {
        flex-direction: column;
    }
}

@media (prefers-reduced-motion: reduce) {
    .l-float {
        animation: none;
    }
}
</style>
