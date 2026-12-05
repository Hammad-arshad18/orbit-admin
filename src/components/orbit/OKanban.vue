<script setup>
/**
 * Kanban board. Drag cards between columns with a mouse or finger (hold
 * briefly on touch screens), or with the keyboard: focus a card, press Space
 * to pick it up, arrow keys to move it, Space to drop and Esc to cancel.
 * Cards slide out of the way as you move; work-in-progress limits warn when a
 * column is over.
 *
 *   <OKanban v-model="tasks" :columns="columns" group-by="status" addable @add="createTask" @open="edit" />
 *
 * columns: [{ key, label, color?, limit? }]
 * Without a #card slot, cards use OKanbanCard: title, tags[], priority, progress, due, comments,
 * attachments, assignee. The last column counts as done, so its cards never show as overdue.
 */
import { computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue';
import OKanbanCard from './OKanbanCard.vue';

const props = defineProps({
    modelValue: { type: Array, required: true },
    columns: { type: Array, required: true },
    groupBy: { type: String, default: 'status' },
    itemKey: { type: String, default: 'id' },
    addable: { type: Boolean, default: false }
});
const emit = defineEmits(['update:modelValue', 'move', 'open', 'add']);

const board = ref();
const lists = {};
const drag = reactive({ item: null, active: false, keyboard: false, to: null, index: 0, x: 0, y: 0, dx: 0, dy: 0, w: 0, h: 0 });
const live = ref('');
let pending = null;
let suppressClick = false;

const keyOf = (item) => item[props.itemKey];
const inColumn = (col) => props.modelValue.filter((i) => i[props.groupBy] === col);
const counts = computed(() => Object.fromEntries(props.columns.map((c) => [c.key, inColumn(c.key).length])));

/** What a column shows: its cards, minus the one in hand, plus a gap (or the lifted card) where it would land. */
function cardsOf(col) {
    const own = inColumn(col).filter((i) => !drag.active || keyOf(i) !== keyOf(drag.item));
    if (!drag.active || drag.to !== col) return own.map((item) => ({ item, key: keyOf(item) }));
    const out = own.map((item) => ({ item, key: keyOf(item) }));
    const slot = drag.keyboard ? { item: drag.item, key: keyOf(drag.item), lifted: true } : { placeholder: true, key: '__placeholder' };
    out.splice(Math.min(drag.index, out.length), 0, slot);
    return out;
}

/* ---------- Commit a move ---------- */
function commit() {
    const item = drag.item;
    const from = item[props.groupBy];
    const to = drag.to;
    const rest = props.modelValue.filter((i) => keyOf(i) !== keyOf(item));
    const target = rest.filter((i) => i[props.groupBy] === to);
    const moved = { ...item, [props.groupBy]: to };
    let at;
    if (drag.index < target.length) at = rest.indexOf(target[drag.index]);
    else if (target.length) at = rest.indexOf(target[target.length - 1]) + 1;
    else at = rest.length;
    rest.splice(at, 0, moved);
    emit('update:modelValue', rest);
    emit('move', { item: moved, from, to, index: Math.min(drag.index, target.length) });
    return moved;
}

function reset() {
    Object.assign(drag, { item: null, active: false, keyboard: false, to: null, index: 0 });
    document.documentElement.classList.remove('o-kb-dragging');
}

/* ---------- Pointer dragging ---------- */
function onPointerDown(e, item) {
    if (e.button !== 0 || drag.keyboard || e.target.closest('button, a, input, textarea, [data-no-drag]')) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    pending = { item, el, sx: e.clientX, sy: e.clientY, rect, touch: e.pointerType === 'touch', ready: e.pointerType !== 'touch', timer: null };
    // Touch: hold still for a moment before the card lifts, so a swipe still scrolls
    if (pending.touch) pending.timer = setTimeout(() => pending && ((pending.ready = true), start(pending.sx, pending.sy), navigator.userActivation?.hasBeenActive && navigator.vibrate?.(8)), 260);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', cancelPointer);
    window.addEventListener('touchmove', blockScroll, { passive: false });
}

function start(x, y) {
    const { item, rect } = pending;
    Object.assign(drag, { item, active: true, keyboard: false, to: item[props.groupBy], w: rect.width, h: rect.height, dx: x - rect.left, dy: y - rect.top, x, y });
    drag.index = inColumn(item[props.groupBy]).findIndex((i) => keyOf(i) === keyOf(item));
    document.documentElement.classList.add('o-kb-dragging');
    autoScroll();
}

function onPointerMove(e) {
    if (!pending) return;
    if (!drag.active) {
        const far = Math.hypot(e.clientX - pending.sx, e.clientY - pending.sy) > 6;
        if (!far) return;
        if (!pending.ready) return cancelPointer(); // a swipe before the hold: let it scroll
        start(e.clientX, e.clientY);
    }
    drag.x = e.clientX;
    drag.y = e.clientY;
    locate();
}

function locate() {
    // Column: the one under the pointer, or the nearest one horizontally
    let best = null;
    let bestDist = Infinity;
    for (const c of props.columns) {
        const el = lists[c.key];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const dist = drag.x < r.left ? r.left - drag.x : drag.x > r.right ? drag.x - r.right : 0;
        if (dist < bestDist) [best, bestDist] = [c.key, dist];
    }
    if (!best) return;
    // Position: how many cards' middles are above the pointer
    // (layout offsets, not on-screen boxes, so cards sliding out of the way don't flip the answer)
    const list = lists[best];
    const top = list.getBoundingClientRect().top;
    const cards = [...list.querySelectorAll(':scope > [data-kb-card]')];
    const index = cards.filter((el) => top + el.offsetTop + el.offsetHeight / 2 < drag.y).length;
    drag.to = best;
    drag.index = index;
}

let raf = 0;
function autoScroll() {
    cancelAnimationFrame(raf);
    const tick = () => {
        if (!drag.active || drag.keyboard) return;
        const el = board.value;
        if (el) {
            const r = el.getBoundingClientRect();
            const edge = 70;
            if (drag.x < r.left + edge) el.scrollLeft -= Math.ceil((r.left + edge - drag.x) / 6);
            else if (drag.x > r.right - edge) el.scrollLeft += Math.ceil((drag.x - (r.right - edge)) / 6);
        }
        if (drag.y < 80) window.scrollBy(0, -8);
        else if (drag.y > window.innerHeight - 80) window.scrollBy(0, 8);
        locate();
        raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
}

function onPointerUp() {
    if (drag.active && !drag.keyboard) {
        const moved = commit();
        suppressClick = true;
        setTimeout(() => (suppressClick = false));
        announce(`${title(moved)} moved to ${label(moved[props.groupBy])}.`);
        reset();
    }
    cleanup();
}

function cancelPointer() {
    if (drag.active && !drag.keyboard) reset();
    cleanup();
}

function blockScroll(e) {
    if (drag.active) e.preventDefault();
}

function cleanup() {
    if (pending?.timer) clearTimeout(pending.timer);
    pending = null;
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', cancelPointer);
    window.removeEventListener('touchmove', blockScroll);
}
onBeforeUnmount(() => {
    cleanup();
    reset();
});

/* ---------- Keyboard dragging ---------- */
const title = (item) => item.title || item.label || String(keyOf(item));
const label = (key) => props.columns.find((c) => c.key === key)?.label || key;
const announce = (text) => {
    live.value = '';
    nextTick(() => (live.value = text));
};
const position = () => `${label(drag.to)}, position ${drag.index + 1} of ${inColumn(drag.to).filter((i) => keyOf(i) !== keyOf(drag.item)).length + 1}`;

function focusCard(item) {
    nextTick(() => board.value?.querySelector(`[data-kb-key="${CSS.escape(String(keyOf(item)))}"]`)?.focus());
}

function onKey(e, item) {
    if (e.target !== e.currentTarget) return;
    const col = props.columns.findIndex((c) => c.key === (drag.keyboard ? drag.to : item[props.groupBy]));
    if (!drag.keyboard) {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (e.key === 'Enter' && !e.shiftKey) return emit('open', item);
            Object.assign(drag, { item, active: true, keyboard: true, to: item[props.groupBy] });
            drag.index = inColumn(drag.to).findIndex((i) => keyOf(i) === keyOf(item));
            announce(`Picked up ${title(item)}. ${position()}. Use the arrow keys to move, Space to drop, Escape to cancel.`);
        }
        return;
    }
    const size = () => inColumn(drag.to).filter((i) => keyOf(i) !== keyOf(drag.item)).length;
    if (e.key === 'ArrowUp') drag.index = Math.max(0, drag.index - 1);
    else if (e.key === 'ArrowDown') drag.index = Math.min(size(), drag.index + 1);
    else if (e.key === 'ArrowLeft' && col > 0) {
        drag.to = props.columns[col - 1].key;
        drag.index = Math.min(drag.index, size());
    } else if (e.key === 'ArrowRight' && col < props.columns.length - 1) {
        drag.to = props.columns[col + 1].key;
        drag.index = Math.min(drag.index, size());
    } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        const moved = commit();
        announce(`Dropped ${title(moved)} in ${position()}.`);
        reset();
        return focusCard(moved);
    } else if (e.key === 'Escape') {
        const original = drag.item;
        announce(`Cancelled. ${title(original)} is back in ${label(original[props.groupBy])}.`);
        reset();
        return focusCard(original);
    } else return;
    e.preventDefault();
    announce(position());
    focusCard(drag.item);
}

