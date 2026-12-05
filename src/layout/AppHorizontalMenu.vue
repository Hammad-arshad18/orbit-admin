<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import AppMenuItem from './AppMenuItem.vue';
import menu from './menu';
import { useLayout } from './composables/layout';
import { useSectionFlyout } from './composables/flyout';
import { isItemActive } from './menuUtils';
import { useGlider } from './composables/glider';

const route = useRoute();
const { layoutState } = useLayout();
const root = ref();
const { toggle, hoverSwitch } = useSectionFlyout(root);
const glider = useGlider(root, '.hmenu-btn.active');
</script>

<template>
    <nav ref="root" class="layout-hmenu menu-surface" aria-label="Main navigation">
        <span class="menu-glider" :style="glider" aria-hidden="true" />
        <ul>
            <li v-for="(section, i) in menu" :key="section.label" class="hmenu-item">
                <button
                    type="button"
                    class="hmenu-btn"
                    :class="{ active: isItemActive(section, route.path), open: layoutState.activeSection === section.label }"
                    :aria-expanded="layoutState.activeSection === section.label"
                    @click="toggle(section.label)"
                    @mouseenter="hoverSwitch(section.label)"
                >
                    <i :class="section.icon" />
                    <span>{{ section.label }}</span>
                    <i class="pi pi-chevron-down hmenu-caret" />
                </button>
                <transition name="flyout">
                    <div v-if="layoutState.activeSection === section.label" class="menu-flyout hmenu-drop" :class="{ end: i > menu.length / 2 }" role="menu">
                        <ul class="menu">
                            <AppMenuItem v-for="item in section.items" :key="item.label" :item="item" />
                        </ul>
                    </div>
                </transition>
            </li>
        </ul>
    </nav>
</template>
