<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useLayout, menuModes, menuThemes, backdrops, densities } from './composables/layout';
import { useGlider } from './composables/glider';
import { pageCommands, fuzzy, highlight, loadRecent, pushRecent } from './commands';
import { primaryNames, surfaceNames, presetNames, swatch } from '@/theme/preset';
import { wait } from '@/composables/useMotion';

const route = useRoute();
const router = useRouter();
const { layoutConfig, layoutState, toggleDarkMode, setPrimary, setSurface, setPreset, setMenuTheme, setBackdrop, setDensity, setMenuMode } = useLayout();

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const pages = pageCommands();

const actions = computed(() => [
    {
        id: 'act:dark',
        label: layoutConfig.darkMode ? 'Switch to light mode' : 'Switch to dark mode',
        icon: layoutConfig.darkMode ? 'pi pi-sun' : 'pi pi-moon',
        keywords: 'theme color scheme dark light',
        run: () => toggleDarkMode()
    },
    { id: 'act:settings', label: 'Open theme settings', icon: 'pi pi-palette', keywords: 'customize configurator', run: () => (layoutState.configOpen = true) },
    ...menuModes.map((m) => ({ id: `mode:${m.value}`, label: `Menu type: ${m.label}`, icon: 'pi pi-objects-column', current: layoutConfig.menuMode === m.value, keywords: 'layout sidebar', run: () => setMenuMode(m.value) })),
    ...menuThemes.map((t) => ({ id: `theme:${t.value}`, label: `Menu theme: ${t.label}`, icon: 'pi pi-clone', current: layoutConfig.menuTheme === t.value, keywords: 'frame', run: () => setMenuTheme(t.value) })),
    ...backdrops.map((b) => ({ id: `backdrop:${b.value}`, label: `Background: ${b.label}`, icon: 'pi pi-image', current: layoutConfig.backdrop === b.value, keywords: 'aurora glow plain', run: () => setBackdrop(b.value) })),
    ...densities.map((d) => ({ id: `density:${d.value}`, label: `Density: ${d.label}`, icon: 'pi pi-arrows-v', current: layoutConfig.density === d.value, keywords: 'spacing compact comfortable', run: () => setDensity(d.value) })),
    ...primaryNames.map((n) => ({ id: `primary:${n}`, label: `Color: ${cap(n)}`, color: swatch(n), current: layoutConfig.primary === n, keywords: 'primary accent', run: () => setPrimary(n) })),
    ...surfaceNames.map((n) => ({ id: `surface:${n}`, label: `Surface: ${cap(n)}`, color: swatch(n), current: layoutConfig.surface === n, keywords: 'gray neutral', run: () => setSurface(n) })),
    ...presetNames.map((n) => ({ id: `preset:${n}`, label: `Preset: ${cap(n)}`, icon: 'pi pi-star', current: layoutConfig.preset === n, keywords: 'style', run: () => setPreset(n) }))
].map((a) => ({ ...a, group: 'Actions' })));

// Recently visited pages, newest first
const recent = ref(loadRecent());
watch(
    () => route.path,
    (path) => {
        if (pages.some((p) => p.to === path)) recent.value = pushRecent(path);
    },
    { immediate: true }
);

const open = computed({
    get: () => layoutState.paletteOpen,
    set: (v) => (layoutState.paletteOpen = v)
});
const query = ref('');
const active = ref(0);
const input = ref();
const list = ref();
let returnFocus = null;

/** Grouped results; each entry keeps its position in the flat list for keyboard navigation. */
const groups = computed(() => {
    const q = query.value.trim();
    let sections;
    if (!q) {
        const recentPages = recent.value
            .filter((p) => p !== route.path)
            .map((p) => pages.find((c) => c.to === p))
            .filter(Boolean)
            .slice(0, 4)
            .map((c) => ({ ...c, group: 'Recent', id: `recent:${c.to}` }));
        sections = [
            ['Recent', recentPages],
            ['Quick actions', actions.value.slice(0, 2)],
            ['Pages', pages]
        ];
    } else {
        const rank = (items) =>
            items
                .map((item) => {
                    const own = fuzzy(item.label, q);
                    if (own) return { item, score: own.score + 5, hits: own.hits };
                    // Breadcrumbs and keywords need whole words ("ecommerce cart"), not loose letters
                    const wider = `${item.hint || ''} ${item.label} ${item.keywords || ''}`.toLowerCase().replace(/-/g, '');
                    const terms = q.toLowerCase().replace(/-/g, '').split(/\s+/);
                    return terms.every((term) => wider.includes(term)) && { item, score: terms.length, hits: [] };
                })
                .filter(Boolean)
                .sort((a, b) => b.score - a.score)
                .map(({ item, hits }) => ({ ...item, hits }));
        sections = [
            ['Pages', rank(pages).slice(0, 12)],
            ['Actions', rank(actions.value).slice(0, 10)]
        ];
    }
    let index = 0;
    return sections
        .filter(([, items]) => items.length)
        .map(([label, items]) => ({ label, items: items.map((item) => ({ ...item, index: index++, parts: highlight(item.label, item.hits) })) }));
});

