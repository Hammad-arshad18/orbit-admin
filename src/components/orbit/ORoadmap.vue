<script setup>
/**
 * Roadmap timeline (Gantt): one row per piece of work, bars from start to end
 * date filled to their progress, diamonds for milestones, a line for today,
 * and rows grouped under headings. Scrolls sideways on narrow screens with the
 * names pinned on the left.
 * Each item: { id, label, start, end, group?, progress?, owner?, color?, milestone? }
 *
 *   <ORoadmap :items="roadmap" today="2026-12-05" @select="openItem" />
 */
import { computed, ref } from 'vue';
import OAvatar from './OAvatar.vue';

const props = defineProps({
    items: { type: Array, required: true },
    from: { type: [String, Date], default: null },
    to: { type: [String, Date], default: null },
    today: { type: [String, Date], default: () => new Date() },
    groups: { type: Array, default: null }, // [{ key, label, color }]; order and colors for item.group
    dayWidth: { type: Number, default: 11 }
});
const emit = defineEmits(['select']);

const DAY = 86400000;
const toDate = (v) => {
    const d = typeof v === 'string' ? new Date(`${v.slice(0, 10)}T00:00`) : new Date(v);
    d.setHours(0, 0, 0, 0);
    return d;
};
const monday = (d) => {
    const x = new Date(d);
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    return x;
};

const range = computed(() => {
    const starts = props.items.map((i) => toDate(i.start));
    const ends = props.items.map((i) => toDate(i.end || i.start));
    const a = props.from ? toDate(props.from) : monday(new Date(Math.min(...starts) - 3 * DAY));
    const bRaw = props.to ? toDate(props.to) : new Date(Math.max(...ends) + 7 * DAY);
    const b = props.to ? bRaw : new Date(monday(bRaw).getTime() + 7 * DAY);
    return { a, b, days: Math.round((b - a) / DAY) };
});
const pos = (d) => ((toDate(d) - range.value.a) / DAY / range.value.days) * 100;

const weeks = computed(() => {
    const out = [];
    for (let d = monday(range.value.a); d < range.value.b; d = new Date(d.getTime() + 7 * DAY)) {
        if (d >= range.value.a) out.push({ left: pos(d), label: d.getDate(), date: d });
    }
    return out;
});
const months = computed(() => {
    const out = [];
    const d = new Date(range.value.a.getFullYear(), range.value.a.getMonth(), 1);
    while (d < range.value.b) {
        const next = new Date(d.getFullYear(), d.getMonth() + 1, 1);
        const left = Math.max(0, pos(d));
        const right = Math.min(100, pos(next));
        if (right > left) out.push({ key: d.toISOString(), left, width: right - left, label: d.toLocaleDateString('en-US', { month: 'long', year: d.getMonth() === 0 || !out.length ? 'numeric' : undefined }) });
        d.setMonth(d.getMonth() + 1);
    }
    return out;
});
const todayPos = computed(() => {
    const p = pos(props.today);
    return p >= 0 && p <= 100 ? p : null;
});

const groupMeta = computed(() => {
    if (props.groups) return props.groups;
    const keys = [...new Set(props.items.map((i) => i.group).filter(Boolean))];
    return keys.map((k) => ({ key: k, label: k }));
});
const rows = computed(() => {
    const bar = (i, color) => {
        const start = pos(i.start);
        const end = i.milestone ? start : pos(new Date(toDate(i.end || i.start).getTime() + DAY));
        const days = Math.round((toDate(i.end || i.start) - toDate(i.start)) / DAY) + 1;
        return { type: 'item', key: i.id ?? i.label, item: i, left: start, width: end - start, days, color: i.color || color || null, wide: days * props.dayWidth > 120 };
    };
    if (!groupMeta.value.length) return props.items.map((i) => bar(i));
    const out = [];
    for (const g of groupMeta.value) {
        const members = props.items.filter((i) => i.group === g.key);
        if (!members.length) continue;
        const done = members.reduce((s, i) => s + (i.progress ?? 0), 0) / members.length;
        out.push({ type: 'group', key: `g:${g.key}`, label: g.label, color: g.color || null, count: members.length, progress: Math.round(done) });
        members.forEach((i) => out.push(bar(i, g.color)));
    }
    return out;
});

