<script setup>
/**
 * Treemap: each item is a tile whose area is its share of the total, laid
 * out with the squarified algorithm so tiles stay close to square. Good for
 * storage by folder, revenue by plan or region, traffic by page.
 * Each item: { label, value, color?, hint? }
 *
 *   <OTreemap :items="revenueByPlan" :format="money" :height="300" @select="open" />
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({
    items: { type: Array, required: true },
    height: { type: Number, default: 280 },
    format: { type: Function, default: (v) => v.toLocaleString('en-US') },
    gap: { type: Number, default: 4 }
});
const emit = defineEmits(['select']);

const box = ref();
const width = ref(0);
let obs;
onMounted(() => {
    obs = new ResizeObserver(([e]) => (width.value = e.contentRect.width));
    obs.observe(box.value);
});
onBeforeUnmount(() => obs?.disconnect());

/** Squarified treemap (Bruls, Huizing & van Wijk): rows of tiles with the best worst aspect ratio. */
function squarify(nodes, x, y, w, h) {
    const out = [];
    const worst = (row, side) => {
        const s = row.reduce((a, n) => a + n.area, 0);
        const max = Math.max(...row.map((n) => n.area));
        const min = Math.min(...row.map((n) => n.area));
        return Math.max((side * side * max) / (s * s), (s * s) / (side * side * min));
    };
    const place = (row) => {
        const s = row.reduce((a, n) => a + n.area, 0);
        if (w >= h) {
            const rw = s / h;
            let cy = y;
            row.forEach((n) => {
                const rh = n.area / rw;
                out.push({ ...n, x, y: cy, w: rw, h: rh });
                cy += rh;
            });
            x += rw;
            w -= rw;
        } else {
            const rh = s / w;
            let cx = x;
            row.forEach((n) => {
                const rw = n.area / rh;
                out.push({ ...n, x: cx, y, w: rw, h: rh });
                cx += rw;
            });
            y += rh;
            h -= rh;
        }
    };
    let row = [];
    const rest = [...nodes];
    while (rest.length) {
        const side = Math.min(w, h);
        if (!row.length || worst([...row, rest[0]], side) <= worst(row, side)) row.push(rest.shift());
        else {
            place(row);
            row = [];
        }
    }
    if (row.length) place(row);
    return out;
}

const total = computed(() => props.items.reduce((s, i) => s + i.value, 0));
const tiles = computed(() => {
    const W = width.value;
    const H = props.height;
    if (!W || !total.value) return [];
    const sorted = props.items.filter((i) => i.value > 0).sort((a, b) => b.value - a.value);
    const nodes = sorted.map((item, rank) => ({ item, rank, area: (item.value / total.value) * W * H }));
    return squarify(nodes, 0, 0, W, H).map((t) => ({
        ...t,
        share: t.item.value / total.value,
        size: t.w > 120 && t.h > 64 ? 'lg' : t.w > 64 && t.h > 38 ? 'md' : 'sm'
    }));
});

// Default palette: the primary color, stepping lighter by rank
const STEPS = [600, 500, 400, 300, 200, 100];
const fill = (t) => t.item.color || `var(--p-primary-${STEPS[Math.min(t.rank, STEPS.length - 1)]})`;
const dark = (t) => (t.item.color ? true : t.rank < 3);
const pct = (v) => `${(v * 100).toFixed(v < 0.1 ? 1 : 0)}%`;
</script>

<template>
    <div ref="box" class="o-treemap" :style="{ height: `${height}px`, '--gap': `${gap / 2}px` }" role="list" :aria-label="`${items.length} items, ${format(total)} in total`">
        <button
            v-for="t in tiles"
            :key="t.item.label"
            type="button"
            class="o-tile"
            :class="[`is-${t.size}`, { 'on-dark': dark(t) }]"
            :style="{ left: `${t.x}px`, top: `${t.y}px`, width: `${t.w}px`, height: `${t.h}px`, '--fill': fill(t), animationDelay: `${t.rank * 45}ms` }"
            role="listitem"
            :aria-label="`${t.item.label}: ${format(t.item.value)}, ${pct(t.share)}`"
            :title="`${t.item.label} · ${format(t.item.value)} (${pct(t.share)})`"
            @click="emit('select', t.item)"
        >
            <span class="o-tile-in">
                <span class="o-tile-label">{{ t.item.label }}</span>
                <span v-if="t.size !== 'sm'" class="o-tile-value mono">{{ format(t.item.value) }}</span>
                <span v-if="t.size === 'lg'" class="o-tile-share mono">{{ pct(t.share) }}<template v-if="t.item.hint"> · {{ t.item.hint }}</template></span>
            </span>
        </button>
    </div>
</template>

<style scoped>
.o-treemap {
    position: relative;
    width: 100%;
    margin: calc(var(--gap) * -1);
    width: calc(100% + var(--gap) * 2);
}

.o-tile {
    all: unset;
    box-sizing: border-box;
    position: absolute;
    padding: var(--gap);
    cursor: pointer;
    animation: o-tile-in 0.6s var(--ease-out) backwards;
}

.o-tile-in {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 0.7rem 0.8rem;
    border-radius: calc(var(--radius-sm) - 2px);
    background: var(--fill);
    color: var(--p-primary-950);
    overflow: hidden;
    transition: filter var(--dur-state) ease, transform var(--dur-move) var(--ease-out), box-shadow var(--dur-state) ease;
}

/* A soft highlight in the corner gives each tile some depth */
.o-tile-in::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 90% at 0% 0%, rgb(255 255 255 / 0.22), transparent 60%);
    pointer-events: none;
}

.o-tile.on-dark .o-tile-in {
    color: #fff;
}

.o-tile:hover .o-tile-in {
    filter: brightness(1.08) saturate(1.05);
    box-shadow: 0 12px 28px -14px rgb(15 23 42 / 0.5);
}

.o-tile:focus-visible .o-tile-in {
    box-shadow: 0 0 0 2px var(--app-card), 0 0 0 4px var(--p-primary-color);
}

.o-tile:active .o-tile-in {
    transform: scale(0.98);
}

.o-tile-label {
    font-weight: 650;
    font-size: 0.85rem;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.is-sm .o-tile-in {
    padding: 0.35rem 0.45rem;
}

.is-sm .o-tile-label {
    font-size: 0.72rem;
}

.o-tile-value {
    font-size: 0.85rem;
    font-weight: 600;
    opacity: 0.85;
}

.is-lg .o-tile-value {
    order: 2;
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    opacity: 1;
}

.is-lg .o-tile-share {
    order: 1;
    font-size: 0.75rem;
    opacity: 0.8;
    margin-top: 0.15rem;
    margin-bottom: auto;
}

@keyframes o-tile-in {
    from {
        opacity: 0;
        transform: scale(0.92);
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-tile {
        animation: none;
    }
}
</style>
