<a name="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.jpg" />
  <img src="assets/hero-light.jpg" alt="Orbit Admin: admin dashboard template for Vue 3 and PrimeVue 4. 60 ready-made screens, 26 extra components, 7 menu layouts, 17 colors in light and dark." width="100%" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-7c3aed?style=flat-square" alt="Version 1.0.0" />
  <img src="https://img.shields.io/badge/Vue-3.5-42b883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5" />
  <img src="https://img.shields.io/badge/PrimeVue-4.5-41b883?style=flat-square" alt="PrimeVue 4.5" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Chart.js-4-ff6384?style=flat-square&logo=chartdotjs&logoColor=white" alt="Chart.js 4" />
  <img src="https://img.shields.io/badge/dark_mode-yes-1e1b4b?style=flat-square" alt="Dark mode" />
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-16a34a?style=flat-square" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://hammad-arshad18.github.io/orbit-admin/"><b>Live demo</b></a> ·
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#screens">Screens</a> ·
  <a href="#theming">Theming</a> ·
  <a href="#menu-layouts">Menu layouts</a> ·
  <a href="#components">Components</a> ·
  <a href="#customizing">Customizing</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="../documentation/index.html">Documentation</a> ·
  <a href="../CHANGELOG.md">Changelog</a>
</p>

---

**Orbit** is an admin dashboard template for Vue 3, built on PrimeVue 4. It comes with dashboards, apps, a full e-commerce flow, user management and auth pages, ready to connect to your API. You can restyle the whole app from a settings panel without editing code, and 26 extra components cover the screens admin apps keep needing.

