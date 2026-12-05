<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import Avatar from 'primevue/avatar';
import AppLogo from './AppLogo.vue';
import AppMenuItem from './AppMenuItem.vue';
import menu from './menu';
import { useLayout } from './composables/layout';
import { useSectionFlyout } from './composables/flyout';
import { isItemActive } from './menuUtils';
import { useGlider } from './composables/glider';

const route = useRoute();
const { layoutConfig, layoutState } = useLayout();
const root = ref();
const { toggle, hoverSwitch } = useSectionFlyout(root);

const nav = ref();
const glider = useGlider(nav, '.rail-btn.active');

const plus = computed(() => layoutConfig.menuMode === 'slim-plus');
const top = ref(0);
const activeSection = computed(() => menu.find((s) => s.label === layoutState.activeSection));

const place = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    top.value = Math.max(8, Math.min(r.top, window.innerHeight - 360));
};
const onClick = (section, e) => {
    place(e);
    toggle(section.label);
};
const onHover = (section, e) => {
    if (!layoutState.activeSection || layoutState.activeSection === section.label) return;
    place(e);
    hoverSwitch(section.label);
};
</script>

<template>
    <aside ref="root" class="layout-rail menu-surface" :class="{ plus }" aria-label="Main navigation">
        <router-link to="/" class="rail-brand" aria-label="Orbit home"><AppLogo /></router-link>

        <nav ref="nav" class="rail-nav">
            <span class="menu-glider" :style="glider" aria-hidden="true" />
            <ul>
                <li v-for="section in menu" :key="section.label">
                    <button
                        v-tooltip.right="plus || layoutState.activeSection ? null : section.label"
                        type="button"
                        class="rail-btn"
                        :class="{ active: isItemActive(section, route.path), open: layoutState.activeSection === section.label }"
                        :aria-label="section.label"
                        :aria-expanded="layoutState.activeSection === section.label"
                        @click="onClick(section, $event)"
                        @mouseenter="onHover(section, $event)"
                    >
                        <i :class="section.icon" />
                        <span v-if="plus" class="rail-label">{{ section.label }}</span>
                    </button>
                </li>
            </ul>
        </nav>

        <router-link v-tooltip.right="'Account settings'" to="/users/settings" class="rail-user" aria-label="Account settings">
            <Avatar label="AM" shape="circle" class="user-avatar" />
        </router-link>

        <transition name="flyout">
            <div v-if="activeSection" class="menu-flyout rail-flyout" :style="{ top: top + 'px' }" role="menu">
                <div class="flyout-title">{{ activeSection.label }}</div>
                <ul class="menu">
                    <AppMenuItem v-for="item in activeSection.items" :key="item.label" :item="item" />
                </ul>
            </div>
        </transition>
    </aside>
</template>
