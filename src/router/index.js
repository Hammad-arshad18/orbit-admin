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

/** Pages rendered inside the app shell (sidebar + topbar). */
const shellRoutes = [
    // Dashboards
    { path: '', name: 'dashboard-ecommerce', component: v('dashboards/Ecommerce'), meta: { title: 'E-Commerce dashboard' } },
    { path: 'dashboards/banking', name: 'dashboard-banking', component: v('dashboards/Banking'), meta: { title: 'Banking dashboard' } },
    { path: 'dashboards/analytics', name: 'dashboard-analytics', component: v('dashboards/Analytics'), meta: { title: 'Product analytics' } },

    // Apps
    { path: 'apps/cms/list', component: v('apps/cms/CmsList'), meta: { title: 'Content' } },
    { path: 'apps/cms/detail', component: v('apps/cms/CmsDetail'), meta: { title: 'Article' } },
    { path: 'apps/cms/detail-2', component: v('apps/cms/CmsDetail2'), meta: { title: 'Article (wide)' } },
    { path: 'apps/cms/edit', component: v('apps/cms/CmsEdit'), meta: { title: 'Edit article' } },
    { path: 'apps/chat', component: v('apps/Chat'), meta: { title: 'Chat' } },
    { path: 'apps/files', component: v('apps/Files'), meta: { title: 'Files' } },
    {
        path: 'apps/mail',
        component: v('apps/mail/MailLayout'),
        meta: { title: 'Mail' },
        children: [
            { path: '', redirect: '/apps/mail/inbox' },
            { path: 'compose', component: v('apps/mail/MailCompose'), meta: { title: 'Compose' } },
            { path: 'message/:id', component: v('apps/mail/MailDetail'), meta: { title: 'Message' } },
            { path: ':folder', component: v('apps/mail/MailList'), meta: { title: 'Mail' } }
        ]
    },
    { path: 'apps/tasks', component: v('apps/TaskList'), meta: { title: 'Tasks' } },
    { path: 'apps/projects', component: v('apps/Projects'), meta: { title: 'Projects' } },

    // UI kit
    ...[
        ['form-layout', 'FormLayout', 'Form layout'],
        ['input', 'Input', 'Input'],
        ['button', 'Button', 'Button'],
        ['table', 'Table', 'Table'],
        ['list', 'List', 'List'],
        ['tree', 'Tree', 'Tree'],
        ['panel', 'Panel', 'Panel'],
        ['overlay', 'Overlay', 'Overlay'],
        ['media', 'Media', 'Media'],
        ['menu', 'Menu', 'Menu'],
        ['message', 'Message', 'Message'],
        ['file', 'File', 'File'],
        ['charts', 'Charts', 'Charts'],
        ['timeline', 'Timeline', 'Timeline'],
        ['misc', 'Misc', 'Misc'],
        ['orbit', 'OrbitComponents', 'Orbit components']
    ].map(([path, file, title]) => ({ path: `uikit/${path}`, component: v(`uikit/${file}`), meta: { title } })),

    // Blocks
    { path: 'blocks', component: v('blocks/FreeBlocks'), meta: { title: 'Free blocks' } },

    // Pages
    { path: 'pages/crud', component: v('pages/Crud'), meta: { title: 'CRUD' } },
    { path: 'pages/invoice', component: v('pages/Invoice'), meta: { title: 'Invoice' } },
    { path: 'pages/about', component: v('pages/About'), meta: { title: 'About us' } },
    { path: 'pages/help', component: v('pages/Help'), meta: { title: 'Help center' } },
    { path: 'pages/empty', component: v('pages/Empty'), meta: { title: 'Empty page' } },
    { path: 'pages/faq', component: v('pages/Faq'), meta: { title: 'FAQ' } },
    { path: 'pages/contact', component: v('pages/Contact'), meta: { title: 'Contact us' } },

    // E-commerce
    { path: 'ecommerce/product-overview', component: v('ecommerce/ProductOverview'), meta: { title: 'Product overview' } },
    { path: 'ecommerce/products', component: v('ecommerce/ProductList'), meta: { title: 'Products' } },
    { path: 'ecommerce/new-product', component: v('ecommerce/NewProduct'), meta: { title: 'New product' } },
    { path: 'ecommerce/cart', component: v('ecommerce/ShoppingCart'), meta: { title: 'Shopping cart' } },
    { path: 'ecommerce/checkout', component: v('ecommerce/Checkout'), meta: { title: 'Checkout' } },
    { path: 'ecommerce/orders', component: v('ecommerce/OrderHistory'), meta: { title: 'Order history' } },
    { path: 'ecommerce/order-summary', component: v('ecommerce/OrderSummary'), meta: { title: 'Order summary' } },
    { path: 'ecommerce/customers', component: v('ecommerce/Customers'), meta: { title: 'Customers' } },

    // User management
    { path: 'users', component: v('users/UserList'), meta: { title: 'Users' } },
    { path: 'users/create', component: v('users/UserCreate'), meta: { title: 'Create user' } },
    { path: 'users/settings', component: v('users/Settings'), meta: { title: 'Account settings' } },

    // Start
    { path: 'docs', component: v('Documentation'), meta: { title: 'Documentation' } }
];

/** Full-screen pages without the app shell. */
const blankRoutes = [
    { path: '/landing', component: v('pages/Landing'), meta: { title: 'Orbit' } },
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
        // Old paths from the first version
        { path: '/login', redirect: '/auth/login' },
        { path: '/customers', redirect: '/ecommerce/customers' },
        { path: '/products', redirect: '/ecommerce/products' },
        { path: '/forms', redirect: '/uikit/input' },
        { path: '/settings', redirect: '/users/settings' },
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
