<script setup>
import { ref } from 'vue';
import Menu from 'primevue/menu';
import Menubar from 'primevue/menubar';
import MegaMenu from 'primevue/megamenu';
import TieredMenu from 'primevue/tieredmenu';
import ContextMenu from 'primevue/contextmenu';
import Breadcrumb from 'primevue/breadcrumb';
import PanelMenu from 'primevue/panelmenu';
import Stepper from 'primevue/stepper';
import StepList from 'primevue/steplist';
import Step from 'primevue/step';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import Dock from 'primevue/dock';
import Button from 'primevue/button';
import Badge from 'primevue/badge';
import InputText from 'primevue/inputtext';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const say = (summary) => () => toast.add({ severity: 'info', summary, life: 1500 });

const menubarItems = [
    { label: 'Home', icon: 'pi pi-home', command: say('Home') },
    {
        label: 'Projects',
        icon: 'pi pi-briefcase',
        items: [
            { label: 'Website redesign', icon: 'pi pi-desktop', command: say('Website redesign') },
            { label: 'Mobile app', icon: 'pi pi-mobile', command: say('Mobile app') },
            { separator: true },
            { label: 'Archived', icon: 'pi pi-inbox', items: [{ label: 'Q2 campaign' }, { label: 'Old landing page' }] }
        ]
    },
    { label: 'Reports', icon: 'pi pi-chart-bar', command: say('Reports') },
    { label: 'Inbox', icon: 'pi pi-envelope', badge: 3, command: say('Inbox') }
];

const megaItems = [
    {
        label: 'Products',
        icon: 'pi pi-box',
        items: [
            [{ label: 'Audio', items: [{ label: 'Headphones' }, { label: 'Speakers' }, { label: 'Earbuds' }] }],
            [{ label: 'Workspace', items: [{ label: 'Keyboards' }, { label: 'Monitors' }, { label: 'Lamps' }] }],
            [{ label: 'Travel', items: [{ label: 'Backpacks' }, { label: 'Adapters' }, { label: 'Bottles' }] }]
        ]
    },
    {
        label: 'Resources',
        icon: 'pi pi-book',
        items: [
            [{ label: 'Learn', items: [{ label: 'Guides' }, { label: 'Webinars' }] }],
            [{ label: 'Company', items: [{ label: 'About' }, { label: 'Careers' }, { label: 'Press' }] }]
        ]
    },
    { label: 'Pricing', icon: 'pi pi-dollar' }
];

const basicItems = [
    {
        label: 'Documents',
        items: [
            { label: 'New', icon: 'pi pi-plus', command: say('New') },
            { label: 'Search', icon: 'pi pi-search', command: say('Search') }
        ]
    },
    {
        label: 'Profile',
        items: [
            { label: 'Settings', icon: 'pi pi-cog', command: say('Settings') },
            { label: 'Sign out', icon: 'pi pi-sign-out', command: say('Sign out') }
        ]
    }
];

const tieredItems = [
    { label: 'File', icon: 'pi pi-file', items: [{ label: 'New', icon: 'pi pi-plus', items: [{ label: 'Document', icon: 'pi pi-file' }, { label: 'Folder', icon: 'pi pi-folder' }] }, { label: 'Open', icon: 'pi pi-folder-open' }, { separator: true }, { label: 'Export', icon: 'pi pi-upload' }] },
    { label: 'Edit', icon: 'pi pi-pencil', items: [{ label: 'Copy', icon: 'pi pi-copy' }, { label: 'Delete', icon: 'pi pi-times' }] },
    { label: 'Share', icon: 'pi pi-share-alt', items: [{ label: 'Email', icon: 'pi pi-envelope' }, { label: 'Link', icon: 'pi pi-link' }] },
    { separator: true },
    { label: 'Quit', icon: 'pi pi-power-off' }
];

const popupMenu = ref();
const contextMenu = ref();
const contextItems = [
    { label: 'Open', icon: 'pi pi-eye', command: say('Open') },
    { label: 'Rename', icon: 'pi pi-pencil', command: say('Rename') },
    { label: 'Duplicate', icon: 'pi pi-copy', command: say('Duplicate') },
    { separator: true },
    { label: 'Delete', icon: 'pi pi-trash', command: say('Delete') }
];
const files = ['Brand guide.pdf', 'Q4 report.xlsx', 'Hero image.svg'];
const onContext = (e) => contextMenu.value.show(e);

const home = { icon: 'pi pi-home', url: '#' };
const crumbs = [{ label: 'Catalog' }, { label: 'Audio' }, { label: 'Headphones' }, { label: 'Nimbus Headphones' }];

const panelItems = [
    { key: 'mail', label: 'Mail', icon: 'pi pi-envelope', items: [{ label: 'Inbox', icon: 'pi pi-inbox' }, { label: 'Sent', icon: 'pi pi-send' }, { label: 'Trash', icon: 'pi pi-trash' }] },
    { key: 'reports', label: 'Reports', icon: 'pi pi-chart-bar', items: [{ label: 'Sales', icon: 'pi pi-dollar' }, { label: 'Traffic', icon: 'pi pi-chart-line' }] },
    { key: 'profile', label: 'Profile', icon: 'pi pi-user', items: [{ label: 'Settings', icon: 'pi pi-cog' }, { label: 'Privacy', icon: 'pi pi-shield' }] }
];

