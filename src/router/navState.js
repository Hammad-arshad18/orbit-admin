import { reactive } from 'vue';

/**
 * Navigation signals for the logo's satellite: `count` ticks on every finished
 * navigation (one orbit), `loading` is true while a page takes more than 150ms
 * to load (the satellite keeps circling).
 */
export const navState = reactive({ count: 0, loading: false });