// Tabbing away from a card in hand puts it back
function onFocusOut() {
    setTimeout(() => {
        if (drag.keyboard && !board.value?.contains(document.activeElement)) {
            announce(`Move cancelled. ${title(drag.item)} is back in ${label(drag.item[props.groupBy])}.`);
            reset();
        }
    });
}

function onClick(item) {
    if (!suppressClick && !drag.keyboard) emit('open', item);
}

/* ---------- Quick add ---------- */
const adding = ref(null);
const draft = ref('');
const draftInput = ref();
function openAdd(col) {
    adding.value = col;
    draft.value = '';
    nextTick(() => draftInput.value?.[0]?.focus?.() ?? draftInput.value?.focus?.());
}
function submitAdd(col) {
    const text = draft.value.trim();
    if (text) emit('add', { column: col, title: text });
    draft.value = '';
    if (!text) adding.value = null;
}

const doneKey = computed(() => props.columns[props.columns.length - 1]?.key);
const ghostStyle = computed(() => ({ width: `${drag.w}px`, transform: `translate(${drag.x - drag.dx}px, ${drag.y - drag.dy}px) rotate(2.5deg)` }));
</script>

<template>
    <div ref="board" class="o-kb" :class="{ 'is-dragging': drag.active }" role="region" aria-label="Board" aria-roledescription="board" @focusout="onFocusOut">
        <section
            v-for="col in columns"
            :key="col.key"
            class="o-kb-col"
            :class="{ 'is-target': drag.active && drag.to === col.key, 'is-over': col.limit && counts[col.key] > col.limit }"
            :style="{ '--col': col.color || 'var(--p-primary-color)' }"
            :aria-label="`${col.label}, ${counts[col.key]} cards`"
        >
            <header class="o-kb-head">
                <span class="o-kb-dot" aria-hidden="true" />
                <h3 class="o-kb-title">{{ col.label }}</h3>
                <span class="o-kb-count mono" :title="col.limit ? `Limit ${col.limit}` : null">{{ counts[col.key] }}<template v-if="col.limit">/{{ col.limit }}</template></span>
                <span class="o-kb-head-actions">
                    <slot name="column-actions" :column="col" />
                    <button v-if="addable" type="button" class="o-kb-icon" :aria-label="`Add a card to ${col.label}`" @click="openAdd(col.key)"><i class="pi pi-plus" aria-hidden="true" /></button>
                </span>
            </header>

            <TransitionGroup :ref="(c) => (lists[col.key] = c?.$el)" tag="div" name="o-kb-card" class="o-kb-list">
                <template v-for="entry in cardsOf(col.key)" :key="entry.key">
                    <div v-if="entry.placeholder" class="o-kb-placeholder" :style="{ height: `${drag.h}px` }" aria-hidden="true" />
                    <article
                        v-else
                        class="o-kb-card"
                        :class="{ lifted: entry.lifted }"
                        data-kb-card
                        :data-kb-key="entry.key"
                        tabindex="0"
                        aria-roledescription="draggable card"
                        :aria-label="title(entry.item)"
                        aria-describedby="o-kb-help"
                        @pointerdown="onPointerDown($event, entry.item)"
                        @keydown="onKey($event, entry.item)"
                        @click="onClick(entry.item)"
                        @contextmenu="drag.active && $event.preventDefault()"
                    >
                        <slot name="card" :item="entry.item"><OKanbanCard :item="entry.item" :done="entry.item[groupBy] === doneKey" /></slot>
                    </article>
                </template>
            </TransitionGroup>

            <div v-if="!counts[col.key] && !(drag.active && drag.to === col.key)" class="o-kb-empty">Drop cards here</div>

            <form v-if="adding === col.key" class="o-kb-add" @submit.prevent="submitAdd(col.key)">
                <input ref="draftInput" v-model="draft" type="text" placeholder="Card title, then Enter" :aria-label="`New card in ${col.label}`" @keydown.esc="adding = null" @blur="!draft.trim() && (adding = null)" />
            </form>
            <slot name="column-footer" :column="col" />
        </section>

        <!-- The card under the pointer while dragging -->
        <Teleport to="body">
            <div v-if="drag.active && !drag.keyboard" class="o-kb-ghost-wrap" :style="ghostStyle" aria-hidden="true">
                <article class="o-kb-card o-kb-ghost">
                    <slot name="card" :item="drag.item"><OKanbanCard :item="drag.item" :done="drag.to === doneKey" /></slot>
                </article>
            </div>
        </Teleport>

        <p id="o-kb-help" class="o-kb-sr">Press Space to pick up the card, arrow keys to move it, Space to drop it, Escape to cancel. Press Enter to open it.</p>
        <p class="o-kb-sr" aria-live="assertive">{{ live }}</p>
    </div>
