<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'getting-started', title: 'Getting started' },
    { id: 'structure', title: 'Folder structure' },
    { id: 'theming', title: 'Theming' },
    { id: 'menu-types', title: 'Menu types' },
    { id: 'menu-themes', title: 'Menu themes' },
    { id: 'background-density', title: 'Background & density' },
    { id: 'menu-model', title: 'Menu model' },
    { id: 'adding-page', title: 'Adding a page' },
    { id: 'components', title: 'Orbit components' },
    { id: 'charts', title: 'Charts & theme colors' },
    { id: 'motion', title: 'Motion & search' },
    { id: 'data', title: 'Demo data' },
    { id: 'deploy', title: 'Deployment' },
    { id: 'license', title: 'License' }
];

const code = {
    install: `npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally`,

    tree: `src/
├── main.js                 PrimeVue setup, theme preset, services
├── App.vue
├── router/index.js         shell routes and full-screen routes
├── theme/preset.js         Aura / Lara / Nora + primary and surface palettes
├── layout/
│   ├── AppLayout.vue       shell: navigation, topbar, content, footer
│   ├── AppSidebar.vue      vertical menu (static, overlay, reveal, drawer)
│   ├── AppRail.vue         slim and slim+ menu
│   ├── AppHorizontalMenu.vue
│   ├── AppTopbar.vue
│   ├── AppConfigurator.vue theme settings drawer
│   ├── menu.js             menu model
│   └── composables/layout.js   layout settings and actions
├── composables/useThemeColors.js
├── assets/styles.css       layout + utility classes on PrimeVue variables
├── data/                   demo data per area
├── utils/format.js         currency, date and avatar helpers
└── views/                  one folder per area (dashboards, apps, uikit, …)`,

    config: `// src/layout/composables/layout.js
export const layoutConfig = reactive({
    preset: 'aura',        // 'aura' | 'lara' | 'nora'
    primary: 'violet',     // any name from primaryNames in theme/preset.js
    surface: 'slate',      // 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone'
    darkMode: false,
    menuMode: 'static',    // see "Menu types"
    menuTheme: 'scheme',   // see "Menu themes"
    backdrop: 'subtle',    // 'subtle' | 'aurora' | 'plain'
    density: 'comfortable', // 'comfortable' | 'compact'
    ...load()              // values saved in localStorage ('orbit.layout')
});`,

    actions: `import { useLayout } from '@/layout/composables/layout';

const { setPrimary, setSurface, setPreset, setMenuTheme, setMenuMode, toggleDarkMode } = useLayout();

setPrimary('emerald');
setSurface('zinc');
setPreset('nora');
setMenuMode('horizontal');
setMenuTheme('primary');
toggleDarkMode();

// Pass the click event (or an element) to start the color reveal from there
// <button @click="toggleDarkMode($event)">`,

    preset: `// src/theme/preset.js: a base preset (Aura, Lara or Nora, loaded on demand
// with loadPreset) plus the chosen primary and surface palettes
export function createPreset(base, { primary, surface }) {
    return definePreset(base, {
        semantic: {
            primary: primaryPalette(primary),
            colorScheme: {
                light: { surface: surfacePalette(surface) },
                dark: { surface: surfacePalette(surface) }
            }
        }
    });
}`,

    css: `.my-panel {
    background: var(--app-card);
    border: 1px solid var(--app-border);
    color: var(--app-text);
}

.my-panel .highlight {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.my-panel .button {
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}`,

    menu: `// src/layout/menu.js
export default [
    {
        label: 'Apps',              // section: a heading, or an icon in slim/horizontal
        icon: 'pi pi-th-large',
        items: [
            { label: 'Chat', icon: 'pi pi-comments', to: '/apps/chat' },
            {
                label: 'Mail',
                icon: 'pi pi-envelope',
                to: '/apps/mail/inbox',
                activeMatch: '/apps/mail',  // stays active on every /apps/mail/* route
                badge: '4'
            },
            {
                label: 'CMS',               // no "to": a collapsible group
                icon: 'pi pi-pencil',
                items: [{ label: 'List', to: '/apps/cms/list' }]
            },
            { label: 'Docs', icon: 'pi pi-book', href: 'https://example.com' }  // external link
        ]
    }
];`,

    route: `// 1. src/views/reports/Sales.vue
<template>
    <div class="page-header">
        <div>
            <h1>Sales report</h1>
            <p>Revenue by channel and region.</p>
        </div>
    </div>
    <div class="grid">
        <div class="card xl-8">…</div>
        <div class="card xl-4">…</div>
    </div>
</template>

// 2. src/router/index.js — inside shellRoutes (or blankRoutes for a full-screen page)
{ path: 'reports/sales', component: v('reports/Sales'), meta: { title: 'Sales report' } },

// 3. src/layout/menu.js
{ label: 'Sales report', icon: 'pi pi-chart-bar', to: '/reports/sales' }`,

    /* eslint-disable no-useless-escape -- an unescaped closing script tag would end this block */
    charts: `<script setup>
import { computed } from 'vue';
import Chart from 'primevue/chart';
import { useThemeColors, alpha } from '@/composables/useThemeColors';

const colors = useThemeColors();   // updates when primary, surface or dark mode change

const data = computed(() => ({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{
        data: [12, 19, 14, 22, 27],
        borderColor: colors.value.primary,
        backgroundColor: alpha(colors.value.primary, 0.15),
        fill: true
    }]
}));

const options = computed(() => ({
    scales: {
        x: { ticks: { color: colors.value.muted }, grid: { display: false } },
        y: { ticks: { color: colors.value.muted }, grid: { color: colors.value.border } }
    }
}));
<\/script>

<template>
    <Chart type="line" :data="data" :options="options" />
</template>`
    /* eslint-enable no-useless-escape */
};