const fmt = (d) => toDate(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const tip = ref(null);
const host = ref();
function show(row, e) {
    const b = e.currentTarget.getBoundingClientRect();
    const h = host.value.getBoundingClientRect();
    const x = Math.min(Math.max(b.left - h.left + Math.min(b.width, 260) / 2, 120), h.width - 120);
    tip.value = { row, x, y: b.bottom - h.top + 8 };
}
const hide = () => (tip.value = null);
const isLate = (i) => !i.milestone && (i.progress ?? 0) < 100 && toDate(i.end) < toDate(props.today);
</script>

<template>
    <div ref="host" class="o-rm" :style="{ '--days': range.days, '--day': `${dayWidth}px` }" @mouseleave="hide">
        <div class="o-rm-scroll" @scroll="hide">
            <div class="o-rm-inner">
                <div class="o-rm-head">
                    <div class="o-rm-corner">Work</div>
                    <div class="o-rm-scale">
                        <div class="o-rm-months">
                            <span v-for="m in months" :key="m.key" :style="{ left: `${m.left}%`, width: `${m.width}%` }">{{ m.label }}</span>
                        </div>
                        <div class="o-rm-weeks">
                            <span v-for="w in weeks.filter((w) => w.left > 1.5 && w.left < 98.5)" :key="w.left" :style="{ left: `${w.left}%` }">{{ w.label }}</span>
                        </div>
                        <span v-if="todayPos !== null" class="o-rm-today-pill" :style="{ left: `${todayPos}%` }">Today</span>
                    </div>
                </div>

                <div class="o-rm-body">
                    <div class="o-rm-grid" aria-hidden="true">
                        <span v-for="w in weeks" :key="w.left" class="o-rm-line" :style="{ left: `${w.left}%` }" />
                        <span v-if="todayPos !== null" class="o-rm-today" :style="{ left: `${todayPos}%` }" />
                    </div>

                    <template v-for="(r, i) in rows" :key="r.key">
                        <div v-if="r.type === 'group'" class="o-rm-row o-rm-group" :style="{ '--bar': r.color || null }">
                            <div class="o-rm-label">
                                <span class="o-rm-gdot" aria-hidden="true" />
                                <strong>{{ r.label }}</strong>
                                <span class="o-rm-gcount mono">{{ r.count }}</span>
                                <span class="o-rm-gpct mono">{{ r.progress }}%</span>
                            </div>
                            <div class="o-rm-track" />
                        </div>
                        <div v-else class="o-rm-row" :style="{ '--bar': r.color || null }">
                            <div class="o-rm-label">
                                <span class="o-rm-name" :title="r.item.label">{{ r.item.label }}</span>
                                <OAvatar v-if="r.item.owner" :name="r.item.owner" size="sm" />
                            </div>
                            <div class="o-rm-track">
                                <button
                                    v-if="r.item.milestone"
                                    type="button"
                                    class="o-rm-milestone"
                                    :style="{ left: `${r.left}%`, animationDelay: `${i * 30}ms` }"
                                    :aria-label="`Milestone ${r.item.label}, ${fmt(r.item.start)}`"
                                    @mouseenter="show(r, $event)"
                                    @focus="show(r, $event)"
                                    @blur="hide"
                                    @click="emit('select', r.item)"
                                >
                                    <span class="o-rm-diamond" />
                                    <span class="o-rm-mlabel">{{ fmt(r.item.start) }}</span>
                                </button>
                                <button
                                    v-else
                                    type="button"
                                    class="o-rm-bar"
                                    :class="{ narrow: !r.wide, late: isLate(r.item), complete: (r.item.progress ?? 0) >= 100 }"
                                    :style="{ left: `${r.left}%`, width: `${r.width}%`, '--p': `${r.item.progress ?? 0}%`, animationDelay: `${i * 30}ms` }"
                                    :aria-label="`${r.item.label}: ${fmt(r.item.start)} to ${fmt(r.item.end)}, ${r.item.progress ?? 0}% done`"
                                    @mouseenter="show(r, $event)"
                                    @focus="show(r, $event)"
                                    @blur="hide"
                                    @click="emit('select', r.item)"
                                >
                                    <span class="o-rm-fill" />
                                    <span v-for="layer in ['base', 'on-fill']" :key="layer" class="o-rm-content" :class="layer" aria-hidden="true">
                                        <span class="o-rm-text"><i v-if="(r.item.progress ?? 0) >= 100" class="pi pi-check" />{{ r.wide ? r.item.label : '' }}</span>
                                        <span v-if="r.wide" class="o-rm-pct mono">{{ r.item.progress ?? 0 }}%</span>
                                    </span>
                                </button>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>

        <div v-if="tip" class="o-rm-tip" :style="{ left: `${tip.x}px`, top: `${tip.y}px` }" role="status">
            <strong>{{ tip.row.item.label }}</strong>
            <span v-if="tip.row.item.milestone">Milestone · {{ fmt(tip.row.item.start) }}</span>
            <template v-else>
                <span class="mono">{{ fmt(tip.row.item.start) }} – {{ fmt(tip.row.item.end) }} · {{ tip.row.days }} days</span>
                <span class="o-rm-tip-bar"><i :style="{ width: `${tip.row.item.progress ?? 0}%` }" /></span>
                <span>{{ tip.row.item.progress ?? 0 }}% done<template v-if="tip.row.item.owner"> · {{ tip.row.item.owner }}</template><template v-if="isLate(tip.row.item)"> · <b class="o-rm-late">Past due</b></template></span>
            </template>
        </div>
    </div>
</template>

<style scoped>
.o-rm {
    --label-w: 15rem;
    --row-h: 2.75rem;
    --bar: var(--p-primary-color);
    position: relative;
}

.o-rm-scroll {
    overflow-x: auto;
    border-radius: var(--radius-sm);
    border: 1px solid var(--app-border);
}

.o-rm-inner {
    min-width: calc(var(--label-w) + var(--days) * var(--day));
}

.o-rm-head,
.o-rm-row {
    display: grid;
    grid-template-columns: var(--label-w) minmax(0, 1fr);
}

.o-rm-head {
    border-bottom: 1px solid var(--app-border);
    background: var(--well);
}

.o-rm-corner,
.o-rm-label {
    position: sticky;
    left: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0 0.9rem;
    border-right: 1px solid var(--app-border);
    background: var(--glass-strong);
    backdrop-filter: blur(8px);
    min-width: 0;
}

.o-rm-corner {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--app-muted);
}

