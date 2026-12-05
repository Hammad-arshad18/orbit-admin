<script setup>
import Button from 'primevue/button';
import AppLogo from '@/layout/AppLogo.vue';
import { useLayout } from '@/layout/composables/layout';

/**
 * Shared frame for the sign-in, sign-up and status pages.
 * variant "split": brand art on the left, form on the right.
 * variant "center": one card in the middle of a decorated background.
 */
defineProps({
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: '' },
    tone: { type: String, default: 'tone-primary' },
    variant: { type: String, default: 'split' },
    quote: {
        type: Object,
        default: () => ({
            text: 'We replaced three dashboards with Orbit. Our team finally looks at the same numbers every morning.',
            name: 'Priya Mehta',
            role: 'Head of Operations, Lumen & Co'
        })
    }
});

const { layoutConfig, toggleDarkMode } = useLayout();
</script>

<template>
    <div class="auth-shell aurora" :class="`auth-shell--${variant}`">
        <aside v-if="variant === 'split'" class="auth-art">
            <router-link to="/" class="auth-brand light">
                <AppLogo />
                <span>Orbit</span>
            </router-link>
            <div class="auth-orbits" aria-hidden="true"><span /><span /><span /></div>
            <slot name="aside">
                <blockquote class="auth-quote">
                    <p>“{{ quote.text }}”</p>
                    <footer>
                        <strong>{{ quote.name }}</strong>
                        <span>{{ quote.role }}</span>
                    </footer>
                </blockquote>
            </slot>
        </aside>

        <main class="auth-main">
            <div v-if="variant === 'center'" class="auth-bg" aria-hidden="true"><span /><span /><span /></div>
            <header class="auth-top">
                <router-link to="/" class="auth-brand" :class="{ 'hide-desktop': variant === 'split' }">
                    <AppLogo />
                    <span>Orbit</span>
                </router-link>
                <Button
                    :icon="layoutConfig.darkMode ? 'pi pi-sun' : 'pi pi-moon'"
                    text
                    rounded
                    severity="secondary"
                    :aria-label="layoutConfig.darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
                    @click="toggleDarkMode"
                />
            </header>

            <div class="auth-panel">
                <span v-if="icon" class="auth-icon" :class="tone"><i :class="icon" /></span>
                <slot name="header">
                    <h1 v-if="title" class="auth-title">{{ title }}</h1>
                    <p v-if="subtitle" class="auth-subtitle">{{ subtitle }}</p>
                </slot>
                <slot />
            </div>

            <footer class="auth-bottom">
                <slot name="footer">
                    <span>© 2026 Orbit Labs</span>
                    <span class="auth-bottom-links">
                        <router-link to="/pages/help">Help</router-link>
                        <router-link to="/pages/contact">Contact</router-link>
                    </span>
                </slot>
            </footer>
        </main>
    </div>
</template>

<!-- Not scoped on purpose: these auth-* classes style the forms passed in through the slot. -->
<style>
.auth-shell {
    --p-divider-content-background: transparent;
    min-height: 100vh;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.auth-shell--center {
    grid-template-columns: 1fr;
    /* Inset areas and fields inside the glass card are frosted too */
    --app-bg: var(--well);
    --app-card: var(--glass-strong);
    --field-glass: rgb(255 255 255 / 0.72);
    --p-inputtext-background: var(--field-glass);
    --p-inputotp-background: var(--field-glass);
    --p-password-background: var(--field-glass);
    --p-textarea-background: var(--field-glass);
}

.app-dark .auth-shell--center {
    --field-glass: rgb(255 255 255 / 0.04);
}

.auth-art {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 2.5rem;
    color: #fff;
    /* A floating panel inset from the edges, like the app's sidebar */
    margin: var(--inset);
    border-radius: var(--sheet-radius);
    border: 1px solid rgb(255 255 255 / 0.14);
    box-shadow: var(--glass-shadow);
    background: radial-gradient(circle at 80% 10%, var(--p-primary-400), transparent 45%), linear-gradient(160deg, var(--p-primary-600), var(--p-primary-900));
}

.auth-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    position: relative;
    z-index: 1;
    color: var(--app-text);
}

.auth-brand.light {
    color: #fff;
}

.auth-brand.light rect {
    fill: #fff;
}

.auth-brand.light circle {
    fill: var(--p-primary-700);
}

.auth-brand.light ellipse {
    stroke: var(--p-primary-700);
}

.auth-orbits,
.auth-bg {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    pointer-events: none;
    overflow: hidden;
}

