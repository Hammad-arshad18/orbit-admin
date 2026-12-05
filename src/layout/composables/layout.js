import { reactive, ref, computed, watch, watchEffect, nextTick } from 'vue';
import { updatePrimaryPalette, updateSurfacePalette, usePreset } from '@primeuix/themes';
import { createPreset, loadPreset, primaryPalette, surfacePalette } from '@/theme/preset';
import { reducedMotion, wait } from '@/composables/useMotion';

const STORAGE_KEY = 'orbit.layout';

export const menuModes = [
    { value: 'static', label: 'Static' },
    { value: 'overlay', label: 'Overlay' },
    { value: 'slim', label: 'Slim' },
    { value: 'slim-plus', label: 'Slim+' },
    { value: 'reveal', label: 'Reveal' },
    { value: 'drawer', label: 'Drawer' },
    { value: 'horizontal', label: 'Horizontal' }
];

export const menuThemes = [
    { value: 'scheme', label: 'Color scheme' },
    { value: 'dark', label: 'Dark' },
    { value: 'primary', label: 'Primary' },
    { value: 'transparent', label: 'Transparent' }
];

/** How much of the colored aurora shows behind the glass. */
export const backdrops = [
    { value: 'subtle', label: 'Subtle' },
    { value: 'aurora', label: 'Aurora' },
    { value: 'plain', label: 'Plain' }
];

/** Spacing and type size: compact fits more rows and figures on screen. */
export const densities = [
    { value: 'comfortable', label: 'Comfortable' },
    { value: 'compact', label: 'Compact' }
];

function load() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
        // Settings saved by the first version of the app
        if (saved.sidebarTheme && !saved.menuTheme) saved.menuTheme = { light: 'scheme', dark: 'dark', brand: 'primary' }[saved.sidebarTheme] || 'scheme';
        delete saved.sidebarTheme;
        if (!menuModes.some((m) => m.value === saved.menuMode)) delete saved.menuMode;
        if (!backdrops.some((b) => b.value === saved.backdrop)) delete saved.backdrop;
        if (!densities.some((d) => d.value === saved.density)) delete saved.density;
        return saved;
    } catch {
        return {};
    }
}

export const layoutConfig = reactive({
    preset: 'aura',
    primary: 'violet',
    surface: 'slate',
    darkMode: false,
    menuMode: 'static',
    menuTheme: 'scheme',
    backdrop: 'subtle',
    density: 'comfortable',
    ...load()
});

export const layoutState = reactive({
    staticInactive: false, // static: sidebar hidden by the toggle
    overlayActive: false, // overlay: sidebar slid in
    mobileActive: false, // < 992px: sidebar slid in
    revealPinned: false, // reveal: sidebar anchored open
    drawerOpen: false, // drawer: sidebar expanded over the content
    activeSection: null, // slim / horizontal: section whose flyout is open
    configOpen: false,
    paletteOpen: false // ⌘K command palette
});

document.documentElement.classList.toggle('app-dark', !!layoutConfig.darkMode);
// Lets the shell's corner radius follow the preset (Nora is squarer).
watchEffect(() => {
    const root = document.documentElement.dataset;
    root.preset = layoutConfig.preset;
    root.backdrop = layoutConfig.backdrop;
    root.density = layoutConfig.density;
});

watch(
    layoutConfig,
    (value) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
        } catch {
            /* storage unavailable: settings just won't persist */
        }
    },
    { deep: true }
);

const width = ref(window.innerWidth);
window.addEventListener('resize', () => (width.value = window.innerWidth), { passive: true });
export const isDesktop = computed(() => width.value > 991);

/** Where a reveal starts: the clicked control's center, a point, or the middle of the screen. */
function originPoint(origin) {
    const el = origin instanceof Element ? origin : origin?.currentTarget;
    if (el?.getBoundingClientRect) {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    if (origin && typeof origin.x === 'number') return { x: origin.x, y: origin.y };
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

/**
 * Applies a theme change as a View Transition. `circle` spreads the new theme
 * outward from where it was triggered; `fade` cross-fades (used for layout
 * changes). Charts get a moment to recolor before the new state is captured.
 * Without View Transitions, or with reduced motion, the change applies at once.
 */
export function withReveal(origin, apply, effect = 'circle') {
    if (!document.startViewTransition || reducedMotion()) return apply();
    const { x, y } = originPoint(origin);
    const root = document.documentElement;
    root.dataset.reveal = effect;
    const transition = document.startViewTransition(async () => {
        apply();
        await nextTick();
        // Let the theme colors settle and the charts redraw (see useThemeColors)
        await wait(40);
    });
    if (effect === 'circle') {
        transition.ready.then(() => {
            const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 620, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
            );
        });
    }
    transition.finished.finally(() => delete root.dataset.reveal);
}

export function useLayout() {
    // Each setter takes the triggering event (or element) so the reveal starts there.
    const toggleDarkMode = (origin) =>
        withReveal(origin, () => {
            layoutConfig.darkMode = !layoutConfig.darkMode;
            document.documentElement.classList.toggle('app-dark', layoutConfig.darkMode);
        });

    const setPrimary = (name, origin) =>
        withReveal(origin, () => {
            layoutConfig.primary = name;
            updatePrimaryPalette(primaryPalette(name));
        });

    const setSurface = (name, origin) =>
        withReveal(origin, () => {
            layoutConfig.surface = name;
            updateSurfacePalette(surfacePalette(name));
        });

    // Load the preset before the reveal starts, so the screen never waits mid-transition
    const setPreset = async (name, origin) => {
        const point = originPoint(origin); // read now: the click event is gone after the await
        const base = await loadPreset(name);
        withReveal(point, () => {
            layoutConfig.preset = name;
            usePreset(createPreset(base, layoutConfig));
        });
    };

    const setMenuTheme = (name, origin) => withReveal(origin, () => (layoutConfig.menuTheme = name));

    const setBackdrop = (name, origin) => withReveal(origin, () => (layoutConfig.backdrop = name));

    const setDensity = (name) => withReveal(null, () => (layoutConfig.density = name), 'fade');

    const setMenuMode = (mode) =>
        withReveal(null, () => {
            layoutConfig.menuMode = mode;
            Object.assign(layoutState, { staticInactive: false, overlayActive: false, revealPinned: false, drawerOpen: false, activeSection: null });
        }, 'fade');

    const toggleMenu = () => {
        if (!isDesktop.value) return (layoutState.mobileActive = !layoutState.mobileActive);
        switch (layoutConfig.menuMode) {
            case 'overlay':
                layoutState.overlayActive = !layoutState.overlayActive;
                break;
            case 'reveal':
                layoutState.revealPinned = !layoutState.revealPinned;
                break;
            case 'drawer':
                layoutState.drawerOpen = !layoutState.drawerOpen;
                break;
            default:
                layoutState.staticInactive = !layoutState.staticInactive;
        }
    };

    const closeMenu = () => {
        layoutState.mobileActive = false;
        layoutState.overlayActive = false;
        layoutState.drawerOpen = false;
        layoutState.activeSection = null;
    };

    return { layoutConfig, layoutState, isDesktop, toggleDarkMode, setPrimary, setSurface, setPreset, setMenuTheme, setBackdrop, setDensity, setMenuMode, toggleMenu, closeMenu };
}
