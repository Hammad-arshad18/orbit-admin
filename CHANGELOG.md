# Changelog

All notable changes to Orbit are listed here. Versions follow [semantic versioning](https://semver.org): a major version means you may need to change your code when you update.

## 1.0.0 (2026-12-05)

First release.

### Dashboards and apps
- E-commerce, banking and product analytics dashboards
- Apps: CMS (list, detail, edit), chat, files, mail, projects (kanban board and roadmap) and task list

### E-commerce
- Product overview, product list, new product, shopping cart, customers and order summary
- Four-step checkout: saved addresses, address lookup, delivery dates, discount codes, card entry with checks and a live card preview, review and confirmation
- Order history with search, status filters, shipment tracking, cancel with confirmation, invoice and reorder

### Pages
- Landing, CRUD, invoice, about, help center, FAQ, contact, empty and not found
- Auth: login, register, forgot password, new password, verification, lock screen, error and access denied
- User management: list, create and account settings

### Components
- 26 Orbit components, including kanban board, roadmap, funnel, gauge, cohort table, calendar heatmap, treemap, file drop, stepper, order tracker and credit card preview
- UI kit pages for every PrimeVue component group, plus free blocks

### Theme and layout
- Aura, Lara and Nora presets, 17 primary colors, 5 surface colors, light and dark mode
- Seven menu types (static, overlay, slim, slim+, reveal, drawer, horizontal) and four menu themes
- Background and density settings, saved per browser
- ⌘K / Ctrl K command palette
- Motion: gliding menu highlight, page entrance, counting figures, chart intros and theme reveals, all off under reduced motion

### Project
- Starter version with the app shell and auth pages only
- Self-hosted font; works offline with no requests to font CDNs
- Theme presets load on demand
- Sub-folder deployment (`VITE_BASE`) and hash routing (`npm run build:hash`)
- ESLint setup (`npm run lint`)