.auth-orbits span,
.auth-bg span {
    position: absolute;
    border-radius: 50%;
    aspect-ratio: 1;
    border: 1px solid rgb(255 255 255 / 0.18);
}

.auth-bg span {
    border-color: color-mix(in srgb, var(--p-primary-500) 22%, transparent);
}

.auth-orbits span:nth-child(1),
.auth-bg span:nth-child(1) {
    width: 40%;
    animation: auth-spin 14s linear infinite;
}

.auth-orbits span:nth-child(2),
.auth-bg span:nth-child(2) {
    width: 70%;
    animation: auth-spin 22s linear infinite reverse;
}

.auth-orbits span:nth-child(3),
.auth-bg span:nth-child(3) {
    width: 100%;
    animation: auth-spin 34s linear infinite;
}

.auth-bg span:nth-child(1) {
    width: min(36rem, 70vw);
}
.auth-bg span:nth-child(2) {
    width: min(54rem, 100vw);
}
.auth-bg span:nth-child(3) {
    width: min(72rem, 130vw);
}

.auth-orbits span::after,
.auth-bg span::after {
    content: '';
    position: absolute;
    top: -5px;
    left: 50%;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 16px #fff;
}

.auth-bg span::after {
    background: var(--p-primary-color);
    box-shadow: 0 0 16px var(--p-primary-color);
}

@keyframes auth-spin {
    to {
        transform: rotate(360deg);
    }
}

.auth-quote {
    position: relative;
    z-index: 1;
    margin: 0;
    max-width: 30rem;
    padding: 1.5rem;
    border-radius: var(--radius);
    background: rgb(255 255 255 / 0.1);
    backdrop-filter: blur(8px);
    border: 1px solid rgb(255 255 255 / 0.18);
}

.auth-quote p {
    font-size: 1.1rem;
    line-height: 1.6;
}

.auth-quote footer {
    display: flex;
    flex-direction: column;
    margin-top: 1rem;
    font-size: 0.9rem;
    opacity: 0.9;
}

.auth-main {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 1.25rem;
    overflow: hidden;
}

.auth-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 1;
}

.auth-shell--split .auth-top .hide-desktop {
    visibility: hidden;
}

.auth-panel {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 25rem;
    margin: auto;
    padding: 2rem 0;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
}

.auth-shell--center .auth-panel {
    max-width: 28rem;
    padding: 2.25rem;
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: calc(var(--radius) + 6px);
    box-shadow: var(--glass-shadow);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    text-align: center;
    align-items: center;
}

.auth-shell--center .auth-panel > * {
    width: 100%;
}

.auth-shell--center .auth-panel > .auth-icon {
    width: 4rem;
}

.auth-icon {
    width: 4rem;
    height: 4rem;
    display: grid;
    place-items: center;
    border-radius: 18px;
    font-size: 1.6rem;
}

.auth-icon .pi {
    font-size: 1.6rem;
}

.auth-title {
    font-size: 1.9rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.2;
}

.auth-subtitle {
    color: var(--app-muted);
    margin-top: -0.6rem;
}

.auth-bottom {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    font-size: 0.85rem;
    color: var(--app-muted);
}

.auth-bottom-links {
    display: flex;
    gap: 1rem;
}

.auth-bottom a:hover {
    color: var(--app-text);
}

/* Form helpers for slot content */
.auth-form {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    text-align: left;
}

.auth-field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
}

.auth-field > label,
.auth-label-row label {
    font-weight: 600;
}

.auth-label-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.5rem;
}

.auth-check {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.auth-socials {
    display: flex;
    gap: 0.75rem;
}

.auth-link {
    color: var(--app-primary-text);
    font-weight: 600;
}

.auth-link:hover {
    text-decoration: underline;
}

.auth-small {
    font-size: 0.85rem;
}

.auth-center {
    text-align: center;
}

.auth-error {
    color: var(--p-red-500);
    font-size: 0.85rem;
}

.auth-actions {
    display: flex;
    gap: 0.75rem;
    justify-content: center;
    flex-wrap: wrap;
}

@media (max-width: 900px) {
    .auth-shell {
        grid-template-columns: 1fr;
    }
    .auth-main {
        min-height: 100vh;
    }
    .auth-art {
        display: none;
    }
    .auth-shell--split .auth-top .hide-desktop {
        visibility: visible;
    }
}

@media (max-width: 480px) {
    .auth-shell--center .auth-panel {
        padding: 1.5rem 1.25rem;
    }
    .auth-socials {
        flex-direction: column;
    }
}

@media (prefers-reduced-motion: reduce) {
    .auth-orbits span,
    .auth-bg span {
        animation: none;
    }
}
</style>
