<p align="center">
  <img src="../marketing/store/cover-2560x1440.png" alt="Orbit Admin: e-commerce dashboard in light mode and product analytics in dark mode" width="100%" />
</p>

# Orbit Admin

An admin dashboard template for **Vue 3** and **PrimeVue 4**: 60 screens, 26 extra components, seven menu layouts, and a theme that changes from a settings panel. Presets, colors, dark mode, menu type and menu theme all switch live.

This is the development repository. Buyers get the zip that `npm run release` builds; see [Releases](#releases).

## Screens

| | |
| --- | --- |
| ![E-commerce dashboard](../marketing/screenshots/01-dashboard-ecommerce.png) | ![Product analytics in dark mode](../marketing/screenshots/02-analytics-dark.png) |
| E-commerce dashboard | Product analytics, dark mode |
| ![Projects kanban board](../marketing/screenshots/03-projects-board.png) | ![Checkout](../marketing/screenshots/04-checkout.png) |
| Projects: kanban board and roadmap | Four-step checkout |
| ![Order history in dark mode](../marketing/screenshots/05-order-history-dark.png) | ![Orbit components gallery](../marketing/screenshots/06-components.png) |
| Order history with shipment tracking | Component gallery |
| ![Banking dashboard with horizontal menu](../marketing/screenshots/07-banking-horizontal.png) | ![Theme settings panel](../marketing/screenshots/08-theme-settings.png) |
| Banking, horizontal menu, Nora preset | Theme settings |
| ![Command palette](../marketing/screenshots/09-command-palette-dark.png) | ![Sign-in page](../marketing/screenshots/10-login.png) |
| ⌘K command palette | Sign in |

<p align="center">
  <img src="../marketing/screenshots/11-mobile-dashboard.png" alt="Dashboard on a phone" width="260" />
  &nbsp;&nbsp;
  <img src="../marketing/screenshots/12-mobile-orders-dark.png" alt="Order history on a phone in dark mode" width="260" />
</p>

## What's inside

- **Dashboards:** e-commerce, banking and product analytics
- **Apps:** projects (kanban and roadmap), mail, chat, files, task list, CMS
- **E-commerce:** checkout, order history, products, cart, customers, order summary
- **Pages:** auth (8 screens), user management, landing, CRUD, invoice, help, FAQ, contact
- **UI kit:** a page for every PrimeVue component group, plus free blocks
- **26 Orbit components:** kanban, roadmap, funnel, gauge, cohort table, calendar heatmap, treemap, file drop, stepper, order tracker, credit card preview and more
- **Theme:** Aura, Lara and Nora presets, 17 primary colors, 5 surfaces, light and dark, 7 menu types, 4 menu themes, ⌘K palette, reduced-motion support

## Run it

Needs Node.js 20.19 or newer (22 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint       # ESLint
```

## Repository layout

| Path | What it is |
| --- | --- |
| `src/` | The app: layout, theme, components, pages and demo data |
| `public/` | Favicon and illustrations |
| `documentation/` | Offline buyer documentation (`index.html`) |
| `scripts/release.mjs` | Builds the buyer zip; `scripts/starter/` holds the starter edition's own files |
| `marketing/` | Seller kit: listing copy, store images, screenshots. Never shipped to buyers |
| `README.md`, `LICENSE.md`, `CHANGELOG.md`, `THIRD-PARTY-NOTICES.md` | Shipped to buyers |

## Releases

```bash
npm run release
```

This writes `release/orbit-admin-<version>.zip` with the full project, a starter project without the demo pages, and the documentation. It lints and builds both projects first. See `marketing/README.md` for store checklists.

## License

Commercial. See [`LICENSE.md`](../LICENSE.md). Built on MIT-licensed Vue, PrimeVue and Chart.js; see [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).
