import { watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { layoutState } from './layout';

/**
 * Open/close behaviour for section flyouts (slim rail and horizontal bar):
 * click toggles, hovering another section switches while one is open,
 * outside click, Escape and navigation close it.
 */
export function useSectionFlyout(rootRef) {
    const route = useRoute();

    const toggle = (label) => {
        layoutState.activeSection = layoutState.activeSection === label ? null : label;
    };
    const hoverSwitch = (label) => {
        if (layoutState.activeSection && layoutState.activeSection !== label) layoutState.activeSection = label;
    };
    const close = () => (layoutState.activeSection = null);

    const onPointer = (e) => {
        if (rootRef.value && !rootRef.value.contains(e.target)) close();
    };
    const onKey = (e) => e.key === 'Escape' && close();

    onMounted(() => {
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
    });
    onBeforeUnmount(() => {
        document.removeEventListener('pointerdown', onPointer);
        document.removeEventListener('keydown', onKey);
        close();
    });
    watch(() => route.path, close);

    return { toggle, hoverSwitch, close };
}