**[Try the live demo →](https://hammad-arshad18.github.io/orbit-admin/)**

<p align="center">
  <img src="assets/theme-tour.gif" alt="Changing the primary color to emerald, sky and rose, switching to dark mode, the Nora preset and the horizontal menu. Each change spreads from the clicked control." width="100%" />
  <br />
  <sub>Every setting applies live and spreads out from the control you clicked. No reload, no rebuild.</sub>
</p>

## Why Orbit

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🎨 One app, many looks</h3>
      Three presets (Aura, Lara, Nora), 17 primary colors, 5 surface tones, light and dark, 3 backgrounds and 2 densities. Charts recolor with the theme.
    </td>
    <td width="33%" valign="top">
      <h3>🧭 Seven menu layouts</h3>
      Static, overlay, slim, slim+, reveal, drawer and horizontal, each in four menu themes. Phones get a slide-in menu automatically.
    </td>
    <td width="33%" valign="top">
      <h3>🧩 26 extra components</h3>
      Kanban, roadmap, funnel, gauge, cohort table, heatmap, treemap, file drop, stepper, order tracker, card preview and more. No extra chart library.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>⌘K Command palette</h3>
      Jump to any page or change any theme setting from the keyboard. Every menu item shows up in it automatically.
    </td>
    <td valign="top">
      <h3>♿ Built for everyone</h3>
      Keyboard support throughout, including drag-and-drop. Visible focus, screen-reader text for visual components, and no motion under reduced motion.
    </td>
    <td valign="top">
      <h3>🚀 Ready to ship</h3>
      Theme presets load on demand, the font is bundled (no CDN), and builds work for sub-folders and hash URLs. A starter edition comes without the demo pages.
    </td>
  </tr>
</table>

## Screens

60 screens, all responsive and all in light and dark.

### Dashboards

| | |
| :---: | :---: |
| <img src="../marketing/screenshots/01-dashboard-ecommerce.png" alt="E-commerce dashboard with revenue, orders, traffic sources and recent orders" /> | <img src="../marketing/screenshots/02-analytics-dark.png" alt="Product analytics dashboard in dark mode with weekly actives, activation gauge, signup funnel and revenue treemap" /> |
| **E-commerce**: revenue, orders, traffic, activity | **Product analytics**: actives, activation, funnel, cohorts |
| <img src="../marketing/screenshots/07-banking-horizontal.png" alt="Banking dashboard with the horizontal menu and Nora preset in teal" /> | <img src="../marketing/screenshots/08-theme-settings.png" alt="Theme settings panel open over the dashboard in rose with the aurora background" /> |
| **Banking**: accounts, card, cash flow, transfers | **Theme settings** panel |

### Apps and e-commerce

| | |
| :---: | :---: |
| <img src="../marketing/screenshots/03-projects-board.png" alt="Projects app with a kanban board" /> | <img src="../marketing/screenshots/04-checkout.png" alt="Four-step checkout with saved addresses and order summary" /> |
| **Projects**: kanban board and roadmap | **Checkout**: four steps with a live card preview |
| <img src="../marketing/screenshots/05-order-history-dark.png" alt="Order history in dark mode with shipment tracking" /> | <img src="../marketing/screenshots/10-login.png" alt="Sign-in page" /> |
| **Order history**: tracking, cancel, invoices | **Auth**: eight sign-in and account screens |

<details>
<summary><b>Full list of screens</b></summary>

| Area | Screens |
| --- | --- |
| Dashboards | E-commerce, Banking, Product analytics |
| Apps | Projects (board, roadmap), Mail (inbox, message, compose), Chat, Files, Task list, CMS (list, two detail layouts, editor) |
| E-commerce | Product overview, Product list, New product, Shopping cart, Checkout, Order history, Order summary, Customers |
| Users | User list, Create user, Account settings |
| Pages | Landing, CRUD, Invoice, About, Help center, FAQ, Contact, Empty, Not found |
| Auth | Login, Register, Forgot password, New password, Verification, Lock screen, Error, Access denied |
| UI kit | Form layout, Input, Button, Table, List, Tree, Panel, Overlay, Media, Menu, Message, File, Chart, Timeline, Misc, Orbit components, Free blocks |
| Start | Documentation |

</details>

### On your phone

<p align="center">
  <img src="../marketing/screenshots/11-mobile-dashboard.png" alt="E-commerce dashboard on a phone" width="250" />
  &nbsp;&nbsp;&nbsp;
  <img src="../marketing/screenshots/12-mobile-orders-dark.png" alt="Order history on a phone in dark mode" width="250" />
</p>

<p align="right"><a href="#top">Back to top ↑</a></p>

## Theming

Same dashboard, six of the many combinations. Change them in the settings panel, from code, or set your defaults in one file.

| | | |
| :---: | :---: | :---: |
| <img src="assets/themes/aura-violet-light.jpg" alt="Aura preset, violet, light" /> | <img src="assets/themes/lara-emerald-dark.jpg" alt="Lara preset, emerald, dark" /> | <img src="assets/themes/nora-sky-light.jpg" alt="Nora preset, sky, zinc surface, light" /> |
| Aura · Violet · Light | Lara · Emerald · Dark | Nora · Sky · Zinc |
| <img src="assets/themes/aura-rose-aurora.jpg" alt="Aura preset, rose, aurora background" /> | <img src="assets/themes/lara-amber-dark-primary.jpg" alt="Lara preset, amber, dark, primary menu theme" /> | <img src="assets/themes/nora-teal-plain-darkmenu.jpg" alt="Nora preset, teal, plain background, dark menu" /> |
| Aura · Rose · Aurora background | Lara · Amber · Dark · Primary menu | Nora · Teal · Plain · Dark menu |

| Setting | Options |
| --- | --- |
| Preset | Aura, Lara, Nora |
| Primary color | violet, indigo, blue, sky, cyan, teal, emerald, green, lime, yellow, amber, orange, red, rose, pink, fuchsia, purple, or your own palette |
| Surface | slate, gray, zinc, neutral, stone |
| Color scheme | light, dark |
| Background | subtle, aurora, plain |
| Density | comfortable, compact |
| Menu theme | color scheme, dark, primary, transparent |

## Menu layouts

| | | |
| :---: | :---: | :---: |
| <img src="assets/menus/static.jpg" alt="Static menu" /> | <img src="assets/menus/slim.jpg" alt="Slim menu" /> | <img src="assets/menus/slim-plus.jpg" alt="Slim plus menu" /> |
| **Static**: always beside the content | **Slim**: icon rail with flyouts | **Slim+**: icons with labels |
| <img src="assets/menus/reveal.jpg" alt="Reveal menu expanded on hover" /> | <img src="assets/menus/drawer.jpg" alt="Drawer menu opened" /> | <img src="assets/menus/overlay.jpg" alt="Overlay menu opened" /> |
| **Reveal**: expands on hover, can pin | **Drawer**: icons that open a full drawer | **Overlay**: slides in over the content |

<p align="center">
  <img src="assets/menus/horizontal.jpg" alt="Horizontal menu across the top with dropdowns" width="66%" />
  <br />
  <b>Horizontal</b>: a top bar with dropdowns
</p>

<p align="right"><a href="#top">Back to top ↑</a></p>

## Components

26 components on top of PrimeVue, all registered globally and all following the theme. Each file starts with its props and an example, and the app's **UI Kit › Orbit components** page has live demos.

<p align="center">
  <img src="assets/command-palette.gif" alt="Opening the command palette with Command K, typing proj to open Projects, then dragging a card from Up next to In progress" width="100%" />
  <br />
  <sub>⌘K palette to the Projects board, then drag-and-drop. It also works by touch (press and hold) and keyboard (Space, arrows, Space).</sub>
</p>

| | |
| :---: | :---: |
| <img src="assets/components/gauge.jpg" alt="Gauge showing 64.8 percent activation against a 70 percent target" /> | <img src="assets/components/treemap.jpg" alt="Treemap of revenue by plan" /> |
| `OGauge`: value against zones and a target | `OTreemap`: proportions you can click into |
| <img src="assets/components/funnel.jpg" alt="Signup funnel with step conversion rates" /> | <img src="assets/components/cohort.jpg" alt="Cohort retention table by signup month" /> |
| `OFunnel`: step-by-step conversion | `OCohortTable`: retention by cohort |
| <img src="assets/components/tracker.jpg" alt="Order tracker with stages, tracking number and scan history" /> | <img src="assets/components/credit-card.jpg" alt="Credit card preview component" /> |
| `OOrderTracker`: stages, carrier, scan history | `OCreditCard`: live card preview that flips and tilts |

<p align="center"><img src="assets/components/roadmap.jpg" alt="Roadmap timeline with groups, progress bars, milestones and a today line" width="100%" /><br /><code>ORoadmap</code>: timeline with groups, progress, milestones and a today line</p>

<p align="center"><img src="assets/components/heatmap.jpg" alt="Calendar heatmap of daily signups" width="100%" /><br /><code>OCalendarHeatmap</code>: a year of daily activity</p>

<p align="center"><img src="assets/components/stepper.jpg" alt="Stepper with completed, current and upcoming steps" width="80%" /><br /><code>OStepper</code>: multi-step progress for checkout and onboarding</p>

<details>
<summary><b>All 26 components</b></summary>

| Component | What it does |
| --- | --- |
| `OKanban`, `OKanbanCard` | Board with mouse, touch and keyboard drag-and-drop, work-in-progress limits and quick add |
| `ORoadmap` | Timeline with groups, progress, milestones, overdue striping, a today line and tooltips |
| `OFileDrop` | Uploader with per-file progress, type and size checks, and a hook for your upload function |
| `OStepper` | Multi-step progress; collapses to dots in narrow spaces |
| `OOrderTracker` | Shipment stages, carrier, copyable tracking number and scan history |
| `OCreditCard` | Card preview that detects the network, masks digits, tilts and flips to the security code |
| `OFunnel` | Conversion funnel with drop-off bands and step rates |
| `OGauge` | Arc gauge with zones, a target tick and an animated figure |
| `OCohortTable` | Retention grid with a weighted average row |
| `OCalendarHeatmap` | Year of daily values in five levels, with tooltips |
| `OTreemap` | Squarified treemap with clickable tiles |
| `OBarList` | Ranked list with proportional bars |
| `OSparkline` | Small trend line |
| `OProgressRing` | Circular progress with a label |
| `OStatCard` | Headline figure with change badge and trend line; counts up on first view |
| `ODeltaBadge` | Up or down change, colored by whether it's good news |
| `OStatusBadge` | Status pill with a dot |
| `OCard` | Section card with title, subtitle, actions and footer |
| `OPageHeader` | Page title, description and actions |
| `OAvatar`, `OAvatarGroup` | Initials or photo avatars with status, and stacked groups |
| `OUserCell` | Avatar with name and detail, for tables |
| `OActivityFeed` | Timeline of events |
| `OEmptyState` | Friendly empty screen with an action |
| `OCodeBlock` | Code sample with copy button |

</details>

<p align="right"><a href="#top">Back to top ↑</a></p>

## Quick start

You need [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with instant reload |
| `npm run build` | Production build in `dist/` |
| `npm run build:hash` | Production build with `/#/page` URLs |
| `npm run preview` | Serve the production build locally |
| `npm run lint` / `lint:fix` | Check (and fix) the code with ESLint |
| `npm run release` | Build the download zip (see [Releases](#releases)) |

## Tech stack

| | |
| --- | --- |
| Framework | Vue 3.5 with `<script setup>`, Vue Router 5 |
| UI library | PrimeVue 4.5.5 with PrimeUIX themes, PrimeIcons 7 (all MIT) |
| Charts | Chart.js 4, recolored live with the theme |
| Build | Vite 8 |
| Font | Mona Sans, bundled via Fontsource (SIL OFL) |
| Code quality | ESLint with the Vue plugin, EditorConfig |
| Browsers | Current Chrome, Edge, Firefox and Safari (16.2+), desktop and mobile |

## Customizing

<details>
<summary><b>Set the default theme</b></summary>

Edit the starting values in `src/layout/composables/layout.js`:

```js
export const layoutConfig = reactive({
    preset: 'aura',          // 'aura' | 'lara' | 'nora'
    primary: 'violet',
    surface: 'slate',
    darkMode: false,
    menuMode: 'static',      // static | overlay | slim | slim-plus | reveal | drawer | horizontal
    menuTheme: 'scheme',     // scheme | dark | primary | transparent
    backdrop: 'subtle',      // subtle | aurora | plain
    density: 'comfortable',  // comfortable | compact
    ...load()                // this browser's saved choices win
});
```

Each browser saves its own choices under `orbit.layout` in local storage. Clear it to see changed defaults.
</details>

<details>
<summary><b>Add your brand color</b></summary>

In `src/theme/preset.js`:

```js
export const customPalettes = {
    brand: { 50: '#eef6ff', 100: '#d9eaff', 200: '#bcdaff', 300: '#8ec3ff', 400: '#59a1ff', 500: '#337dfc',
             600: '#1d5ef1', 700: '#1549de', 800: '#183db4', 900: '#1a378e', 950: '#152356' }
};
export const primaryNames = ['brand', 'violet', 'indigo' /* … */];
```

It appears in the settings panel and the ⌘K palette, and `primary: 'brand'` makes it the default.
</details>

<details>
<summary><b>Add a page</b></summary>

```js
// 1. src/views/reports/Sales.vue (copy src/views/pages/Empty.vue)

// 2. src/router/index.js, inside shellRoutes
{ path: 'reports/sales', component: v('reports/Sales'), meta: { title: 'Sales report' } },

// 3. src/layout/menu.js
{ label: 'Sales report', icon: 'pi pi-chart-bar', to: '/reports/sales' }
```

```vue
<template>
    <OPageHeader title="Sales report" description="Revenue by channel and region." />
    <div class="grid">
        <OStatCard class="md-6 xl-3" label="Revenue" value="$98,420" :delta="12.4" />
        <OCard class="xl-8" title="By channel">…</OCard>
    </div>
</template>
```
</details>

<details>
<summary><b>Change settings from code</b></summary>

```js
import { useLayout } from '@/layout/composables/layout';

const { setPrimary, setPreset, setMenuMode, toggleDarkMode } = useLayout();
setPrimary('emerald', event);   // pass the click event to start the reveal there
setPreset('nora');
setMenuMode('horizontal');
toggleDarkMode();
```
</details>

<details>
<summary><b>Connect your data</b></summary>

Pages read demo data from `src/data/`. Replace those imports with your API calls, for example a composable per resource. The sign-in, payment and upload screens are interfaces only; wire them to your backend and protect routes with a `router.beforeEach` guard.
</details>

## Deployment

`npm run build` writes a static site to `dist/`. The app uses clean URLs, so the server must answer every path with `index.html`:

| Host | Setting |
| --- | --- |
| Netlify | `public/_redirects`: `/*  /index.html  200` |
| Vercel | `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }` |
| Nginx | `try_files $uri $uri/ /index.html;` |
| Apache | `FallbackResource /index.html` |
| Cloudflare Pages | Works as is |
| GitHub Pages, plain file hosting | Build with `npm run build:hash` |

To serve from a sub-folder such as `/admin/`, set `VITE_BASE=/admin/` in `.env.local` before building.

## Project structure

<details>
<summary><b>Folders</b></summary>

```
├── src/
│   ├── main.js                  PrimeVue setup, theme, global components
│   ├── router/                  shell routes and full-screen routes
│   ├── theme/                   presets, palettes, chart motion
│   ├── layout/                  shell, menus, topbar, settings panel, ⌘K palette, menu.js
│   ├── components/orbit/        the 26 Orbit components
│   ├── composables/             theme colors for charts, motion helpers
│   ├── directives/              v-count-up
│   ├── assets/styles.css        layout, utilities, CSS variables
│   ├── data/                    demo data, one file per area
│   ├── utils/                   formatting and card helpers
│   └── views/                   pages, one folder per area
├── public/                      favicon and illustrations
├── documentation/               offline documentation
├── scripts/                     release script and starter-edition files
├── marketing/                   store listing kit (not in the zip)
└── .github/                     this README and its images
```
</details>

## Releases

```bash
npm run release
```

Builds `release/orbit-admin-<version>.zip`:

| In the zip | What it is |
| --- | --- |
| `orbit-admin/` | The full template with every demo page |
| `orbit-admin-starter/` | Shell, theme and components with only the essential pages |
| `documentation/` | Offline documentation |
| `LICENSE`, `CHANGELOG.md`, `THIRD-PARTY-NOTICES.md` | License, release notes, open-source credits |

The script lints and builds both projects first and stops if either fails. Listing copy, store images and per-store checklists are in [`marketing/`](../marketing/README.md).

## License

Orbit is free and open source under the [MIT License](../LICENSE), © 2026 [Hammad Arshad](https://github.com/Hammad-arshad18). You can use it in personal and commercial projects, change it, and share or sell what you build with it.

**Credit is the one condition.** Any copy of Orbit's code, whole or in large part, must keep the copyright line and the license text. The simplest way is to keep the `LICENSE` file in your project.

A visible credit is welcome but not required, for example in your footer or about page:

```html
Built with <a href="https://github.com/Hammad-arshad18/orbit-admin">Orbit</a> by Hammad Arshad
```

Orbit's code, illustrations and design are original. It's built on MIT-licensed Vue, PrimeVue and Chart.js and the OFL-licensed Mona Sans font, which keep their own licenses; see [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md). Demo people, companies and figures are made up.

<p align="right"><a href="#top">Back to top ↑</a></p>