const dockItems = [
    { label: 'Home', icon: 'pi pi-home' },
    { label: 'Files', icon: 'pi pi-folder' },
    { label: 'Mail', icon: 'pi pi-envelope' },
    { label: 'Calendar', icon: 'pi pi-calendar' },
    { label: 'Settings', icon: 'pi pi-cog' }
];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Menu</h1>
                <p>Navigation components for every level of an app.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card">
                <div class="card-title">Menubar</div>
                <Menubar :model="menubarItems">
                    <template #start>
                        <span class="mb-brand"><i class="pi pi-globe" /> Orbit</span>
                    </template>
                    <template #item="{ item, props, hasSubmenu, root }">
                        <a class="mb-link" v-bind="props.action">
                            <span :class="item.icon" />
                            <span>{{ item.label }}</span>
                            <Badge v-if="item.badge" :value="item.badge" severity="danger" size="small" />
                            <i v-if="hasSubmenu" :class="['pi pi-angle-down', { 'pi-angle-right': !root }]" class="mb-caret" />
                        </a>
                    </template>
                    <template #end>
                        <InputText placeholder="Search" size="small" class="mb-search" />
                    </template>
                </Menubar>
            </section>

            <section class="card">
                <div class="card-title">MegaMenu</div>
                <MegaMenu :model="megaItems" />
            </section>

            <section class="card md-6 xl-4">
                <div class="card-title">Menu</div>
                <Menu :model="basicItems" class="full" />
            </section>

            <section class="card md-6 xl-4">
                <div class="card-title">TieredMenu</div>
                <TieredMenu :model="tieredItems" class="full" />
            </section>

            <section class="card md-6 xl-4">
                <div class="card-title">PanelMenu</div>
                <PanelMenu :model="panelItems" :expanded-keys="{ mail: true }" class="full" />
            </section>

            <section class="card md-6">
                <div class="card-title">Popup &amp; context menu</div>
                <Button label="Options" icon="pi pi-ellipsis-v" severity="secondary" outlined @click="popupMenu.toggle($event)" />
                <Menu ref="popupMenu" :model="contextItems" popup />
                <p class="muted desc">Right-click (or long-press) a file:</p>
                <ul class="files">
                    <li v-for="f in files" :key="f" tabindex="0" @contextmenu="onContext">
                        <i class="pi pi-file" /> {{ f }}
                    </li>
                </ul>
                <ContextMenu ref="contextMenu" :model="contextItems" />
            </section>

            <section class="card md-6">
                <div class="card-title">Breadcrumb</div>
                <Breadcrumb :home="home" :model="crumbs" class="crumbs" />

                <div class="card-title second">Tabs</div>
                <Tabs value="0" scrollable>
                    <TabList>
                        <Tab value="0"><i class="pi pi-th-large" /> Overview</Tab>
                        <Tab value="1"><i class="pi pi-chart-line" /> Analytics</Tab>
                        <Tab value="2"><i class="pi pi-users" /> Members</Tab>
                        <Tab value="3"><i class="pi pi-cog" /> Settings</Tab>
                    </TabList>
                </Tabs>
            </section>

            <section class="card md-6">
                <div class="card-title">Steps</div>
                <Stepper value="2" linear>
                    <StepList>
                        <Step value="1">Cart</Step>
                        <Step value="2">Shipping</Step>
                        <Step value="3">Payment</Step>
                        <Step value="4">Review</Step>
                    </StepList>
                </Stepper>
            </section>

            <section class="card md-6">
                <div class="card-title">Dock</div>
                <div class="dock-area">
                    <Dock :model="dockItems" position="bottom">
                        <template #itemicon="{ item }">
                            <span v-tooltip.top="item.label" class="dock-icon"><i :class="item.icon" /></span>
                        </template>
                    </Dock>
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.card-title.second {
    margin-top: 1.5rem;
}

.full {
    width: 100%;
}

.mb-brand {
    font-weight: 800;
    margin-right: 1rem;
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
    color: var(--p-primary-color);
}

.mb-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.mb-caret {
    margin-left: auto;
    font-size: 0.75rem;
}

.mb-search {
    width: 11rem;
}

.desc {
    font-size: 0.9rem;
    margin: 1.25rem 0 0.5rem;
}

.files {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.files li {
    padding: 0.6rem 0.75rem;
    border: 1px dashed var(--app-border);
    border-radius: 8px;
    cursor: context-menu;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.files li:hover,
.files li:focus-visible {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
    outline: none;
}

.crumbs {
    padding: 0.5rem 0;
    background: transparent;
    overflow-x: auto;
}

:deep(.p-tab) {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.dock-area {
    position: relative;
    height: 9rem;
    border-radius: var(--radius-sm);
    background: url('/images/uikit/aurora.svg') center / cover;
    overflow: hidden;
}

.dock-area :deep(.p-dock) {
    position: absolute;
}

.dock-icon {
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: rgb(255 255 255 / 0.9);
    color: #1e1b4b;
    font-size: 1.1rem;
}

@media (max-width: 640px) {
    .mb-search {
        width: 100%;
    }
}
</style>
