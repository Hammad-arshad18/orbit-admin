<script setup>
import { computed, watch, ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import Toast from 'primevue/toast';
import AppSidebar from './AppSidebar.vue';
import AppRail from './AppRail.vue';
import AppTopbar from './AppTopbar.vue';
import AppConfigurator from './AppConfigurator.vue';
import AppCommandPalette from './AppCommandPalette.vue';
import { useLayout } from './composables/layout';
import { cascade, reducedMotion, EASE_OUT } from '@/composables/useMotion';

const route = useRoute();
const { layoutConfig, layoutState, isDesktop, closeMenu } = useLayout();

const mode = computed(() => layoutConfig.menuMode);
// Which navigation component renders: phones always get the slide-in sidebar.
const nav = computed(() => {
    if (!isDesktop.value) return 'sidebar';
    if (mode.value === 'slim' || mode.value === 'slim-plus') return 'rail';
    if (mode.value === 'horizontal') return 'horizontal';
    return 'sidebar';
});

const classes = computed(() => ({
    [`layout-${mode.value}`]: isDesktop.value,
    'layout-mobile': !isDesktop.value,
    [`menu-theme-${layoutConfig.menuTheme}`]: true,
    'layout-static-inactive': layoutState.staticInactive,
    'layout-overlay-active': layoutState.overlayActive,
    'layout-mobile-active': layoutState.mobileActive,
    'layout-reveal-pinned': layoutState.revealPinned,
    'layout-drawer-open': layoutState.drawerOpen
}));

const showMask = computed(() => layoutState.mobileActive || layoutState.overlayActive || layoutState.drawerOpen);

watch(() => route.path, closeMenu);

// ⌘K / Ctrl+K opens the command palette from anywhere in the app
const onShortcut = (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        layoutState.paletteOpen = !layoutState.paletteOpen;
    }
};
window.addEventListener('keydown', onShortcut);
onBeforeUnmount(() => window.removeEventListener('keydown', onShortcut));

// One orchestrated moment per navigation: the new page's blocks rise in, in order.
const onPageEnter = (el) => cascade(el);

// First load: the menu and topbar glass settle in, then the page cascades in.
const sheet = ref();
onMounted(async () => {
    await nextTick();
    if (reducedMotion() || !sheet.value?.animate) return;
    const root = sheet.value.closest('.layout');
    // Only panels on screen: a hidden sidebar keeps its off-screen transform
    const panels = [...root.querySelectorAll('.layout-sidebar, .layout-rail, .layout-topbar')].filter((el) => el.getBoundingClientRect().right > 0);
    panels.forEach((el, i) =>
        el.animate(
            [
                { opacity: 0, transform: el.classList.contains('layout-topbar') ? 'translateY(-12px)' : 'translateX(-16px)' },
                { opacity: 1, transform: 'none' }
            ],
            { duration: 620, delay: i * 70, easing: EASE_OUT, fill: 'backwards' }
        )
    );
    cascade(sheet.value.querySelector('.layout-content > *'), { delay: 200 });
});
watch(isDesktop, closeMenu);
</script>

<template>
    <div class="layout aurora" :class="classes">
        <AppRail v-if="nav === 'rail'" />
        <AppSidebar v-else-if="nav === 'sidebar'" />
        <div class="layout-main">
            <AppTopbar :horizontal="nav === 'horizontal'" />
            <div ref="sheet" class="layout-sheet">
                <main class="layout-content">
                    <router-view v-slot="{ Component, route: r }">
                        <transition name="page" mode="out-in" @enter="onPageEnter">
                            <component :is="Component" :key="r.matched[1]?.path || r.path" />
                        </transition>
                    </router-view>
                </main>
                <footer class="layout-footer">
                    <span>© 2026 Orbit Admin</span>
                    <span class="muted">Built with Vue &amp; PrimeVue</span>
                </footer>
            </div>
        </div>
        <div v-if="showMask" class="layout-mask" @click="closeMenu" />
        <AppConfigurator />
        <AppCommandPalette />
        <Toast position="top-right" />
    </div>
</template>