const copy = async (key) => {
    try {
        await navigator.clipboard.writeText(code[key]);
        toast.add({ severity: 'success', summary: 'Copied to clipboard', life: 1500 });
    } catch {
        toast.add({ severity: 'warn', summary: 'Copy failed', life: 2000 });
    }
};

const menuTypes = [
    ['static', 'Static', 'Sidebar always visible next to the content. The topbar button hides and shows it.'],
    ['overlay', 'Overlay', 'Sidebar hidden by default and slides in over the content.'],
    ['slim', 'Slim', 'A narrow icon rail. Sections open as flyout panels.'],
    ['slim-plus', 'Slim+', 'Like slim, with a short label under each icon.'],
    ['reveal', 'Reveal', 'Collapsed to icons; expands while hovered. It can be pinned open.'],
    ['drawer', 'Drawer', 'Collapsed to icons; the toggle opens it as a full drawer.'],
    ['horizontal', 'Horizontal', 'Menu runs across the top under the topbar, with dropdowns.']
];

const menuThemes = [
    ['scheme', 'Color scheme', 'Frosted white or dark glass, following light or dark mode.'],
    ['dark', 'Dark', 'Dark glass menu and topbar in both modes.'],
    ['primary', 'Primary', 'Menu and topbar glass tinted in the primary color.'],
    ['transparent', 'Transparent', 'No panel: the menu sits straight on the aurora.']
];

const tokens = [
    ['--app-bg', 'Page background'],
    ['--app-card', 'Cards and panels'],
    ['--app-border', 'Borders and dividers'],
    ['--app-text', 'Main text'],
    ['--app-muted', 'Secondary text'],
    ['--app-hover', 'Hover background'],
    ['--app-primary-soft', 'Tinted primary background'],
    ['--app-primary-text', 'Primary text that reads well in both modes'],
    ['--p-primary-color', 'PrimeVue primary color'],
    ['--p-primary-contrast-color', 'Text on top of the primary color']
];

// Scroll spy for the table of contents
const active = ref(sections[0].id);
let observer;
onMounted(() => {
    observer = new IntersectionObserver(
        (entries) => {
            const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible[0]) active.value = visible[0].target.id;
        },
        { rootMargin: '-80px 0px -65% 0px' }
    );
    sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) observer.observe(el);
    });
});
onBeforeUnmount(() => observer?.disconnect());

