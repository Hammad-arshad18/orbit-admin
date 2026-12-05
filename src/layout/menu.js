/**
 * Menu model. Each top-level entry is a section: in the vertical layouts it is a
 * heading, in the slim and horizontal layouts it becomes an icon with a flyout.
 * Items: { label, icon?, to?, activeMatch?, href?, badge?, items? }
 */
export default [
    {
        label: 'Dashboards',
        icon: 'pi pi-home',
        items: [
            { label: 'E-Commerce', icon: 'pi pi-shopping-bag', to: '/' },
            { label: 'Banking', icon: 'pi pi-wallet', to: '/dashboards/banking' },
            { label: 'Analytics', icon: 'pi pi-chart-line', to: '/dashboards/analytics', badge: 'NEW' }
        ]
    },
    {
        label: 'Apps',
        icon: 'pi pi-th-large',
        items: [
            {
                label: 'CMS',
                icon: 'pi pi-pencil',
                items: [
                    { label: 'List', to: '/apps/cms/list' },
                    { label: 'Detail', to: '/apps/cms/detail' },
                    { label: 'Detail 2', to: '/apps/cms/detail-2' },
                    { label: 'Edit', to: '/apps/cms/edit' }
                ]
            },
            { label: 'Chat', icon: 'pi pi-comments', to: '/apps/chat' },
            { label: 'Files', icon: 'pi pi-folder', to: '/apps/files' },
            { label: 'Mail', icon: 'pi pi-envelope', to: '/apps/mail/inbox', activeMatch: '/apps/mail', badge: '4' },
            { label: 'Projects', icon: 'pi pi-objects-column', to: '/apps/projects', badge: 'NEW' },
            { label: 'Task list', icon: 'pi pi-check-square', to: '/apps/tasks' }
        ]
    },
    {
        label: 'UI Kit',
        icon: 'pi pi-palette',
        items: [
            { label: 'Orbit components', icon: 'pi pi-box', to: '/uikit/orbit', badge: 'NEW' },
            { label: 'Form layout', icon: 'pi pi-id-card', to: '/uikit/form-layout' },
            { label: 'Input', icon: 'pi pi-pen-to-square', to: '/uikit/input' },
            { label: 'Button', icon: 'pi pi-mobile', to: '/uikit/button' },
            { label: 'Table', icon: 'pi pi-table', to: '/uikit/table' },
            { label: 'List', icon: 'pi pi-list', to: '/uikit/list' },
            { label: 'Tree', icon: 'pi pi-share-alt', to: '/uikit/tree' },
            { label: 'Panel', icon: 'pi pi-tablet', to: '/uikit/panel' },
            { label: 'Overlay', icon: 'pi pi-clone', to: '/uikit/overlay' },
            { label: 'Media', icon: 'pi pi-image', to: '/uikit/media' },
            { label: 'Menu', icon: 'pi pi-bars', to: '/uikit/menu' },
            { label: 'Message', icon: 'pi pi-comment', to: '/uikit/message' },
            { label: 'File', icon: 'pi pi-file', to: '/uikit/file' },
            { label: 'Chart', icon: 'pi pi-chart-bar', to: '/uikit/charts' },
            { label: 'Timeline', icon: 'pi pi-calendar', to: '/uikit/timeline' },
            { label: 'Misc', icon: 'pi pi-circle', to: '/uikit/misc' }
        ]
    },
    {
        label: 'Blocks',
        icon: 'pi pi-objects-column',
        items: [{ label: 'Free blocks', icon: 'pi pi-eye', to: '/blocks', badge: 'NEW' }]
    },
    {
        label: 'Pages',
        icon: 'pi pi-briefcase',
        items: [
            { label: 'Landing', icon: 'pi pi-globe', to: '/landing' },
            {
                label: 'Auth',
                icon: 'pi pi-user',
                items: [
                    { label: 'Login', to: '/auth/login' },
                    { label: 'Register', to: '/auth/register' },
                    { label: 'Forgot password', to: '/auth/forgot-password' },
                    { label: 'New password', to: '/auth/new-password' },
                    { label: 'Verification', to: '/auth/verification' },
                    { label: 'Lock screen', to: '/auth/lock-screen' },
                    { label: 'Error', to: '/auth/error' },
                    { label: 'Access denied', to: '/auth/access' }
                ]
            },
            { label: 'CRUD', icon: 'pi pi-pencil', to: '/pages/crud' },
            { label: 'Invoice', icon: 'pi pi-dollar', to: '/pages/invoice' },
            { label: 'About us', icon: 'pi pi-users', to: '/pages/about' },
            { label: 'Help', icon: 'pi pi-question-circle', to: '/pages/help' },
            { label: 'Not found', icon: 'pi pi-exclamation-circle', to: '/pages/not-found' },
            { label: 'Empty', icon: 'pi pi-circle-off', to: '/pages/empty' },
            { label: 'FAQ', icon: 'pi pi-question', to: '/pages/faq' },
            { label: 'Contact us', icon: 'pi pi-phone', to: '/pages/contact' }
        ]
    },
    {
        label: 'E-Commerce',
        icon: 'pi pi-shopping-cart',
        items: [
            { label: 'Product overview', icon: 'pi pi-image', to: '/ecommerce/product-overview' },
            { label: 'Product list', icon: 'pi pi-list', to: '/ecommerce/products' },
            { label: 'New product', icon: 'pi pi-plus', to: '/ecommerce/new-product' },
            { label: 'Shopping cart', icon: 'pi pi-shopping-cart', to: '/ecommerce/cart' },
            { label: 'Checkout', icon: 'pi pi-check-circle', to: '/ecommerce/checkout' },
            { label: 'Order history', icon: 'pi pi-history', to: '/ecommerce/orders' },
            { label: 'Order summary', icon: 'pi pi-file', to: '/ecommerce/order-summary' },
            { label: 'Customers', icon: 'pi pi-users', to: '/ecommerce/customers', badge: '48' }
        ]
    },
    {
        label: 'User management',
        icon: 'pi pi-user',
        items: [
            { label: 'List', icon: 'pi pi-list', to: '/users' },
            { label: 'Create', icon: 'pi pi-plus', to: '/users/create' },
            { label: 'Account settings', icon: 'pi pi-cog', to: '/users/settings' }
        ]
    },
    {
        label: 'Hierarchy',
        icon: 'pi pi-align-left',
        items: [
            {
                label: 'Submenu 1',
                icon: 'pi pi-align-left',
                items: [
                    { label: 'Submenu 1.1', icon: 'pi pi-align-left', items: [{ label: 'Submenu 1.1.1' }, { label: 'Submenu 1.1.2' }, { label: 'Submenu 1.1.3' }] },
                    { label: 'Submenu 1.2', icon: 'pi pi-align-left', items: [{ label: 'Submenu 1.2.1' }] }
                ]
            },
            {
                label: 'Submenu 2',
                icon: 'pi pi-align-left',
                items: [
                    { label: 'Submenu 2.1', icon: 'pi pi-align-left', items: [{ label: 'Submenu 2.1.1' }, { label: 'Submenu 2.1.2' }] },
                    { label: 'Submenu 2.2', icon: 'pi pi-align-left', items: [{ label: 'Submenu 2.2.1' }] }
                ]
            }
        ]
    },
    {
        label: 'Start',
        icon: 'pi pi-play',
        items: [{ label: 'Documentation', icon: 'pi pi-book', to: '/docs' }]
    }
];
