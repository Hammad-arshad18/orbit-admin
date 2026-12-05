<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';
import Menu from 'primevue/menu';
import Popover from 'primevue/popover';
import OverlayBadge from 'primevue/overlaybadge';
import AppLogo from './AppLogo.vue';
import AppHorizontalMenu from './AppHorizontalMenu.vue';
import { useLayout } from './composables/layout';
import { notifications } from '@/data/notifications';

defineProps({ horizontal: { type: Boolean, default: false } });

const route = useRoute();
const router = useRouter();
const { layoutConfig, layoutState, isDesktop, toggleMenu, toggleDarkMode } = useLayout();
// Slim and horizontal layouts have no sidebar to toggle on desktop.
const showToggle = computed(() => !isDesktop.value || !['slim', 'slim-plus', 'horizontal'].includes(layoutConfig.menuMode));

const title = computed(() => route.meta.title || '');
const shortcut = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘K' : 'Ctrl K';
const notifPanel = ref();
const profileMenu = ref();
const unread = computed(() => notifications.filter((n) => n.unread).length);

const profileItems = [
    { label: 'Alex Morgan', items: [
        { label: 'Profile', icon: 'pi pi-user', command: () => router.push('/users/settings') },
        { label: 'Billing', icon: 'pi pi-credit-card', command: () => router.push('/users/settings') },
        { separator: true },
        { label: 'Sign out', icon: 'pi pi-sign-out', command: () => router.push('/auth/login') }
    ] }
];
</script>

<template>
    <header class="layout-topbar menu-surface">
        <div class="topbar-row">
        <router-link v-if="horizontal" to="/" class="brand topbar-brand">
            <AppLogo />
            <span class="brand-name">Orbit</span>
        </router-link>
        <Button v-if="showToggle" icon="pi pi-bars" text rounded severity="secondary" aria-label="Toggle menu" @click="toggleMenu" />

        <div class="topbar-crumbs">
            <span class="muted">Workspace</span>
            <i class="pi pi-angle-right muted" />
            <span class="current">{{ title }}</span>
        </div>

        <div class="topbar-spacer" />

        <button type="button" class="topbar-search" aria-label="Search pages and actions" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K" @click="layoutState.paletteOpen = true">
            <i class="pi pi-search" aria-hidden="true" />
            <span class="topbar-search-text">Search or jump to…</span>
            <kbd>{{ shortcut }}</kbd>
        </button>

        <div class="topbar-actions">
            <Button
                :icon="layoutConfig.darkMode ? 'pi pi-sun' : 'pi pi-moon'"
                text
                rounded
                severity="secondary"
                :aria-label="layoutConfig.darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
                @click="toggleDarkMode($event)"
            />
            <OverlayBadge v-if="unread" :value="unread" severity="danger" size="small">
                <Button icon="pi pi-bell" text rounded severity="secondary" aria-label="Notifications" @click="notifPanel.toggle($event)" />
            </OverlayBadge>
            <Button icon="pi pi-palette" text rounded severity="secondary" aria-label="Theme settings" @click="layoutState.configOpen = true" />

            <button type="button" class="topbar-profile" aria-haspopup="true" @click="profileMenu.toggle($event)">
                <Avatar label="AM" shape="circle" class="user-avatar" />
                <span class="topbar-profile-name">Alex Morgan</span>
                <i class="pi pi-chevron-down" />
            </button>
        </div>
        </div>
        <AppHorizontalMenu v-if="horizontal" />

        <Popover ref="notifPanel">
            <div class="notif-panel">
                <div class="notif-head">
                    <strong>Notifications</strong>
                    <span class="muted">{{ unread }} new</span>
                </div>
                <ul>
                    <li v-for="n in notifications" :key="n.id" :class="{ unread: n.unread }">
                        <span class="notif-icon" :class="n.tone"><i :class="n.icon" /></span>
                        <div>
                            <p>{{ n.text }}</p>
                            <span class="muted">{{ n.time }}</span>
                        </div>
                    </li>
                </ul>
            </div>
        </Popover>
        <Menu ref="profileMenu" :model="profileItems" popup />
    </header>
</template>
