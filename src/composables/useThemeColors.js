import { ref, watch, nextTick, onMounted } from 'vue';
import { layoutConfig } from '@/layout/composables/layout';

const tokens = {
    primary: '--p-primary-color',
    primary300: '--p-primary-300',
    primary200: '--p-primary-200',
    primary100: '--p-primary-100',
    primary700: '--p-primary-700',
    text: '--p-text-color',
    muted: '--p-text-muted-color',
    border: '--app-border',
    surface: '--app-card',
    neutral: '--chart-neutral'
};

/**
 * PrimeVue 5 tokens can be `light-dark(...)` expressions that canvas can't parse,
 * so resolve each one through a probe element and read back plain rgb().
 */
function read() {
    const probe = document.createElement('span');
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const out = {};
    for (const [key, cssVar] of Object.entries(tokens)) {
        probe.style.color = `var(${cssVar})`;
        out[key] = getComputedStyle(probe).color;
    }
    probe.remove();
    return out;
}

/** rgb(...) / rgba(...) → same color at the given opacity. */
export function alpha(color, a) {
    const m = color.match(/[\d.]+/g);
    if (!m || m.length < 3) return color;
    return `rgba(${m[0]}, ${m[1]}, ${m[2]}, ${a})`;
}

/** Live chart colors that follow the theme (primary, surface, dark mode). */
export function useThemeColors() {
    const colors = ref(read());
    const refresh = async () => {
        await nextTick();
        // A timer rather than requestAnimationFrame: theme changes run inside a
        // View Transition, where animation frames are paused until it captures.
        setTimeout(() => {
            const next = read();
            // Only publish real changes: every new object makes PrimeVue rebuild the charts
            if (JSON.stringify(next) !== JSON.stringify(colors.value)) colors.value = next;
        });
    };
    onMounted(refresh);
    watch(() => [layoutConfig.primary, layoutConfig.surface, layoutConfig.darkMode], refresh);
    return colors;
}
