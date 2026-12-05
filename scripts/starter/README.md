# Orbit Admin starter

The Orbit app shell with nothing in it you'll need to delete: the layout with all seven menu types, the theme settings, the ⌘K command palette, the 26 Orbit components, a dashboard to start from, account settings, help, contact, the auth pages and the not-found page.

The full template (`orbit-admin/` in your download) has every demo page. Copy any page you want from its `src/views/` folder into this project, along with the file it imports from `src/data/`, and add it to the router and menu.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint     # check the code
```

## First changes

| To | Edit |
| --- | --- |
| Add a page | Copy `src/views/pages/Empty.vue`, register it in `src/router/index.js` |
| Add it to the menu | `src/layout/menu.js` (the ⌘K palette picks it up too) |
| Change the default look | `src/layout/composables/layout.js` (preset, colors, menu type, menu theme) |
| Use your data | Replace `src/data/` with calls to your API |
| Change the logo | `src/layout/AppLogo.vue` and `public/favicon.svg` |

The full guide is in `documentation/index.html` in your download.
