import{A as e,C as t,F as n,H as r,J as i,K as a,N as o,S as s,Z as c,f as l,g as u,j as d,k as f,p,q as m,x as h,y as g}from"./vue-6atPmHqC.js";import{t as _}from"./button-DsgIoLeT.js";import{t as v}from"./message-CANEy9GK.js";import{n as y}from"./usetoast-B-9bfpRQ.js";import{t as b}from"./_plugin-vue_export-helper-BDNMzG2s.js";var ee={class:`docs`},te={class:`docs-body`},x={id:`getting-started`,class:`card doc-section`},S={class:`code-block`},C={id:`structure`,class:`card doc-section`},w={class:`code-block`},T={id:`theming`,class:`card doc-section`},E={class:`code-block`},D={class:`code-block`},O={class:`code-block`},k={class:`token-table`},A={class:`muted`},j={class:`code-block`},M={id:`menu-types`,class:`card doc-section`},N={class:`def-table`},P={class:`muted`},F={id:`menu-themes`,class:`card doc-section`},I={class:`def-table`},ne={class:`muted`},L={id:`menu-model`,class:`card doc-section`},R={class:`code-block`},z={id:`adding-page`,class:`card doc-section`},B={class:`code-block`},V={id:`components`,class:`card doc-section`},H={id:`charts`,class:`card doc-section`},U={class:`code-block`},W={id:`license`,class:`card doc-section`},G={class:`toc`,"aria-label":`On this page`},K=[`href`,`aria-current`,`onClick`],q=b({__name:`Documentation`,setup(b){let q=y(),J=[{id:`introduction`,title:`Introduction`},{id:`getting-started`,title:`Getting started`},{id:`structure`,title:`Folder structure`},{id:`theming`,title:`Theming`},{id:`menu-types`,title:`Menu types`},{id:`menu-themes`,title:`Menu themes`},{id:`background-density`,title:`Background & density`},{id:`menu-model`,title:`Menu model`},{id:`adding-page`,title:`Adding a page`},{id:`components`,title:`Orbit components`},{id:`charts`,title:`Charts & theme colors`},{id:`motion`,title:`Motion & search`},{id:`data`,title:`Demo data`},{id:`deploy`,title:`Deployment`},{id:`license`,title:`License`}],Y={install:`npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally`,tree:`src/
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
└── views/                  one folder per area (dashboards, apps, uikit, …)`,config:`// src/layout/composables/layout.js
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
});`,actions:`import { useLayout } from '@/layout/composables/layout';

const { setPrimary, setSurface, setPreset, setMenuTheme, setMenuMode, toggleDarkMode } = useLayout();

setPrimary('emerald');
setSurface('zinc');
setPreset('nora');
setMenuMode('horizontal');
setMenuTheme('primary');
toggleDarkMode();

// Pass the click event (or an element) to start the color reveal from there
// <button @click="toggleDarkMode($event)">`,preset:`// src/theme/preset.js: a base preset (Aura, Lara or Nora, loaded on demand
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
}`,css:`.my-panel {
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
}`,menu:`// src/layout/menu.js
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
];`,route:`// 1. src/views/reports/Sales.vue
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
{ label: 'Sales report', icon: 'pi pi-chart-bar', to: '/reports/sales' }`,charts:`<script setup>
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
</template>`},X=async e=>{try{await navigator.clipboard.writeText(Y[e]),q.add({severity:`success`,summary:`Copied to clipboard`,life:1500})}catch{q.add({severity:`warn`,summary:`Copy failed`,life:2e3})}},Z=[[`static`,`Static`,`Sidebar always visible next to the content. The topbar button hides and shows it.`],[`overlay`,`Overlay`,`Sidebar hidden by default and slides in over the content.`],[`slim`,`Slim`,`A narrow icon rail. Sections open as flyout panels.`],[`slim-plus`,`Slim+`,`Like slim, with a short label under each icon.`],[`reveal`,`Reveal`,`Collapsed to icons; expands while hovered. It can be pinned open.`],[`drawer`,`Drawer`,`Collapsed to icons; the toggle opens it as a full drawer.`],[`horizontal`,`Horizontal`,`Menu runs across the top under the topbar, with dropdowns.`]],re=[[`scheme`,`Color scheme`,`Frosted white or dark glass, following light or dark mode.`],[`dark`,`Dark`,`Dark glass menu and topbar in both modes.`],[`primary`,`Primary`,`Menu and topbar glass tinted in the primary color.`],[`transparent`,`Transparent`,`No panel: the menu sits straight on the aurora.`]],ie=[[`--app-bg`,`Page background`],[`--app-card`,`Cards and panels`],[`--app-border`,`Borders and dividers`],[`--app-text`,`Main text`],[`--app-muted`,`Secondary text`],[`--app-hover`,`Hover background`],[`--app-primary-soft`,`Tinted primary background`],[`--app-primary-text`,`Primary text that reads well in both modes`],[`--p-primary-color`,`PrimeVue primary color`],[`--p-primary-contrast-color`,`Text on top of the primary color`]],Q=a(J[0].id),$;e(()=>{$=new IntersectionObserver(e=>{let t=e.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);t[0]&&(Q.value=t[0].target.id)},{rootMargin:`-80px 0px -65% 0px`}),J.forEach(e=>{let t=document.getElementById(e.id);t&&$.observe(t)})}),f(()=>$?.disconnect());let ae=e=>{document.getElementById(e)?.scrollIntoView({behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),Q.value=e};return(e,a)=>{let f=n(`router-link`);return d(),g(`div`,ee,[u(`article`,te,[a[34]||=h(`<header class="docs-hero card" data-v-f9a27634><span class="eyebrow" data-v-f9a27634>Documentation</span><h1 data-v-f9a27634>Orbit Admin</h1><p class="muted" data-v-f9a27634>A Vue 3 admin template built on PrimeVue 4.5 and Chart.js, with switchable theme presets, colors, menu types and menu themes.</p><div class="hero-meta" data-v-f9a27634><span data-v-f9a27634><i class="pi pi-code" data-v-f9a27634></i> Vue 3.5 · Vite</span><span data-v-f9a27634><i class="pi pi-palette" data-v-f9a27634></i> PrimeVue 4.5 (MIT)</span><span data-v-f9a27634><i class="pi pi-chart-bar" data-v-f9a27634></i> Chart.js 4</span></div></header><section id="introduction" class="card doc-section" data-v-f9a27634><h2 data-v-f9a27634>Introduction</h2><p data-v-f9a27634> Orbit is a set of dashboards, apps, UI-kit pages, e-commerce flows and full-screen pages inside one app shell. Every color in the UI comes from PrimeVue’s design tokens, so the settings in the theme panel (palette button in the topbar) apply to every page at once. </p><p data-v-f9a27634>All data is demo data from <code data-v-f9a27634>src/data/</code>. Sign-in, payments and uploads are visual only; connect them to your backend before using them for real.</p></section>`,2),u(`section`,x,[a[7]||=u(`h2`,null,`Getting started`,-1),a[8]||=u(`p`,null,`You need Node.js 20.19+ or 22.12+ (required by Vite). From the project folder:`,-1),u(`div`,S,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy commands`,onClick:a[0]||=e=>X(`install`)}),u(`pre`,null,[u(`code`,null,c(Y.install),1)])])]),u(`section`,C,[a[9]||=u(`h2`,null,`Folder structure`,-1),u(`div`,w,[u(`pre`,null,[u(`code`,null,c(Y.tree),1)])])]),u(`section`,T,[a[10]||=u(`h2`,null,`Theming`,-1),a[11]||=u(`p`,null,[s(` All look-and-feel settings live in one reactive object, `),u(`code`,null,`layoutConfig`),s(`. Changes are saved to `),u(`code`,null,`localStorage`),s(` under `),u(`code`,null,`orbit.layout`),s(`, so each browser remembers its own choices. To change the defaults for everyone, edit the initial values: `)],-1),u(`div`,E,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy layout config`,onClick:a[1]||=e=>X(`config`)}),u(`pre`,null,[u(`code`,null,c(Y.config),1)])]),a[12]||=u(`h3`,null,`Changing settings from code`,-1),a[13]||=u(`p`,null,[s(`Use the actions from `),u(`code`,null,`useLayout()`),s(`. They update the live theme as well as the saved settings:`)],-1),u(`div`,D,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy layout actions`,onClick:a[2]||=e=>X(`actions`)}),u(`pre`,null,[u(`code`,null,c(Y.actions),1)])]),a[14]||=u(`h3`,null,`Presets and palettes`,-1),a[15]||=u(`p`,null,[u(`code`,null,`src/theme/preset.js`),s(` builds the PrimeVue preset from the chosen base (Aura, Lara or Nora) and swaps in the primary and surface palettes. To add a brand color, add a palette (shades 50–950) to `),u(`code`,null,`customPalettes`),s(` in that file and its name to `),u(`code`,null,`primaryNames`),s(`. `)],-1),u(`div`,O,[u(`pre`,null,[u(`code`,null,c(Y.preset),1)])]),a[16]||=u(`h3`,null,`Styling your own components`,-1),a[17]||=u(`p`,null,`Use these variables instead of fixed colors, so your components follow the theme and dark mode:`,-1),u(`div`,k,[(d(),g(p,null,o(ie,([e,t])=>u(`div`,{key:e,class:`token-row`},[u(`code`,null,c(e),1),u(`span`,A,c(t),1)])),64))]),u(`div`,j,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy CSS example`,onClick:a[3]||=e=>X(`css`)}),u(`pre`,null,[u(`code`,null,c(Y.css),1)])])]),u(`section`,M,[a[18]||=u(`h2`,null,`Menu types`,-1),a[19]||=u(`p`,null,[s(`Set with `),u(`code`,null,`layoutConfig.menuMode`),s(` or `),u(`code`,null,`setMenuMode(value)`),s(`. Screens 991px wide and narrower always use the slide-in menu.`)],-1),u(`div`,N,[(d(),g(p,null,o(Z,([e,t,n])=>u(`div`,{key:e,class:`def-row`},[u(`div`,null,[u(`strong`,null,c(t),1),u(`code`,null,`'`+c(e)+`'`,1)]),u(`span`,P,c(n),1)])),64))])]),u(`section`,F,[a[20]||=u(`h2`,null,`Menu themes`,-1),a[21]||=u(`p`,null,[s(`Set with `),u(`code`,null,`layoutConfig.menuTheme`),s(`.`)],-1),u(`div`,I,[(d(),g(p,null,o(re,([e,t,n])=>u(`div`,{key:e,class:`def-row`},[u(`div`,null,[u(`strong`,null,c(t),1),u(`code`,null,`'`+c(e)+`'`,1)]),u(`span`,ne,c(n),1)])),64))])]),a[35]||=h(`<section id="background-density" class="card doc-section" data-v-f9a27634><h2 data-v-f9a27634>Background &amp; density</h2><p data-v-f9a27634><code data-v-f9a27634>layoutConfig.backdrop</code> sets how much color sits behind the glass panels: <code data-v-f9a27634>&#39;subtle&#39;</code> (the default) gathers a soft glow in the primary color at the top of the screen, <code data-v-f9a27634>&#39;aurora&#39;</code> shows the full two-tone glow, and <code data-v-f9a27634>&#39;plain&#39;</code> turns the glow off and makes the panels solid. </p><p data-v-f9a27634><code data-v-f9a27634>layoutConfig.density</code> set to <code data-v-f9a27634>&#39;compact&#39;</code> lowers the root font size from 14px to 13px. Spacing is in rem, so type, padding and controls shrink together and more rows fit on screen. </p></section>`,1),u(`section`,L,[a[22]||=h(`<h2 data-v-f9a27634>Menu model</h2><p data-v-f9a27634> The navigation comes from <code data-v-f9a27634>src/layout/menu.js</code>. Top-level entries are sections. An item with <code data-v-f9a27634>to</code> links to a route, <code data-v-f9a27634>href</code> opens an external link, and <code data-v-f9a27634>items</code> makes a collapsible group, nested as deep as you need. <code data-v-f9a27634>badge</code> shows a small label, and <code data-v-f9a27634>activeMatch</code> keeps an item highlighted for every route under that path. </p>`,2),u(`div`,R,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy menu example`,onClick:a[4]||=e=>X(`menu`)}),u(`pre`,null,[u(`code`,null,c(Y.menu),1)])])]),u(`section`,z,[a[23]||=h(`<h2 data-v-f9a27634>Adding a page</h2><ol class="steps" data-v-f9a27634><li data-v-f9a27634>Create a component in <code data-v-f9a27634>src/views/</code>. Reuse the global classes <code data-v-f9a27634>page-header</code>, <code data-v-f9a27634>grid</code> (with <code data-v-f9a27634>md-6</code>, <code data-v-f9a27634>xl-3</code> … <code data-v-f9a27634>xl-8</code>) and <code data-v-f9a27634>card</code>.</li><li data-v-f9a27634> Register it in <code data-v-f9a27634>src/router/index.js</code>: in <code data-v-f9a27634>shellRoutes</code> to show it inside the sidebar layout, or in <code data-v-f9a27634>blankRoutes</code> for a full-screen page like sign-in. </li><li data-v-f9a27634>Add a link in <code data-v-f9a27634>src/layout/menu.js</code>.</li></ol>`,2),u(`div`,B,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy page example`,onClick:a[5]||=e=>X(`route`)}),u(`pre`,null,[u(`code`,null,c(Y.route),1)])])]),u(`section`,V,[a[25]||=u(`h2`,null,`Orbit components`,-1),a[26]||=u(`p`,null,[s(` Twenty-six components for admin screens live in `),u(`code`,null,`src/components/orbit/`),s(`. Workflow components: a kanban board with mouse, touch and keyboard drag-and-drop, a roadmap timeline, a file uploader, a stepper, an order tracker and a payment card preview. Data components: a conversion funnel, a gauge, a cohort retention table, a calendar heatmap and a treemap, drawn without an extra chart library. And the basics: stat cards, section cards, page headers, change badges, sparklines, progress rings, avatars, status badges, bar lists, activity feeds, empty states and code blocks. They use the theme's CSS variables, so they follow the primary color, surface, preset, dark mode, background and density settings. `)],-1),a[27]||=u(`p`,null,[u(`code`,null,`main.js`),s(` registers them all, so they work in any template without an import. You can also import them one at a time: `),u(`code`,null,`import { OStatCard } from '@/components/orbit'`),s(`. Each component's props are listed in a comment at the top of its file. `)],-1),u(`p`,null,[t(f,{to:`/uikit/orbit`,class:`doc-link`},{default:r(()=>[...a[24]||=[s(`Open the component gallery for live demos, props and usage`,-1)]]),_:1})])]),u(`section`,H,[a[28]||=u(`h2`,null,`Charts & theme colors`,-1),a[29]||=u(`p`,null,[s(` Chart.js draws on a canvas and can’t read CSS variables. `),u(`code`,null,`useThemeColors()`),s(` returns plain RGB colors for the current theme and refreshes them when the primary color, surface or dark mode changes. `),u(`code`,null,`alpha(color, opacity)`),s(` adds transparency. `)],-1),u(`div`,U,[t(m(_),{icon:`pi pi-copy`,text:``,rounded:``,size:`small`,class:`copy-btn`,"aria-label":`Copy chart example`,onClick:a[6]||=e=>X(`charts`)}),u(`pre`,null,[u(`code`,null,c(Y.charts),1)])])]),a[36]||=h(`<section id="motion" class="card doc-section" data-v-f9a27634><h2 data-v-f9a27634>Motion &amp; search</h2><ul data-v-f9a27634><li data-v-f9a27634><strong data-v-f9a27634>Menu highlight</strong>: <code data-v-f9a27634>useGlider(containerRef, selector)</code> in <code data-v-f9a27634>layout/composables/glider.js</code> moves one highlight to the active item. The sidebar, rail, horizontal bar and the search palette use it.</li><li data-v-f9a27634><strong data-v-f9a27634>Page entrance</strong>: <code data-v-f9a27634>cascade(el)</code> in <code data-v-f9a27634>composables/useMotion.js</code> brings a page’s blocks in one after another: its direct children, with <code data-v-f9a27634>.grid</code> cells taken one by one.</li><li data-v-f9a27634><strong data-v-f9a27634>Numbers</strong>: add <code data-v-f9a27634>v-count-up</code> to any element showing a formatted figure. It keeps the formatting (<code data-v-f9a27634>$98,420</code>, <code data-v-f9a27634>3.86%</code>, <code data-v-f9a27634>84.2k</code>).</li><li data-v-f9a27634><strong data-v-f9a27634>Charts</strong>: <code data-v-f9a27634>theme/chartMotion.js</code> sets the first-draw animation for every chart. Redraws after a theme or data change are instant.</li><li data-v-f9a27634><strong data-v-f9a27634>Theme changes</strong>: the setters from <code data-v-f9a27634>useLayout()</code> run through <code data-v-f9a27634>withReveal()</code>, a View Transition that spreads the new colors from the clicked control.</li><li data-v-f9a27634><strong data-v-f9a27634>Search</strong>: <kbd data-v-f9a27634>⌘K</kbd> or <kbd data-v-f9a27634>Ctrl K</kbd> opens the command palette. Pages come from <code data-v-f9a27634>menu.js</code>; add actions in <code data-v-f9a27634>AppCommandPalette.vue</code>.</li><li data-v-f9a27634><strong data-v-f9a27634>Reduced motion</strong>: with the system setting on, all of the above applies instantly.</li></ul></section><section id="data" class="card doc-section" data-v-f9a27634><h2 data-v-f9a27634>Demo data</h2><p data-v-f9a27634> Each area reads from its own file in <code data-v-f9a27634>src/data/</code> (for example <code data-v-f9a27634>mock.js</code> for the dashboard and customers, <code data-v-f9a27634>shop.js</code> for e-commerce and users). Replace those imports with API calls, ideally from a composable per resource, and keep the page components unchanged. </p></section><section id="deploy" class="card doc-section" data-v-f9a27634><h2 data-v-f9a27634>Deployment</h2><p data-v-f9a27634><code data-v-f9a27634>npm run build</code> writes a static site to <code data-v-f9a27634>dist/</code>. The app uses clean URLs, so the server must answer every path with <code data-v-f9a27634>index.html</code>: on Netlify add <code data-v-f9a27634>public/_redirects</code> with <code data-v-f9a27634>/* /index.html 200</code>, on Nginx use <code data-v-f9a27634>try_files $uri $uri/ /index.html</code>, on Apache <code data-v-f9a27634>FallbackResource /index.html</code>. </p><p data-v-f9a27634> Where you can&#39;t change the server, build with <code data-v-f9a27634>npm run build:hash</code> for <code data-v-f9a27634>/#/page</code> URLs. To serve from a sub-folder, set <code data-v-f9a27634>VITE_BASE=/admin/</code> in <code data-v-f9a27634>.env.local</code> before building. The offline documentation in your download covers more hosts. </p></section>`,3),u(`section`,W,[a[31]||=u(`h2`,null,`License`,-1),a[32]||=u(`p`,null,[s(` Orbit is open source under the `),u(`strong`,null,`MIT License`),s(`, © 2026 Hammad Arshad. Use it in personal and commercial projects and change it freely. Keep the `),u(`code`,null,`LICENSE`),s(` file, with its copyright line, in any copy of Orbit's code; that is how Orbit is credited. A visible "Built with Orbit" link is welcome but not required. `)],-1),t(m(v),{severity:`warn`,icon:`pi pi-exclamation-triangle`},{default:r(()=>[...a[30]||=[s(`Stay on PrimeVue 4.5.x unless you have a PrimeUI license key.`,-1)]]),_:1}),a[33]||=u(`p`,null,[s(` Orbit uses `),u(`strong`,null,`PrimeVue 4.5`),s(`, `),u(`strong`,null,`@primeuix/themes 2`),s(` and `),u(`strong`,null,`PrimeIcons 7`),s(`, all MIT-licensed. PrimeVue 5 moved to the PrimeUI License and needs a license key (a free Community key for eligible small teams, or a paid commercial key). Without one it shows a license notice, so get a key before upgrading. `)],-1)])]),u(`aside`,G,[a[37]||=u(`div`,{class:`toc-title`},`On this page`,-1),(d(),g(p,null,o(J,e=>u(`a`,{key:e.id,href:`#${e.id}`,class:i({active:Q.value===e.id}),"aria-current":Q.value===e.id?`location`:void 0,onClick:l(t=>ae(e.id),[`prevent`])},c(e.title),11,K)),64))])])}}},[[`__scopeId`,`data-v-f9a27634`]]);export{q as default};