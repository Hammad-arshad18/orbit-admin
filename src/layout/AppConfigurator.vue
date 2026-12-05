<script setup>
import Drawer from 'primevue/drawer';
import { useLayout, menuModes, menuThemes, backdrops, densities } from './composables/layout';
import { primaryNames, surfaceNames, presetNames, swatch } from '@/theme/preset';

const { layoutConfig, layoutState, isDesktop, toggleDarkMode, setPrimary, setSurface, setPreset, setMenuTheme, setBackdrop, setDensity, setMenuMode } = useLayout();

const setScheme = (dark, e) => dark !== layoutConfig.darkMode && toggleDarkMode(e);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
</script>

<template>
    <Drawer v-model:visible="layoutState.configOpen" position="right" header="Theme settings" class="config-drawer">
        <section class="config-section">
            <h4>Primary</h4>
            <div class="swatches">
                <button
                    v-for="name in primaryNames"
                    :key="name"
                    type="button"
                    class="swatch"
                    :class="{ selected: layoutConfig.primary === name }"
                    :style="{ background: swatch(name) }"
                    :aria-label="name"
                    :aria-pressed="layoutConfig.primary === name"
                    :title="cap(name)"
                    @click="setPrimary(name, $event)"
                />
            </div>
        </section>

        <section class="config-section">
            <h4>Surface</h4>
            <div class="swatches">
                <button
                    v-for="name in surfaceNames"
                    :key="name"
                    type="button"
                    class="swatch"
                    :class="{ selected: layoutConfig.surface === name }"
                    :style="{ background: swatch(name) }"
                    :aria-label="name"
                    :aria-pressed="layoutConfig.surface === name"
                    :title="cap(name)"
                    @click="setSurface(name, $event)"
                />
            </div>
        </section>

        <section class="config-section">
            <h4>Presets</h4>
            <div class="option-grid cols-3">
                <button v-for="p in presetNames" :key="p" type="button" class="option" :class="{ selected: layoutConfig.preset === p }" :aria-pressed="layoutConfig.preset === p" @click="setPreset(p, $event)">
                    {{ cap(p) }}
                </button>
            </div>
        </section>

        <section class="config-section">
            <h4>Color scheme</h4>
            <div class="option-grid cols-2">
                <button type="button" class="option" :class="{ selected: !layoutConfig.darkMode }" :aria-pressed="!layoutConfig.darkMode" @click="setScheme(false, $event)"><i class="pi pi-sun" /> Light</button>
                <button type="button" class="option" :class="{ selected: layoutConfig.darkMode }" :aria-pressed="layoutConfig.darkMode" @click="setScheme(true, $event)"><i class="pi pi-moon" /> Dark</button>
            </div>
        </section>

        <section class="config-section">
            <h4>Background</h4>
            <div class="option-grid cols-3">
                <button
                    v-for="b in backdrops"
                    :key="b.value"
                    type="button"
                    class="option backdrop-option"
                    :class="{ selected: layoutConfig.backdrop === b.value }"
                    :aria-pressed="layoutConfig.backdrop === b.value"
                    @click="setBackdrop(b.value, $event)"
                >
                    <span class="mini-backdrop" :class="`mini-bd-${b.value}`" aria-hidden="true" />
                    {{ b.label }}
                </button>
            </div>
        </section>

        <section class="config-section">
            <h4>Density</h4>
            <div class="option-grid cols-2">
                <button
                    v-for="d in densities"
                    :key="d.value"
                    type="button"
                    class="option"
                    :class="{ selected: layoutConfig.density === d.value }"
                    :aria-pressed="layoutConfig.density === d.value"
                    @click="setDensity(d.value)"
                >
                    <i :class="d.value === 'compact' ? 'pi pi-list' : 'pi pi-th-large'" aria-hidden="true" />
                    {{ d.label }}
                </button>
            </div>
        </section>

        <section class="config-section">
            <h4>Menu type</h4>
            <div class="option-grid cols-2">
                <button
                    v-for="m in menuModes"
                    :key="m.value"
                    type="button"
                    class="option menu-option"
                    :class="{ selected: layoutConfig.menuMode === m.value }"
                    :aria-pressed="layoutConfig.menuMode === m.value"
                    @click="setMenuMode(m.value)"
                >
                    <span class="mini-layout" :class="`mini-${m.value}`" aria-hidden="true"><span class="mini-nav" /><span class="mini-body" /></span>
                    {{ m.label }}
                </button>
            </div>
            <p v-if="!isDesktop" class="config-note">Menu types apply on screens wider than 991px. Phones always use the slide-in menu.</p>
        </section>

        <section class="config-section">
            <h4>Menu theme</h4>
            <div class="option-grid cols-2">
                <button
                    v-for="t in menuThemes"
                    :key="t.value"
                    type="button"
                    class="option"
                    :class="{ selected: layoutConfig.menuTheme === t.value }"
                    :aria-pressed="layoutConfig.menuTheme === t.value"
                    @click="setMenuTheme(t.value, $event)"
                >
                    <span class="theme-dot" :class="`dot-${t.value}`" aria-hidden="true" />
                    {{ t.label }}
                </button>
            </div>
        </section>
    </Drawer>
</template>
