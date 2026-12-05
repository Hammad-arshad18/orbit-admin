import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import AppLayout from '@/layout/AppLayout.vue';
import { navState } from './navState';

// Every view, lazy-loaded; `v('apps/Chat')` → src/views/apps/Chat.vue
const views = import.meta.glob('../views/**/*.vue');
const v = (path) => {
    const loader = views[`../views/${path}.vue`];
    if (!loader) throw new Error(`View not found: src/views/${path}.vue`);
    return loader;
};

/** Pages rendered inside the app shell (sidebar + topbar). Add yours here and in src/layout/menu.js. */
const shellRoutes = [
    { path: '', name: 'dashboard', component: v('Dashboard'), meta: { title: 'Dashboard' } },
    { path: 'pages/empty', component: v('pages/Empty'), meta: { title: 'Empty page' } },
    { path: 'pages/help', component: v('pages/Help'), meta: { title: 'Help center' } },
    { path: 'pages/contact', component: v('pages/Contact'), meta: { title: 'Contact us' } },
    { path: 'users/settings', component: v('users/Settings'), meta: { title: 'Account settings' } }
];

/** Full-screen pages without the app shell. */
const blankRoutes = [
    { path: '/auth/login', component: v('auth/Login'), meta: { title: 'Sign in' } },
    { path: '/auth/register', component: v('auth/Register'), meta: { title: 'Create account' } },
    { path: '/auth/forgot-password', component: v('auth/ForgotPassword'), meta: { title: 'Forgot password' } },
    { path: '/auth/new-password', component: v('auth/NewPassword'), meta: { title: 'New password' } },
    { path: '/auth/verification', component: v('auth/Verification'), meta: { title: 'Verification' } },
    { path: '/auth/lock-screen', component: v('auth/LockScreen'), meta: { title: 'Locked' } },
    { path: '/auth/error', component: v('auth/Error'), meta: { title: 'Error' } },
    { path: '/auth/access', component: v('auth/AccessDenied'), meta: { title: 'Access denied' } },
    { path: '/pages/not-found', component: v('pages/NotFound'), meta: { title: 'Not found' } }
];

// Clean URLs need the server to send index.html for every path (see the deployment
// notes in the documentation). On hosts that can't do that, build with
// VITE_ROUTER_MODE=hash to get /#/path URLs instead.
const base = import.meta.env.BASE_URL;
const history = import.meta.env.VITE_ROUTER_MODE === 'hash' ? createWebHashHistory(base) : createWebHistory(base);

const router = createRouter({
    history,
    routes: [
        { path: '/', component: AppLayout, children: shellRoutes },
        ...blankRoutes,
        { path: '/:pathMatch(.*)*', component: v('pages/NotFound'), meta: { title: 'Not found' } }
    ],
    scrollBehavior: () => ({ top: 0 })
});

// Slow page loads keep the logo's satellite circling (see AppLogo.vue)
let slowLoad;
const settle = () => {
    clearTimeout(slowLoad);
    navState.loading = false;
};
router.beforeEach(() => {
    clearTimeout(slowLoad);
    slowLoad = setTimeout(() => (navState.loading = true), 150);
});
router.onError(settle);

router.afterEach((to, from, failure) => {
    settle();
    if (!failure && to.path !== from.path) navState.count++;
    document.title = to.meta.title ? `${to.meta.title} · Orbit` : 'Orbit Admin';
});

export default router;
