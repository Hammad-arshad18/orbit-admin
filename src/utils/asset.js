/** Path to a file in public/, correct when the app is deployed under a sub-folder (vite.config.js `base`). */
export const asset = (path) => import.meta.env.BASE_URL + String(path).replace(/^\//, '');