</template>

<style scoped>
.o-kb {
    position: relative;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(17rem, 1fr);
    gap: 1rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
    scroll-snap-type: x proximity;
    align-items: start;
}

.o-kb-col {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 0.85rem;
    border-radius: var(--radius);
    background: var(--well);
    border: 1px solid var(--app-border);
    scroll-snap-align: start;
    min-height: 12rem;
    transition: border-color var(--dur-state) ease, background-color var(--dur-state) ease, box-shadow var(--dur-move) var(--ease-out);
}

.o-kb-col.is-target {
    border-color: color-mix(in srgb, var(--col) 55%, var(--app-border));
    background: color-mix(in srgb, var(--col) 6%, var(--well));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--col) 25%, transparent);
}

.o-kb-col.is-over {
    border-color: color-mix(in srgb, #f59e0b 55%, var(--app-border));
}

.o-kb-head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.15rem 0.25rem;
}

.o-kb-dot {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: var(--col);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--col) 20%, transparent);
}

.o-kb-title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 650;
}

.o-kb-count {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.1rem 0.45rem;
    border-radius: 999px;
    background: var(--app-hover);
    color: var(--app-muted);
}

.is-over .o-kb-count {
    background: color-mix(in srgb, #f59e0b 18%, transparent);
    color: #b45309;
}

.app-dark .is-over .o-kb-count {
    color: #fbbf24;
}

.o-kb-head-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.15rem;
}