const flat = computed(() => groups.value.flatMap((g) => g.items));
const activeId = computed(() => (flat.value[active.value] ? `palette-opt-${active.value}` : undefined));

watch(query, () => (active.value = 0));
watch(active, async () => {
    await nextTick();
    list.value?.querySelector('.palette-item.active')?.scrollIntoView({ block: 'nearest' });
});

watch(open, async (isOpen) => {
    if (isOpen) {
        returnFocus = document.activeElement;
        query.value = '';
        active.value = 0;
        await nextTick();
        input.value?.focus();
    } else if (returnFocus?.isConnected) {
        returnFocus.focus();
    }
});

const close = () => (open.value = false);

async function run(item) {
    if (!item) return;
    close();
    if (item.to) return router.push(item.to);
    if (item.href) return window.open(item.href, '_blank', 'noopener');
    // Let the palette leave before a theme change is captured for its reveal
    await wait(160);
    item.run();
}

function onKey(e) {
    const count = flat.value.length;
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        active.value = count ? (active.value + 1) % count : 0;
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        active.value = count ? (active.value - 1 + count) % count : 0;
    } else if (e.key === 'Enter') {
        e.preventDefault();
        run(flat.value[active.value]);
    } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
    } else if (e.key === 'Tab') {
        // Keep focus in the dialog: the input is its only control
        e.preventDefault();
    }
}

// The list's height animates as results change
const body = ref();
const height = ref('auto');
let heightObs;
watch(list, (el) => {
    heightObs?.disconnect();
    if (!el) return;
    heightObs = new ResizeObserver(() => (height.value = `${el.offsetHeight}px`));
    heightObs.observe(el);
    height.value = `${el.offsetHeight}px`;
});

const glider = useGlider(list, '.palette-item.active');
</script>

<template>
    <Teleport to="body">
        <transition name="palette" :duration="{ enter: 340, leave: 140 }">
            <div v-if="open" class="palette-backdrop" @mousedown.self="close">
                <div class="palette" role="dialog" aria-modal="true" aria-label="Search pages and actions">
                    <div class="palette-search">
                        <i class="pi pi-search" aria-hidden="true" />
                        <input
                            ref="input"
                            v-model="query"
                            type="text"
                            role="combobox"
                            aria-expanded="true"
                            aria-controls="palette-list"
                            aria-autocomplete="list"
                            :aria-activedescendant="activeId"
                            placeholder="Search pages and actions"
                            autocomplete="off"
                            spellcheck="false"
                            @keydown="onKey"
                        />
                        <kbd>Esc</kbd>
                    </div>

                    <div ref="body" class="palette-body" :style="{ height }">
                        <div id="palette-list" ref="list" class="palette-list" role="listbox" aria-label="Results">
                            <span class="menu-glider palette-glider" :style="glider" aria-hidden="true" />
                            <template v-for="group in groups" :key="group.label">
                                <div class="palette-group" role="presentation">{{ group.label }}</div>
                                <div
                                    v-for="item in group.items"
                                    :id="`palette-opt-${item.index}`"
                                    :key="item.id"
                                    class="palette-item"
                                    :class="{ active: item.index === active }"
                                    role="option"
                                    :aria-selected="item.index === active"
                                    @mousemove="active = item.index"
                                    @click="run(item)"
                                >
                                    <span v-if="item.color" class="palette-swatch" :style="{ background: item.color }" aria-hidden="true" />
                                    <i v-else :class="item.icon" class="palette-icon" aria-hidden="true" />
                                    <span class="palette-label">
                                        <template v-for="(part, i) in item.parts" :key="i">
                                            <mark v-if="part.hit">{{ part.text }}</mark>
                                            <template v-else>{{ part.text }}</template>
                                        </template>
                                    </span>
                                    <span v-if="item.hint" class="palette-hint">{{ item.hint }}</span>
                                    <i v-if="item.current" class="pi pi-check palette-current" aria-label="Current" />
                                    <kbd v-if="item.index === active" class="palette-enter" aria-hidden="true">↵</kbd>
                                </div>
                            </template>
                            <p v-if="!flat.length" class="palette-empty">No pages or actions match “{{ query.trim() }}”. Try a page name like “orders” or an action like “dark”.</p>
                        </div>
                    </div>

                    <div class="palette-foot" aria-hidden="true">
                        <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
                        <span><kbd>↵</kbd> open</span>
                        <span><kbd>Esc</kbd> close</span>
                    </div>
                </div>
            </div>
        </transition>
    </Teleport>
</template>
