/**
 * Small motion helpers shared by the layout, the charts and the command palette.
 * CSS animations are already switched off by the reduced-motion rule in
 * styles.css; Web Animations and View Transitions check `reducedMotion()`.
 */

const query = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

/** True when the visitor asked for less motion (read live, so OS changes apply at once). */
export const reducedMotion = () => !!query?.matches;

/** Resolves after two animation frames, once the browser has painted the latest DOM. */
export const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

/**
 * Timer-based wait. Use this instead of nextFrame() inside a View Transition
 * update callback: rendering (and so requestAnimationFrame) is paused there.
 */
export const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

export const EASE_OUT = 'cubic-bezier(.2, .8, .2, 1)';
export const EASE_SPRING = 'cubic-bezier(.34, 1.4, .64, 1)';

/**
 * Staggered rise-in for the blocks of a page. Only elements already in the
 * viewport animate; `fill: backwards` means the resting state never depends on
 * the animation, so nothing can get stuck invisible.
 */
export function cascade(root, { max = 12, step = 45, delay = 0 } = {}) {
    if (!root || root.nodeType !== 1 || reducedMotion() || !root.animate) return;
    // The page's blocks: its direct children, with grids expanded into their cells
    const blocks = [...root.children].flatMap((el) => (el.classList.contains('grid') ? [...el.children] : [el]));
    const targets = blocks
        .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.height > 0 && r.top < window.innerHeight;
        })
        .slice(0, max);
    targets.forEach((el, i) =>
        el.animate(
            [
                { opacity: 0, transform: 'translateY(14px) scale(.985)' },
                { opacity: 1, transform: 'none' }
            ],
            { duration: 520, delay: delay + i * step, easing: EASE_OUT, fill: 'backwards' }
        )
    );
}
