# Orbit Admin

An admin dashboard template built with Vue 3, PrimeVue 4 (MIT) and Chart.js. Version 1.0.0; see `CHANGELOG.md`.

Live demo: https://hammad-arshad18.github.io/orbit-admin/

## Run it

Needs Node.js 20.19 or newer (22 LTS recommended).

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run build:hash   # same, with /#/page URLs for hosts without a fallback to index.html
npm run lint         # ESLint
```

Full documentation, including deployment, theming and updating, is in `documentation/index.html` in your download and at `/docs` in the running app.

## What's inside

| Path | Purpose |
| --- | --- |
| `src/theme/preset.js` | Theme presets (Aura, Lara, Nora) with the selected primary and surface palettes |
| `src/layout/` | App shell: sidebar, slim rail, horizontal menu, topbar, theme configurator, menu model (`menu.js`) |
| `src/layout/composables/layout.js` | Layout settings (preset, primary, surface, dark mode, menu type, menu theme, background, density), saved to localStorage |
| `src/components/orbit/` | Orbit components. Workflow: `OKanban` (+ `OKanbanCard`), `ORoadmap`, `OFileDrop`, `OStepper`, `OOrderTracker`, `OCreditCard`. Data and charts: `OFunnel`, `OGauge`, `OCohortTable`, `OCalendarHeatmap`, `OTreemap`. Basics: `OStatCard`, `OCard`, `OPageHeader`, `ODeltaBadge`, `OSparkline`, `OProgressRing`, `OAvatar`, `OAvatarGroup`, `OUserCell`, `OStatusBadge`, `OBarList`, `OActivityFeed`, `OEmptyState`, `OCodeBlock`. Registered app-wide in `main.js`; live demos, props and usage at UI Kit › Orbit components (`/uikit/orbit`) |
| `src/composables/useThemeColors.js` | Gives charts colors that follow the live theme |
| `src/assets/styles.css` | Layout and utility styles built on PrimeVue's CSS variables |
| `src/views/` | Dashboards, apps (CMS, chat, files, mail, tasks), UI kit, blocks, pages, auth, e-commerce, user management, docs |
| `src/data/` | Demo data, one file per area; replace with your API calls |
| `.env.example` | Build settings: sub-folder deployment (`VITE_BASE`) and hash routing |

## Design

- **Aurora glass**: a soft glow in the chosen color sits behind the app. The Background setting picks how much: Subtle (the default, a single-hue glow at the top of the screen), Aurora (the full glow, with a second tone turned ~55° round the color wheel) or Plain (no glow, solid panels). The sidebar, the floating topbar and every card are frosted glass over it, and line charts cast a soft glow in their own color. The menu theme tints the sidebar and topbar glass: Color scheme, Dark, Primary, or Transparent (no panel).
- **Type**: Mona Sans throughout, bundled with the app (no font CDN); page titles, card titles and key figures use its wide cut (`--display-stretch`).
- **Shape**: cards are flat with hairline borders. Corner sizes follow the preset (Nora squarer, Lara a little softer); see `:root[data-preset=…]` in `styles.css`.
- **Labels**: sentence case everywhere, no all-caps.
- **Motion**: the menu highlight glides to the active page, pages come in block by block, figures count up, charts draw in on first view, theme changes spread out in a circle from the button you clicked, and the logo's satellite orbits on each navigation. All of it switches off with the system's reduced-motion setting.
- **Search**: ⌘K (Ctrl K) opens a command palette to jump to any page or change the theme.

## Customizing

- **Look and feel**: change the defaults (`preset`, `primary`, `surface`, `menuMode`, `menuTheme`) in `layout.js`, or use the palette button in the topbar.
- **Menu types**: static, overlay, slim, slim+, reveal, drawer, horizontal. Screens 991px and narrower always use the slide-in menu.
- **Menu themes**: color scheme, dark, primary, transparent. They tint the sidebar and topbar glass.
- **Background and density**: `backdrop` is `subtle`, `aurora` or `plain`; `density` is `comfortable` or `compact` (13px root size for denser screens).
- **Orbit components**: use `<OStatCard>`, `<OCard>` and the rest in any template, or import them one by one with `import { OStatCard } from '@/components/orbit'`. They follow every theme setting. See `/uikit/orbit` for demos and props.
  - **Kanban board** with mouse, touch (press and hold) and keyboard drag-and-drop, work-in-progress limits and quick add.
  - **Roadmap** timeline with groups, progress, milestones, a today line and tooltips.
  - **Funnel**, **gauge**, **cohort retention table**, **calendar heatmap** and **treemap**, drawn in SVG and CSS with no extra chart library.
  - **File drop** uploader with per-file progress, type and size checks, and a hook for your own upload function.
  - **Stepper**, **order tracker** (stages, tracking number, scan history) and a live **credit card** preview with card helpers in `src/utils/card.js`.
- **Checkout** (`/ecommerce/checkout`) is a four-step flow with saved addresses, address lookup, delivery dates, discount codes, card entry with checks and an order confirmation. **Order history** (`/ecommerce/orders`) is a list with a detail pane: shipment tracking, cancel with confirmation, invoices and reorder.
- **Product analytics dashboard** (`/dashboards/analytics`) and **Projects** app (`/apps/projects`, board and roadmap views) show the advanced components on real screens.
- **Menu**: edit `src/layout/menu.js`; nested `items` become collapsible groups.
- **New page**: add a view in `src/views/`, register it in `src/router/index.js`, and link it in `menu.js`.

## Note on PrimeVue versions

This project uses **PrimeVue 4.5.x on purpose**. PrimeVue 5 changed its license to the PrimeUI License, which needs a license key: a free Community key for small teams, or a paid one otherwise. Upgrading would mean getting a key first.

## License

[MIT](LICENSE), © 2026 Hammad Arshad (https://github.com/Hammad-arshad18). Use it in personal or commercial projects and change it as you like. Keep the `LICENSE` file, with its copyright line, in any copy of Orbit's code: that is how Orbit is credited. A visible "Built with Orbit" link is welcome but not required.

Orbit is built on open-source packages that keep their own licenses; see `THIRD-PARTY-NOTICES.md`.
