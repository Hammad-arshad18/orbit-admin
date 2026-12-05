/**
 * Menu model. Each top-level entry is a section: in the vertical layouts it is a
 * heading, in the slim and horizontal layouts it becomes an icon with a flyout.
 * Items: { label, icon?, to?, activeMatch?, href?, badge?, items? }
 *
 * Add your pages here; the ⌘K palette finds them automatically.
 */
export default [
    {
        label: 'Home',
        icon: 'pi pi-home',
        items: [{ label: 'Dashboard', icon: 'pi pi-th-large', to: '/' }]
    },
    {
        label: 'Pages',
        icon: 'pi pi-briefcase',
        items: [
            { label: 'Empty page', icon: 'pi pi-circle-off', to: '/pages/empty' },
            { label: 'Account settings', icon: 'pi pi-cog', to: '/users/settings' },
            { label: 'Help center', icon: 'pi pi-question-circle', to: '/pages/help' },
            { label: 'Contact', icon: 'pi pi-phone', to: '/pages/contact' },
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
            { label: 'Not found', icon: 'pi pi-exclamation-circle', to: '/pages/not-found' }
        ]
    }
];
