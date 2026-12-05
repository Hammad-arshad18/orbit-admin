<script setup>
import Button from 'primevue/button';
</script>

<template>
    <div class="nf aurora">
        <div class="nf-code" aria-hidden="true">
            4<span class="planet" />4
        </div>
        <h1>Lost in orbit</h1>
        <p class="muted">The page you’re looking for drifted out of range or never existed.</p>
        <div class="nf-actions">
            <router-link to="/"><Button label="Back to dashboard" icon="pi pi-home" /></router-link>
            <Button label="Go back" severity="secondary" text @click="$router.back()" />
        </div>
    </div>
</template>

<style scoped>
.nf {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.75rem;
    padding: 2rem 1rem;
}

.nf-code {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: clamp(5rem, 18vw, 9rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
    color: var(--p-primary-color);
}

.planet {
    position: relative;
    width: 0.75em;
    height: 0.75em;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, var(--p-primary-300), var(--p-primary-700));
}

.planet::after {
    content: '';
    position: absolute;
    inset: 35% -30%;
    border: 0.06em solid var(--p-primary-400);
    border-radius: 50%;
    transform: rotate(-20deg);
}

h1 {
    font-size: 1.75rem;
    margin-top: 1rem;
}

.nf-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
}
</style>