const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    active.value = id;
};
</script>

<template>
    <div class="docs">
        <article class="docs-body">
            <header class="docs-hero card">
                <span class="eyebrow">Documentation</span>
                <h1>Orbit Admin</h1>
                <p class="muted">A Vue 3 admin template built on PrimeVue 4.5 and Chart.js, with switchable theme presets, colors, menu types and menu themes.</p>
                <div class="hero-meta">
                    <span><i class="pi pi-code" /> Vue 3.5 · Vite</span>
                    <span><i class="pi pi-palette" /> PrimeVue 4.5 (MIT)</span>
                    <span><i class="pi pi-chart-bar" /> Chart.js 4</span>
                </div>
            </header>

            <section id="introduction" class="card doc-section">
                <h2>Introduction</h2>
                <p>
                    Orbit is a set of dashboards, apps, UI-kit pages, e-commerce flows and full-screen pages inside one app shell. Every color in the UI comes from PrimeVue’s design tokens, so the
                    settings in the theme panel (palette button in the topbar) apply to every page at once.
                </p>
                <p>All data is demo data from <code>src/data/</code>. Sign-in, payments and uploads are visual only; connect them to your backend before using them for real.</p>
            </section>

            <section id="getting-started" class="card doc-section">
                <h2>Getting started</h2>
                <p>You need Node.js 20.19+ or 22.12+ (required by Vite). From the project folder:</p>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy commands" @click="copy('install')" />
                    <pre><code>{{ code.install }}</code></pre>
                </div>
            </section>

            <section id="structure" class="card doc-section">
                <h2>Folder structure</h2>
                <div class="code-block">
                    <pre><code>{{ code.tree }}</code></pre>
                </div>
            </section>

            <section id="theming" class="card doc-section">
                <h2>Theming</h2>
                <p>
                    All look-and-feel settings live in one reactive object, <code>layoutConfig</code>. Changes are saved to <code>localStorage</code> under <code>orbit.layout</code>, so each browser
                    remembers its own choices. To change the defaults for everyone, edit the initial values:
                </p>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy layout config" @click="copy('config')" />
                    <pre><code>{{ code.config }}</code></pre>
                </div>
                <h3>Changing settings from code</h3>
                <p>Use the actions from <code>useLayout()</code>. They update the live theme as well as the saved settings:</p>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy layout actions" @click="copy('actions')" />
                    <pre><code>{{ code.actions }}</code></pre>
                </div>
                <h3>Presets and palettes</h3>
                <p>
                    <code>src/theme/preset.js</code> builds the PrimeVue preset from the chosen base (Aura, Lara or Nora) and swaps in the primary and surface palettes. To add a brand color, add a
                    palette (shades 50–950) to <code>customPalettes</code> in that file and its name to <code>primaryNames</code>.
                </p>
                <div class="code-block">
                    <pre><code>{{ code.preset }}</code></pre>
                </div>
                <h3>Styling your own components</h3>
                <p>Use these variables instead of fixed colors, so your components follow the theme and dark mode:</p>
                <div class="token-table">
                    <div v-for="[name, desc] in tokens" :key="name" class="token-row">
                        <code>{{ name }}</code>
                        <span class="muted">{{ desc }}</span>
                    </div>
                </div>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy CSS example" @click="copy('css')" />
                    <pre><code>{{ code.css }}</code></pre>
                </div>
            </section>

            <section id="menu-types" class="card doc-section">
                <h2>Menu types</h2>
                <p>Set with <code>layoutConfig.menuMode</code> or <code>setMenuMode(value)</code>. Screens 991px wide and narrower always use the slide-in menu.</p>
                <div class="def-table">
                    <div v-for="[value, label, desc] in menuTypes" :key="value" class="def-row">
                        <div>
                            <strong>{{ label }}</strong>
                            <code>'{{ value }}'</code>
                        </div>
                        <span class="muted">{{ desc }}</span>
                    </div>
                </div>
            </section>

            <section id="menu-themes" class="card doc-section">
                <h2>Menu themes</h2>
                <p>Set with <code>layoutConfig.menuTheme</code>.</p>
                <div class="def-table">
                    <div v-for="[value, label, desc] in menuThemes" :key="value" class="def-row">
                        <div>
                            <strong>{{ label }}</strong>
                            <code>'{{ value }}'</code>
                        </div>
                        <span class="muted">{{ desc }}</span>
                    </div>
                </div>
            </section>

            <section id="background-density" class="card doc-section">
                <h2>Background &amp; density</h2>
                <p>
                    <code>layoutConfig.backdrop</code> sets how much color sits behind the glass panels: <code>'subtle'</code> (the default) gathers a soft glow in the primary color at the top of the
                    screen, <code>'aurora'</code> shows the full two-tone glow, and <code>'plain'</code> turns the glow off and makes the panels solid.
                </p>
                <p>
                    <code>layoutConfig.density</code> set to <code>'compact'</code> lowers the root font size from 14px to 13px. Spacing is in rem, so type, padding and controls shrink together and more
                    rows fit on screen.
                </p>
            </section>

            <section id="menu-model" class="card doc-section">
                <h2>Menu model</h2>
                <p>
                    The navigation comes from <code>src/layout/menu.js</code>. Top-level entries are sections. An item with <code>to</code> links to a route, <code>href</code> opens an external link,
                    and <code>items</code> makes a collapsible group, nested as deep as you need. <code>badge</code> shows a small label, and <code>activeMatch</code> keeps an item highlighted for
                    every route under that path.
                </p>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy menu example" @click="copy('menu')" />
                    <pre><code>{{ code.menu }}</code></pre>
                </div>
            </section>

            <section id="adding-page" class="card doc-section">
                <h2>Adding a page</h2>
                <ol class="steps">
                    <li>Create a component in <code>src/views/</code>. Reuse the global classes <code>page-header</code>, <code>grid</code> (with <code>md-6</code>, <code>xl-3</code> … <code>xl-8</code>) and <code>card</code>.</li>
                    <li>
                        Register it in <code>src/router/index.js</code>: in <code>shellRoutes</code> to show it inside the sidebar layout, or in <code>blankRoutes</code> for a full-screen page like sign-in.
                    </li>
                    <li>Add a link in <code>src/layout/menu.js</code>.</li>
                </ol>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy page example" @click="copy('route')" />
                    <pre><code>{{ code.route }}</code></pre>
                </div>
            </section>

            <section id="components" class="card doc-section">
                <h2>Orbit components</h2>
                <p>
                    Twenty-six components for admin screens live in <code>src/components/orbit/</code>. Workflow components: a kanban board with mouse, touch and keyboard
                    drag-and-drop, a roadmap timeline, a file uploader, a stepper, an order tracker and a payment card preview. Data components: a conversion funnel, a gauge, a cohort retention table, a calendar heatmap and a
                    treemap, drawn without an extra chart library. And the basics: stat cards, section cards, page headers, change badges, sparklines, progress rings, avatars,
                    status badges, bar lists, activity feeds, empty states and code blocks. They use the theme's CSS variables, so they follow the primary color, surface,
                    preset, dark mode, background and density settings.
                </p>
                <p>
                    <code>main.js</code> registers them all, so they work in any template without an import. You can also import them one at a time:
                    <code>import { OStatCard } from '@/components/orbit'</code>. Each component's props are listed in a comment at the top of its file.
                </p>
                <p><router-link to="/uikit/orbit" class="doc-link">Open the component gallery for live demos, props and usage</router-link></p>
            </section>

            <section id="charts" class="card doc-section">
                <h2>Charts &amp; theme colors</h2>
                <p>
                    Chart.js draws on a canvas and can’t read CSS variables. <code>useThemeColors()</code> returns plain RGB colors for the current theme and refreshes them when the primary color,
                    surface or dark mode changes. <code>alpha(color, opacity)</code> adds transparency.
                </p>
                <div class="code-block">
                    <Button icon="pi pi-copy" text rounded size="small" class="copy-btn" aria-label="Copy chart example" @click="copy('charts')" />
                    <pre><code>{{ code.charts }}</code></pre>
                </div>
            </section>

            <section id="motion" class="card doc-section">
                <h2>Motion &amp; search</h2>
                <ul>
                    <li><strong>Menu highlight</strong>: <code>useGlider(containerRef, selector)</code> in <code>layout/composables/glider.js</code> moves one highlight to the active item. The sidebar, rail, horizontal bar and the search palette use it.</li>
                    <li><strong>Page entrance</strong>: <code>cascade(el)</code> in <code>composables/useMotion.js</code> brings a page’s blocks in one after another: its direct children, with <code>.grid</code> cells taken one by one.</li>
                    <li><strong>Numbers</strong>: add <code>v-count-up</code> to any element showing a formatted figure. It keeps the formatting (<code>$98,420</code>, <code>3.86%</code>, <code>84.2k</code>).</li>
                    <li><strong>Charts</strong>: <code>theme/chartMotion.js</code> sets the first-draw animation for every chart. Redraws after a theme or data change are instant.</li>
                    <li><strong>Theme changes</strong>: the setters from <code>useLayout()</code> run through <code>withReveal()</code>, a View Transition that spreads the new colors from the clicked control.</li>
                    <li><strong>Search</strong>: <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd> opens the command palette. Pages come from <code>menu.js</code>; add actions in <code>AppCommandPalette.vue</code>.</li>
                    <li><strong>Reduced motion</strong>: with the system setting on, all of the above applies instantly.</li>
                </ul>
            </section>

            <section id="data" class="card doc-section">
                <h2>Demo data</h2>
                <p>
                    Each area reads from its own file in <code>src/data/</code> (for example <code>mock.js</code> for the dashboard and customers, <code>shop.js</code> for e-commerce and users).
                    Replace those imports with API calls, ideally from a composable per resource, and keep the page components unchanged.
                </p>
            </section>

            <section id="deploy" class="card doc-section">
                <h2>Deployment</h2>
                <p>
                    <code>npm run build</code> writes a static site to <code>dist/</code>. The app uses clean URLs, so the server must answer every path with <code>index.html</code>: on
                    Netlify add <code>public/_redirects</code> with <code>/*  /index.html  200</code>, on Nginx use <code>try_files $uri $uri/ /index.html</code>, on Apache
                    <code>FallbackResource /index.html</code>.
                </p>
                <p>
                    Where you can't change the server, build with <code>npm run build:hash</code> for <code>/#/page</code> URLs. To serve from a sub-folder, set
                    <code>VITE_BASE=/admin/</code> in <code>.env.local</code> before building. The offline documentation in your download covers more hosts.
                </p>
            </section>

            <section id="license" class="card doc-section">
                <h2>License</h2>
                <p>
                    Orbit is open source under the <strong>MIT License</strong>, © 2026 Hammad Arshad. Use it in personal and commercial projects and change it freely. Keep the
                    <code>LICENSE</code> file, with its copyright line, in any copy of Orbit's code; that is how Orbit is credited. A visible "Built with Orbit" link is welcome but not
                    required.
                </p>
                <Message severity="warn" icon="pi pi-exclamation-triangle">Stay on PrimeVue 4.5.x unless you have a PrimeUI license key.</Message>
                <p>
                    Orbit uses <strong>PrimeVue 4.5</strong>, <strong>@primeuix/themes 2</strong> and <strong>PrimeIcons 7</strong>, all MIT-licensed. PrimeVue 5 moved to the PrimeUI License and
                    needs a license key (a free Community key for eligible small teams, or a paid commercial key). Without one it shows a license notice, so get a key before upgrading.
                </p>
            </section>
        </article>

        <aside class="toc" aria-label="On this page">
            <div class="toc-title">On this page</div>
            <a v-for="s in sections" :key="s.id" :href="`#${s.id}`" :class="{ active: active === s.id }" :aria-current="active === s.id ? 'location' : undefined" @click.prevent="jump(s.id)">
                {{ s.title }}
            </a>
        </aside>
    </div>
</template>

<style scoped>
.docs {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 14rem;
    gap: 2rem;
    align-items: start;
}

.docs-body {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
}

.docs-hero {
    padding: 2rem;
    background: radial-gradient(circle at 100% 0%, var(--app-primary-soft), transparent 55%), var(--app-card);
}

.eyebrow {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--app-primary-text);
}

h1 {
    font-size: 2.2rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0.25rem 0 0.5rem;
}

.hero-meta {
    display: flex;
    gap: 1.25rem;
    flex-wrap: wrap;
    margin-top: 1.25rem;
    font-size: 0.88rem;
    font-weight: 600;
}

.hero-meta .pi {
    color: var(--app-primary-text);
    margin-right: 0.3rem;
}

.doc-section {
    scroll-margin-top: calc(var(--topbar-h) + 1rem);
    padding: 1.75rem;
}

.doc-section h2 {
    font-size: 1.35rem;
    font-weight: 700;
    margin-bottom: 0.85rem;
}

.doc-section h3 {
    font-size: 1.05rem;
    margin: 1.75rem 0 0.6rem;
}

.doc-section p {
    line-height: 1.7;
    margin-bottom: 0.85rem;
}

.doc-section p:last-child {
    margin-bottom: 0;
}

code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.86em;
}

p code,
li code,
.def-row code,
.token-row code {
    padding: 0.1rem 0.4rem;
    border-radius: 5px;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.doc-link {
    color: var(--app-primary-text);
    font-weight: 600;
}

.doc-link:hover {
    text-decoration: underline;
}

.code-block {
    position: relative;
    margin: 0.75rem 0 1rem;
}

.code-block pre {
    margin: 0;
    padding: 1.1rem 1.25rem;
    border-radius: var(--radius-sm);
    overflow-x: auto;
    background: var(--p-surface-900);
    color: var(--p-surface-100);
    font-size: 0.85rem;
    line-height: 1.6;
}

.app-dark .code-block pre {
    background: var(--p-surface-950);
    border: 1px solid var(--app-border);
}

.copy-btn {
    position: absolute !important;
    top: 0.4rem;
    right: 0.4rem;
    color: var(--p-surface-300) !important;
}

.token-table,
.def-table {
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    overflow: hidden;
    margin: 0.75rem 0 1rem;
}

.token-row,
.def-row {
    display: grid;
    grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
    gap: 1rem;
    align-items: center;
    padding: 0.7rem 1rem;
    border-bottom: 1px solid var(--app-border);
    font-size: 0.9rem;
}

.token-row:last-child,
.def-row:last-child {
    border-bottom: 0;
}

.token-row code {
    justify-self: start;
}

.def-row > div {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
}

.steps {
    margin: 0 0 1rem;
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    line-height: 1.6;
}

.toc {
    position: sticky;
    top: calc(var(--topbar-h) + 1.5rem);
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding-left: 1rem;
    border-left: 1px solid var(--app-border);
}

.toc-title {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--app-muted);
    margin-bottom: 0.5rem;
}

.toc a {
    position: relative;
    padding: 0.3rem 0;
    font-size: 0.88rem;
    color: var(--app-muted);
}

.toc a:hover {
    color: var(--app-text);
}

.toc a.active {
    color: var(--app-primary-text);
    font-weight: 600;
}

.toc a.active::before {
    content: '';
    position: absolute;
    left: calc(-1rem - 1px);
    top: 0.3rem;
    bottom: 0.3rem;
    width: 2px;
    background: var(--p-primary-color);
}

.toc a:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
    border-radius: 4px;
}

@media (max-width: 1199px) {
    .docs {
        grid-template-columns: 1fr;
    }
    .toc {
        display: none;
    }
}

@media (max-width: 640px) {
    .docs-hero,
    .doc-section {
        padding: 1.25rem;
    }
    .token-row,
    .def-row {
        grid-template-columns: 1fr;
        gap: 0.35rem;
    }
}
</style>