.o-kb-icon {
    all: unset;
    width: 1.75rem;
    height: 1.75rem;
    display: grid;
    place-items: center;
    border-radius: 8px;
    color: var(--app-muted);
    cursor: pointer;
    font-size: 0.75rem;
}

.o-kb-icon:hover {
    background: var(--app-hover);
    color: var(--app-text);
}

.o-kb-icon:focus-visible {
    outline: 2px solid var(--p-primary-color);
}

.o-kb-list {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    min-height: 2rem;
}

.o-kb-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 0.85rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--app-card);
    border: 1px solid var(--app-border);
    box-shadow: 0 1px 2px rgb(15 23 42 / 0.05);
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    transition: box-shadow var(--dur-state) ease, border-color var(--dur-state) ease, transform var(--dur-state) var(--ease-out);
}

.o-kb-card:hover {
    border-color: color-mix(in srgb, var(--p-primary-color) 30%, var(--app-border));
    box-shadow: 0 6px 16px -10px rgb(15 23 42 / 0.3);
}

.o-kb-card:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

/* Keyboard move: the card itself lifts in place */
.o-kb-card.lifted {
    transform: rotate(-1.2deg) scale(1.02);
    border-color: var(--p-primary-color);
    box-shadow: 0 18px 34px -16px rgb(15 23 42 / 0.45);
    z-index: 2;
}