.o-rm-scale {
    position: relative;
    height: 3.4rem;
}

.o-rm-months span,
.o-rm-weeks span {
    position: absolute;
    white-space: nowrap;
}

.o-rm-months span {
    top: 0.5rem;
    padding-left: 0.6rem;
    font-size: 0.8rem;
    font-weight: 650;
    border-left: 1px solid var(--app-border);
    overflow: hidden;
    text-overflow: ellipsis;
}

.o-rm-weeks span {
    bottom: 0.45rem;
    transform: translateX(-50%);
    font-size: 0.7rem;
    color: var(--app-muted);
    font-variant-numeric: tabular-nums;
}

.o-rm-today-pill {
    position: absolute;
    bottom: -0.65rem;
    transform: translateX(-50%);
    z-index: 2;
    padding: 0.1rem 0.45rem;
    border-radius: 999px;
    font-size: 0.65rem;
    font-weight: 700;
    color: #fff;
    background: #f43f5e;
    box-shadow: 0 4px 10px -4px #f43f5e;
}

.o-rm-body {
    position: relative;
}

.o-rm-grid {
    position: absolute;
    inset: 0 0 0 var(--label-w);
    pointer-events: none;
}

.o-rm-line {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: color-mix(in srgb, var(--app-border) 70%, transparent);
}

.o-rm-today {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    margin-left: -1px;
    background: #f43f5e;
    z-index: 2;
    box-shadow: 0 0 10px #f43f5e80;
}

.o-rm-row {
    height: var(--row-h);
    border-bottom: 1px solid color-mix(in srgb, var(--app-border) 60%, transparent);
}

.o-rm-row:last-child {
    border-bottom: 0;
}

.o-rm-row:not(.o-rm-group):hover {
    background: color-mix(in srgb, var(--app-hover) 50%, transparent);
}

.o-rm-group {
    height: 2.4rem;
    background: color-mix(in srgb, var(--bar) 5%, transparent);
}

.o-rm-group .o-rm-label {
    font-size: 0.8rem;
}

.o-rm-gdot {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 3px;
    background: var(--bar);
}

.o-rm-gcount {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.05rem 0.4rem;
    border-radius: 999px;
    background: var(--app-hover);
    color: var(--app-muted);
}

.o-rm-gpct {
    margin-left: auto;
    font-size: 0.75rem;
    color: var(--app-muted);
}

