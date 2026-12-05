<script setup>
import { ref, computed, provide, watch } from 'vue';
import { useRoute } from 'vue-router';
import Avatar from 'primevue/avatar';
import AppLogo from './AppLogo.vue';
import AppMenuItem from './AppMenuItem.vue';
import menu from './menu';
import { useLayout } from './composables/layout';
import { useGlider } from './composables/glider';
import { reducedMotion, wait } from '@/composables/useMotion';

const { layoutConfig, layoutState, isDesktop } = useLayout();

const hovered = ref(false);
let hoverTimer;
const onEnter = () => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => (hovered.value = true), 80);
};
const onLeave = () => {
    clearTimeout(hoverTimer);
    hovered.value = false;
};

const mode = computed(() => layoutConfig.menuMode);
const collapsed = computed(() => {
    if (!isDesktop.value) return false;
    if (mode.value === 'reveal') return !layoutState.revealPinned && !hovered.value;
    if (mode.value === 'drawer') return !layoutState.drawerOpen;
    return false;
});
const floating = computed(() => isDesktop.value && mode.value === 'reveal' && hovered.value && !layoutState.revealPinned);

provide('menuCollapsed', collapsed);

const nav = ref();
const glider = useGlider(nav, '.menu-link.active');

// Pages opened from elsewhere (search, links) may sit below the fold of the menu:
// once its group has opened, bring the active item into view.
const route = useRoute();
watch(
    () => route.path,
    async () => {
        await wait(300);
        const box = nav.value;
        const el = box?.querySelector('.menu-link.active');
        if (!el || !el.getClientRects().length) return;
        const b = box.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        if (r.top >= b.top && r.bottom <= b.bottom) return;
        box.scrollTo({ top: box.scrollTop + r.top - b.top - (b.height - r.height) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
    },
    { immediate: true } // also for a page opened directly by URL
);

// Drawer: clicking anywhere on the collapsed rail opens it.
const onNavClick = (e) => {
    if (mode.value === 'drawer' && collapsed.value) {
        e.preventDefault();
        layoutState.drawerOpen = true;
    }
};
</script>

<template>
    <aside
        class="layout-sidebar menu-surface"
        :class="{ collapsed, floating }"
        aria-label="Main navigation"
        @mouseenter="mode === 'reveal' && onEnter()"
        @mouseleave="mode === 'reveal' && onLeave()"
    >
        <div class="sidebar-header">
            <router-link to="/" class="brand">
                <AppLogo />
                <span class="brand-name">Orbit</span>
            </router-link>
            <button
                v-if="isDesktop && mode === 'reveal' && !collapsed"
                type="button"
                class="anchor-btn"
                :class="{ pinned: layoutState.revealPinned }"
                :aria-label="layoutState.revealPinned ? 'Unpin sidebar' : 'Pin sidebar'"
                :title="layoutState.revealPinned ? 'Unpin sidebar' : 'Pin sidebar'"
                @click="layoutState.revealPinned = !layoutState.revealPinned"
            >
                <i class="pi" :class="layoutState.revealPinned ? 'pi-lock' : 'pi-lock-open'" />
            </button>
            <button v-if="isDesktop && mode === 'drawer' && !collapsed" type="button" class="anchor-btn" aria-label="Collapse sidebar" @click="layoutState.drawerOpen = false">
                <i class="pi pi-angle-double-left" />
            </button>
        </div>

        <nav ref="nav" class="sidebar-nav" @click.capture="onNavClick">
            <span class="menu-glider" :style="glider" aria-hidden="true" />
            <ul class="menu">
                <template v-for="section in menu" :key="section.label">
                    <li class="menu-section"><span>{{ section.label }}</span></li>
                    <AppMenuItem v-for="item in section.items" :key="item.label" :item="item" />
                </template>
            </ul>
        </nav>

        <div class="sidebar-footer">
            <div class="upgrade-card">
                <div class="upgrade-icon"><i class="pi pi-bolt" /></div>
                <div class="upgrade-title">Orbit Pro</div>
                <p>Unlock advanced reports and unlimited team seats.</p>
                <button type="button" class="upgrade-btn">Upgrade plan</button>
            </div>
            <router-link to="/users/settings" class="sidebar-user">
                <Avatar label="AM" shape="circle" class="user-avatar" />
                <div class="sidebar-user-info">
                    <strong>Alex Morgan</strong>
                    <span>Workspace admin</span>
                </div>
                <i class="pi pi-angle-right" />
            </router-link>
        </div>
    </aside>
</template>
