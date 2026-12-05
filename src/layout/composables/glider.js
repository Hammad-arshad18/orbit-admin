import { ref, watch, onBeforeUnmount } from 'vue';

/**
 * A single highlight that glides to the active item of a menu instead of each
 * item drawing its own background.
 *
 *   const glider = useGlider(navRef, '.menu-link.active');
 *   <span class="menu-glider" :style="glider" aria-hidden="true" />
 *
 * The container must be `position: relative`; the highlight is placed in its
 * coordinates (scroll included), so it scrolls with the items. It follows route
 * changes, submenus opening and closing, collapsing and resizing. When the
 * active item is hidden inside a closed or collapsed submenu, the highlight
 * moves to that submenu's toggle. The container may come and go (v-if).
 */
export function useGlider(containerRef, selector) {
    const style = ref({ opacity: 0 });
    let placed = false;
    let frame = 0;

    const visible = (el) => el && el.getClientRects().length > 0;

    const target = () => {
        const box = containerRef.value;
        let el = box?.querySelector(selector);
        if (!el) return null;
        // Walk up through submenus: the outermost closed or hidden one wins
        for (let sub = el.closest('.submenu'); sub && box.contains(sub); sub = sub.parentElement?.closest('.submenu')) {
            if (!sub.classList.contains('open') || !visible(sub)) el = sub.previousElementSibling;
        }
        return visible(el) ? el : null;
    };

    const measure = () => {
        frame = 0;
        const box = containerRef.value;
        if (!box) return;
        const el = target();
        if (!el) {
            style.value = { ...style.value, opacity: 0 };
            return;
        }
        const b = box.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const x = r.left - b.left + box.scrollLeft - box.clientLeft;
        const y = r.top - b.top + box.scrollTop - box.clientTop;
        style.value = {
            opacity: 1,
            width: `${r.width}px`,
            height: `${r.height}px`,
            transform: `translate(${x}px, ${y}px)`,
            // First placement jumps straight there; after that it glides
            ...(placed ? {} : { transition: 'none' })
        };
        placed = true;
    };

    const schedule = () => {
        if (!frame) frame = requestAnimationFrame(measure);
    };

    let box = null;
    let resizeObs;
    let mutationObs;

    const detach = () => {
        resizeObs?.disconnect();
        mutationObs?.disconnect();
        box?.removeEventListener('transitionend', schedule);
        box = null;
    };

    const attach = (el) => {
        detach();
        placed = false;
        style.value = { opacity: 0 };
        if (!el) return;
        box = el;
        resizeObs = new ResizeObserver(schedule);
        resizeObs.observe(box);
        for (const child of box.children) resizeObs.observe(child);
        // Active / open classes change on navigation, when groups toggle and as lists filter
        mutationObs = new MutationObserver((records) => {
            if (records.some((r) => !(r.target.classList && r.target.classList.contains('menu-glider')))) schedule();
        });
        mutationObs.observe(box, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
        box.addEventListener('transitionend', schedule);
        schedule();
    };

    watch(containerRef, attach, { flush: 'post', immediate: true });
    window.addEventListener('resize', schedule, { passive: true });

    onBeforeUnmount(() => {
        detach();
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
    });

    return style;
}
