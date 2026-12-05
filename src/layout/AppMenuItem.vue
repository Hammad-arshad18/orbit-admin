<script setup>
import { ref, computed, watch, inject } from 'vue';
import { useRoute } from 'vue-router';
import { useLayout } from './composables/layout';
import { isItemActive } from './menuUtils';

defineOptions({ name: 'AppMenuItem' });

const props = defineProps({
    item: { type: Object, required: true },
    depth: { type: Number, default: 0 }
});

const route = useRoute();
const { closeMenu } = useLayout();
// The sidebar provides this while it is collapsed to icons (reveal / drawer).
const collapsed = inject('menuCollapsed', { value: false });
const tip = computed(() => (collapsed.value && props.depth === 0 ? props.item.label : null));

const active = computed(() => isItemActive(props.item, route.path));
const open = ref(active.value);

watch(
    () => route.path,
    () => {
        if (active.value) open.value = true;
    }
);
</script>

<template>
    <li class="menu-item" :class="{ 'is-child': depth > 0 }">
        <router-link v-if="item.to" v-tooltip.right="tip" :to="item.to" class="menu-link" :class="{ active }" @click="closeMenu">
            <i v-if="item.icon" :class="item.icon" class="menu-icon" />
            <span v-else class="menu-dot" />
            <span class="menu-label">{{ item.label }}</span>
            <span v-if="item.badge" class="menu-badge">{{ item.badge }}</span>
        </router-link>

        <a v-else-if="item.href" :href="item.href" target="_blank" rel="noopener" class="menu-link">
            <i v-if="item.icon" :class="item.icon" class="menu-icon" />
            <span class="menu-label">{{ item.label }}</span>
            <i class="pi pi-external-link menu-toggler" />
        </a>

        <template v-else-if="item.items">
            <button type="button" class="menu-link" :class="{ 'has-active': active }" :aria-expanded="open" @click="open = !open">
                <i v-if="item.icon" :class="item.icon" class="menu-icon" />
                <span v-else class="menu-dot" />
                <span class="menu-label">{{ item.label }}</span>
                <i class="pi pi-chevron-down menu-toggler" :class="{ rotated: open }" />
            </button>
            <div class="submenu" :class="{ open }">
                <ul>
                    <AppMenuItem v-for="child in item.items" :key="child.label" :item="child" :depth="depth + 1" />
                </ul>
            </div>
        </template>

        <span v-else class="menu-link is-static">
            <i v-if="item.icon" :class="item.icon" class="menu-icon" />
            <span v-else class="menu-dot" />
            <span class="menu-label">{{ item.label }}</span>
        </span>
    </li>
</template>
