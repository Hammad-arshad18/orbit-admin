<script setup>
import { ref, watch } from 'vue';
import { navState } from '@/router/navState';

// One orbit of the satellite per navigation
const orbiting = ref(false);
watch(
    () => navState.count,
    () => {
        orbiting.value = false;
        requestAnimationFrame(() => (orbiting.value = true));
    }
);
</script>

<template>
    <svg class="app-logo" :class="{ orbiting, loading: navState.loading }" viewBox="0 0 32 32" aria-hidden="true" @animationend="orbiting = false">
        <rect width="32" height="32" rx="9" fill="var(--p-primary-color)" />
        <circle cx="16" cy="16" r="5" fill="var(--p-primary-contrast-color)" />
        <g transform="rotate(-30 16 16)">
            <ellipse cx="16" cy="16" rx="11" ry="5" fill="none" stroke="var(--p-primary-contrast-color)" stroke-width="2" opacity=".7" />
            <circle class="satellite" r="2.1" fill="var(--p-primary-contrast-color)" />
        </g>
    </svg>
</template>
