import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => ({
    // Set VITE_BASE=/admin/ (in .env.local) when the app isn't served from the site root
    base: loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '').VITE_BASE || '/',
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    // Views are lazy-loaded, so scan them all up front; otherwise Vite finds
    // new PrimeVue imports page by page and reloads the browser each time.
    optimizeDeps: {
        entries: ['index.html', 'src/**/*.vue']
    },
    build: {
        rolldownOptions: {
            output: {
                // Vue and the router change less often than the app, so they get their own
                // file that browsers keep cached across your releases. Everything else is
                // split per page automatically.
                codeSplitting: {
                    groups: [{ name: 'vue', test: /node_modules[\\/](vue|@vue|vue-router)[\\/]/ }]
                }
            }
        }
    },
    server: {
        port: 5173
    }
}));
