# Selling Orbit: seller kit

This folder is for you, the seller. It is never included in the buyer's download.

| Path | What it is |
| --- | --- |
| `listing.md` | Title, description, feature list, tech specs and tags to paste into store forms |
| `store/themeforest-preview-590x300.jpg` | ThemeForest main preview image |
| `store/thumbnail-80x80.png` | Square thumbnail (ThemeForest and others) |
| `store/cover-2560x1440.png` | 16:9 cover for Gumroad, Lemon Squeezy and social posts |
| `store/cover-1820x1214.png` | 3:2 cover for Creative Market |
| `screenshots/` | 12 PNG screenshots at 2× (3200×2000; phone shots 1170×2532) |
| `screenshots-jpg/` | The same as JPEG, for stores that want JPEG. Not kept in git; make it with the command below |
| `cover.html` | Source of the cover images; edit the text and re-render |

## Make the download

```bash
npm run release
```

This writes `release/orbit-admin-<version>.zip` with the full project, the starter, the offline documentation, `LICENSE`, `CHANGELOG.md` and `THIRD-PARTY-NOTICES.md`. It lints and builds both projects first and stops if either fails. Source for the starter's own files is in `scripts/starter/`.

For a new version: update `version` in `package.json`, add an entry to `CHANGELOG.md` and the version in `documentation/index.html`, then run the release again.

## Before you list: things only you can do

1. **Know the license.** Orbit is open source under the MIT License (`LICENSE`, © 2026 Hammad Arshad). Anyone may use, change and sell it as long as the copyright line and license text stay with the code. Listing it on a store is still allowed, but the same code is free on GitHub, so a paid listing should sell something extra, such as support, a hosted demo or premium add-ons. Many stores, ThemeForest included, don't accept items whose source is freely available; check each store's rules first.
2. **Set the copyright name.** The footer says "© 2026 Orbit Admin" (`src/layout/AppLayout.vue`) and the auth pages say "© 2026 Orbit Labs" (`src/components/AuthShell.vue`). Change them to your business name if you prefer.
3. **Check the name.** "Orbit" is a common product name. Search the store you're listing on and your country's trademark register before you commit to it.
4. **Put up a live demo.** Every store expects one. Build with `npm run build` and deploy `dist/` to a free static host. The host must send `index.html` for every path; the offline documentation's Deployment section lists the setting for each host. Use the demo link in the listing.
5. **Decide support terms** and fill in the support section of `listing.md`.
6. **Pick prices.** Look at what comparable Vue admin templates charge on the store you list on, for both standard and extended licenses.

## Store notes

### PrimeStore (PrimeTek)

PrimeStore sells PrimeTek's own templates. I found no program for outside sellers, so ask PrimeTek directly (primefaces.org contact page) before planning around it. Orbit is an independent template. Don't describe it as a PrimeTek product or use their template names.

### ThemeForest (Envato)

- Category: Site Templates › Admin Templates.
- Upload: the 590×300 JPEG preview, the 80×80 thumbnail, a ZIP of screenshots (`screenshots-jpg/`), the main download ZIP and the live demo URL.
- Reviewers check for a documentation file (included), working demo, clean code, no console errors and that every asset is licensed (see `THIRD-PARTY-NOTICES.md`; all images are original SVG).
- Envato normally requires exclusive or at least non-free items; check whether an MIT-licensed project is accepted before you upload.
- Check Envato's current item preparation guide before uploading; sizes and rules change.

### Creative Market

- Category: Templates › Websites, or UI Kits.
- Images: 3:2, at least 1820×1214 (`store/cover-1820x1214.png`, plus screenshots).
- Creative Market's own licenses apply to buyers there.

### Gumroad, Lemon Squeezy, Paddle (your own storefront)

- Cover: `store/cover-2560x1440.png`.
- Upload the release ZIP as the product file.
- The MIT `LICENSE` travels with the code. Lemon Squeezy and Paddle can still sell support plans or add-ons.
- You handle tax registration only if the platform doesn't act as merchant of record. Lemon Squeezy and Paddle do; Gumroad does for most sales. Check the current terms.

## Re-taking screenshots

The images were made from a production build with headless Chrome at 1600×1000 (2×) with reduced motion on, so nothing was mid-animation. To redo them, run `npm run build && npx vite preview --port 4190`, then open each page in a 1600×1000 browser window. Theme choices for each shot are in the file names.

To make the JPEG copies (macOS):

```bash
mkdir -p marketing/screenshots-jpg
for f in marketing/screenshots/*.png; do sips -s format jpeg -s formatOptions 88 "$f" --out "marketing/screenshots-jpg/$(basename "$f" .png).jpg"; done
```
