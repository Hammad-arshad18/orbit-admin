import { reducedMotion } from '@/composables/useMotion';

/**
 * v-count-up: counts a formatted figure up from zero when it first appears in
 * view, and from the old value to the new one when it changes.
 *
 *   <div v-count-up class="kpi-value">{{ money(total) }}</div>
 *
 * It keeps the text's own formatting (prefix, suffix, decimals, thousands
 * separators: "$98,420", "3.86%", "+$1,204.50") and only touches the text node
 * Vue renders, so later updates from Vue still land.
 */

const NUMBER = /-?\d[\d,]*(?:\.\d+)?|-?\.\d+/;
const DURATION = 900;
const ease = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

function textNode(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (NUMBER.test(n.nodeValue)) return n;
    return null;
}

function parse(text) {
    const m = text.match(NUMBER);
    if (!m) return null;
    const raw = m[0];
    return {
        before: text.slice(0, m.index),
        after: text.slice(m.index + raw.length),
        value: parseFloat(raw.replace(/,/g, '')),
        decimals: (raw.split('.')[1] || '').length,
        grouped: raw.includes(',')
    };
}

const format = (p, v) =>
    p.before + v.toLocaleString('en-US', { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals, useGrouping: p.grouped }) + p.after;

function write(el, node, text) {
    node.nodeValue = text;
    el._countWritten = text;
}

function run(el, from) {
    const node = textNode(el);
    const target = node && parse(node.nodeValue);
    if (!target) return;
    cancelAnimationFrame(el._countFrame);
    const final = node.nodeValue;
    el._countFinal = el._countWritten = final;
    if (reducedMotion() || from === target.value) return;

    const start = performance.now();
    const step = (now) => {
        // Vue replaced the text meanwhile: let the update hook take over
        if (el._countFinal !== final) return;
        const t = Math.min(1, (now - start) / DURATION);
        el._countCurrent = from + (target.value - from) * ease(t);
        write(el, node, t === 1 ? final : format(target, el._countCurrent));
        el._countFrame = t < 1 ? requestAnimationFrame(step) : 0;
    };
    el._countCurrent = from;
    write(el, node, format(target, from));
    el._countFrame = requestAnimationFrame(step);
}

export default {
    mounted(el) {
        // Count only figures that are on screen when the page opens; anything
        // further down simply shows its value (no flash of zero while scrolling).
        const r = el.getBoundingClientRect();
        const onScreen = r.bottom > 0 && r.top < window.innerHeight;
        if (onScreen) run(el, 0);
        else el._countFinal = el._countWritten = textNode(el)?.nodeValue;
    },
    updated(el) {
        const node = textNode(el);
        // Re-renders that didn't change the figure leave our last write in place
        if (!node || node.nodeValue === el._countWritten) return;
        const previous = parse(el._countFinal || '')?.value ?? 0;
        // Restart from wherever the running count currently is
        const from = el._countFrame && el._countCurrent !== undefined ? el._countCurrent : previous;
        run(el, from);
    },
    beforeUnmount(el) {
        cancelAnimationFrame(el._countFrame);
    }
};
