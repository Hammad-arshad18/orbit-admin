<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Empty page</h1>
                <p>A blank canvas inside the app shell. Copy this file to start a new page.</p>
            </div>
        </div>

        <div class="card blank">
            <div class="art" aria-hidden="true">
                <span class="ring" />
                <i class="pi pi-plus" />
            </div>
            <h2>Start building here</h2>
            <p class="muted">
                Add a route in <code>src/router/index.js</code>, a menu entry in <code>src/layout/menu.js</code>, and your content in this file.
            </p>
        </div>
    </div>
</template>

<style scoped>
.blank {
    min-height: 26rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.6rem;
    border-style: dashed;
    border-width: 2px;
    background: transparent;
    box-shadow: none;
}

.art {
    position: relative;
    width: 5rem;
    height: 5rem;
    display: grid;
    place-items: center;
    margin-bottom: 0.75rem;
    border-radius: 50%;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.art .pi {
    font-size: 1.6rem;
}

.ring {
    position: absolute;
    inset: -10px;
    border: 1px dashed var(--app-border);
    border-radius: 50%;
}

h2 {
    font-size: 1.25rem;
}

p {
    max-width: 30rem;
}

code {
    font-size: 0.85em;
    padding: 0.1rem 0.35rem;
    border-radius: 6px;
    background: var(--app-hover);
    color: var(--app-text);
}
</style>
