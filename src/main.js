import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import ConfirmationService from 'primevue/confirmationservice';
import Tooltip from 'primevue/tooltip';
import countUp from './directives/countUp';
import OrbitComponents from './components/orbit';
import './theme/chartMotion';

import App from './App.vue';
import router from './router';
import { layoutConfig } from './layout/composables/layout';
import { createPreset, loadPreset } from './theme/preset';

import '@fontsource-variable/mona-sans/wdth.css'; // self-hosted, so the app works offline and sends nothing to font CDNs
import 'primeicons/primeicons.css';
import './assets/styles.css';

const app = createApp(App);

app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: createPreset(await loadPreset(layoutConfig.preset), layoutConfig), // preset, primary and surface from the saved settings
        options: { darkModeSelector: '.app-dark' }
    }
});
app.use(ToastService);
app.use(ConfirmationService);
app.directive('tooltip', Tooltip);
app.directive('count-up', countUp);
app.use(OrbitComponents); // <OStatCard>, <OCard>, … usable in any template

app.mount('#app');