.o-kb-placeholder {
    border-radius: var(--radius-sm);
    border: 1.5px dashed color-mix(in srgb, var(--col) 60%, transparent);
    background: color-mix(in srgb, var(--col) 8%, transparent);
}

.o-kb-ghost-wrap {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2000;
    pointer-events: none;
}

.o-kb-ghost {
    cursor: grabbing;
    border-color: color-mix(in srgb, var(--p-primary-color) 45%, var(--app-border));
    box-shadow:
        0 28px 50px -20px rgb(15 23 42 / 0.5),
        0 0 0 1px color-mix(in srgb, var(--p-primary-color) 15%, transparent);
    animation: o-kb-lift var(--dur-move) var(--ease-spring) both;
}

.o-kb-empty {
    display: grid;
    place-items: center;
    min-height: 5rem;
    border-radius: var(--radius-sm);
    border: 1.5px dashed var(--app-border);
    color: var(--app-muted);
    font-size: 0.8rem;
    margin-top: -0.6rem;
}

.o-kb-add input {
    width: 100%;
    font: inherit;
    font-size: 0.875rem;
    padding: 0.7rem 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--p-primary-color);
    background: var(--app-card);
    color: var(--app-text);
    outline: 3px solid color-mix(in srgb, var(--p-primary-color) 20%, transparent);
}

.o-kb-card-move {
    transition: transform var(--dur-move) var(--ease-out);
}

.o-kb-card-enter-active {
    transition: opacity var(--dur-move) ease, transform var(--dur-move) var(--ease-out);
}

.o-kb-card-enter-from {
    opacity: 0;
    transform: scale(0.96);
}

/* A card that changes column leaves at once; its new copy fades in where it landed */
.o-kb-card-leave-active {
    transition: none !important;
}

.o-kb-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

@keyframes o-kb-lift {
    from {
        transform: rotate(-2.5deg) scale(0.98);
        box-shadow: 0 1px 2px rgb(15 23 42 / 0.05);
    }
    to {
        transform: scale(1.03);
    }
}

@media (prefers-reduced-motion: reduce) {
    .o-kb-card-move,
    .o-kb-card-enter-active {
        transition: none;
    }

    .o-kb-ghost {
        animation: none;
    }
}
</style>

<style>
/* While a card is in hand: no text selection, grabbing cursor everywhere */
.o-kb-dragging,
.o-kb-dragging * {
    cursor: grabbing !important;
    user-select: none !important;
    -webkit-user-select: none !important;
}
</style>