.o-rm-name {
    font-size: 0.85rem;
    font-weight: 560;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.o-rm-track {
    position: relative;
}

.o-rm-bar {
    all: unset;
    box-sizing: border-box;
    position: absolute;
    top: 50%;
    height: 1.75rem;
    margin-top: -0.875rem;
    min-width: 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.6rem;
    border-radius: 7px;
    overflow: hidden;
    cursor: pointer;
    background: color-mix(in srgb, var(--bar) 18%, var(--app-card));
    border: 1px solid color-mix(in srgb, var(--bar) 40%, transparent);
    color: var(--app-text);
    font-size: 0.75rem;
    font-weight: 600;
    transform-origin: left;
    animation: o-rm-grow 0.7s var(--ease-out) backwards;
    transition: box-shadow var(--dur-state) ease, transform var(--dur-state) var(--ease-out);
}

.o-rm-bar:hover,
.o-rm-bar:focus-visible {
    box-shadow: 0 8px 18px -10px color-mix(in srgb, var(--bar) 80%, black);
    transform: translateY(-1px);
}

.o-rm-bar:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

/* Progress: the done part of the bar in full color */
.o-rm-fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--p);
    background: linear-gradient(90deg, var(--bar), color-mix(in srgb, var(--bar) 80%, white));
}

/* The label is drawn twice: dark over the empty part, white over the filled part */
.o-rm-content {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.6rem;
    color: color-mix(in srgb, var(--bar) 30%, var(--app-text));
}

.o-rm-content.on-fill {
    color: #fff;
    clip-path: inset(0 calc(100% - var(--p)) 0 0);
}

.o-rm-text,
.o-rm-pct {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.o-rm-text {
    flex: 1;
    min-width: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
}

.o-rm-text .pi {
    font-size: 0.7rem;
}

.o-rm-pct {
    font-size: 0.7rem;
    opacity: 0.85;
}

.o-rm-bar.late {
    border-color: color-mix(in srgb, #f43f5e 60%, transparent);
    background:
        repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in srgb, #f43f5e 10%, transparent) 6px 12px),
        color-mix(in srgb, var(--bar) 14%, var(--app-card));
}

.o-rm-milestone {
    all: unset;
    position: absolute;
    top: 50%;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    transform: translate(-0.5rem, -50%);
    cursor: pointer;
    animation: o-rm-pop 0.5s var(--ease-spring) backwards;
}

.o-rm-diamond {
    width: 1rem;
    height: 1rem;
    transform: rotate(45deg);
    border-radius: 3px;
    background: var(--bar);
    box-shadow: 0 0 0 3px var(--app-card), 0 4px 10px -2px color-mix(in srgb, var(--bar) 70%, transparent);
}

.o-rm-mlabel {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--app-muted);
    white-space: nowrap;
}

.o-rm-milestone:focus-visible .o-rm-diamond {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 3px;
}

.o-rm-tip {
    position: absolute;
    z-index: 10;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 13rem;
    padding: 0.65rem 0.8rem;
    border-radius: var(--radius-sm);
    background: var(--p-surface-900);
    color: var(--p-surface-0);
    font-size: 0.75rem;
    pointer-events: none;
    box-shadow: 0 14px 30px -12px rgb(0 0 0 / 0.5);
}

.o-rm-tip span {
    color: color-mix(in srgb, currentColor 75%, transparent);
}

.app-dark .o-rm-tip {
    background: var(--p-surface-0);
    color: var(--p-surface-900);
}

.o-rm-tip-bar {
    height: 4px;
    border-radius: 999px;
    background: rgb(127 127 127 / 0.35);
    overflow: hidden;
    margin: 0.2rem 0;
}

.o-rm-tip-bar i {
    display: block;
    height: 100%;
    background: var(--p-primary-400);
}

.o-rm-late {
    color: #fb7185;
}

.app-dark .o-rm-late {
    color: #e11d48;
}

@keyframes o-rm-grow {
    from {
        opacity: 0;
        transform: scaleX(0.2);
    }
}

@keyframes o-rm-pop {
    from {
        opacity: 0;
        transform: translate(-0.5rem, -50%) scale(0.3);
    }
}

@media (max-width: 640px) {
    .o-rm {
        --label-w: 10rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-rm-bar,
    .o-rm-milestone {
        animation: none;
    }
}
</style>
