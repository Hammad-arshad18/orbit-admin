<script setup>
import { computed, nextTick, ref } from 'vue';
import Button from 'primevue/button';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputText from 'primevue/inputtext';
import Menu from 'primevue/menu';
import ConfirmDialog from 'primevue/confirmdialog';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';
import { OCard, OEmptyState, OOrderTracker, OPageHeader, OStatusBadge } from '@/components/orbit';
import { orderHistory, savedAddresses } from '@/data/shop';
import { money2 } from '@/utils/format';

const toast = useToast();
const confirm = useConfirm();

const orders = ref(orderHistory.map((o) => ({ ...o, events: [...o.events] })));
const filters = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const filter = ref('All');
const query = ref('');
const selectedId = ref(orderHistory[1].id); // the parcel arriving today

const counts = computed(() => Object.fromEntries(filters.map((f) => [f, f === 'All' ? orders.value.length : orders.value.filter((o) => o.status === f).length])));
const filterOptions = computed(() => filters.map((f) => ({ label: f, value: f, count: counts.value[f] })));
const visible = computed(() => {
    const q = query.value.trim().toLowerCase();
    return orders.value.filter((o) => (filter.value === 'All' || o.status === filter.value) && (!q || o.id.toLowerCase().includes(q) || o.items.some((i) => i.name.toLowerCase().includes(q))));
});
const selected = computed(() => visible.value.find((o) => o.id === selectedId.value) || visible.value[0] || null);

/* ---------- Overview ---------- */
const active = computed(() => orders.value.filter((o) => o.status === 'Processing' || o.status === 'Shipped'));
const spent = computed(() => orders.value.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0));
const itemsCount = (o) => o.items.reduce((a, i) => a + i.qty, 0);

/* ---------- List keyboard ---------- */
const list = ref();
async function select(o, scroll = false) {
    selectedId.value = o.id;
    if (scroll && window.matchMedia('(max-width: 1199px)').matches) {
        await nextTick();
        document.getElementById('order-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
function onListKey(e) {
    const i = visible.value.findIndex((o) => o.id === selected.value?.id);
    let next = null;
    if (e.key === 'ArrowDown') next = Math.min(visible.value.length - 1, i + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, i - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = visible.value.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(visible.value[next]);
    nextTick(() => list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }));
}
const clearFilters = () => {
    filter.value = 'All';
    query.value = '';
};

/* ---------- Detail ---------- */
const shipTo = computed(() => savedAddresses.find((a) => a.label === selected.value?.shipTo));
const subtotal = computed(() => selected.value?.total ?? 0);
const tax = computed(() => subtotal.value * 0.08);
const statusNote = (o) =>
    ({
        Processing: 'Packed and waiting for the courier.',
        Shipped: o.stage >= 3 ? 'Out for delivery today.' : 'On its way.',
        Delivered: `Delivered ${o.dates[4] || ''}.`,
        Cancelled: 'Cancelled and refunded.'
    })[o.status];

const moreMenu = ref();
const moreItems = computed(() => {
    const o = selected.value;
    if (!o) return [];
    return [
        { label: 'Download invoice', icon: 'pi pi-download', command: () => toast.add({ severity: 'info', summary: 'Invoice downloaded', detail: `#${o.id} (demo)`, life: 2200 }) },
        { label: 'Copy order number', icon: 'pi pi-copy', command: () => (navigator.clipboard?.writeText(o.id).catch(() => {}), toast.add({ severity: 'success', summary: 'Order number copied', life: 1600 })) },
        { separator: true },
        o.status === 'Delivered' && { label: 'Return items', icon: 'pi pi-replay', command: () => toast.add({ severity: 'info', summary: 'Return started', detail: 'We emailed a prepaid label (demo).', life: 2600 }) },
        o.status === 'Processing' && { label: 'Cancel order', icon: 'pi pi-times-circle', class: 'danger-item', command: () => cancel(o) },
        { label: 'Get help with this order', icon: 'pi pi-question-circle' }
    ].filter(Boolean);
});

function cancel(o) {
    confirm.require({
        group: 'orders',
        header: `Cancel order #${o.id}?`,
        message: `It hasn’t shipped yet, so we can stop it now. ${money2(o.total * 1.08)} goes back to ${o.payment} within 3–5 business days.`,
        icon: 'pi pi-exclamation-triangle',
        rejectProps: { label: 'Keep order', severity: 'secondary', outlined: true },
        acceptProps: { label: 'Cancel order', severity: 'danger' },
        accept: () => {
            o.status = 'Cancelled';
            o.events.unshift({ title: 'Cancelled at your request', time: 'Just now' });
            toast.add({ severity: 'success', summary: 'Order cancelled', detail: `Refund of ${money2(o.total * 1.08)} is on its way.`, life: 3000 });
        }
    });
}
const buyAgain = (o) => toast.add({ severity: 'success', summary: 'Added to cart', detail: `${itemsCount(o)} items from #${o.id}`, life: 2400 });
</script>

<template>
    <div class="orders-page">
        <OPageHeader title="Order history" description="Track parcels, download invoices, return or reorder.">
            <template #actions>
                <Button label="Get help" icon="pi pi-comments" severity="secondary" outlined />
                <router-link to="/ecommerce/products"><Button label="Shop again" icon="pi pi-shopping-bag" /></router-link>
            </template>
        </OPageHeader>

        <!-- Overview -->
        <div class="card overview">
            <div class="ov-lead">
                <span class="ov-truck" aria-hidden="true"><i class="pi pi-truck" /></span>
                <div>
                    <div class="ov-title">{{ active.length }} {{ active.length === 1 ? 'order is' : 'orders are' }} on the way</div>
                    <div class="muted">
                        <template v-for="(o, i) in active" :key="o.id">
                            <button type="button" class="ov-link mono" @click="select(o, true)">#{{ o.id }}</button>
                            <span>{{ o.status === 'Shipped' ? ` arrives ${o.eta.toLowerCase()}` : ` ships by ${o.dates[2]}` }}</span><span v-if="i < active.length - 1">, </span>
                        </template>
                    </div>
                </div>
            </div>
            <div class="ov-stat">
                <span class="muted">Spent in 2026</span>
                <strong v-count-up class="mono">{{ money2(spent) }}</strong>
            </div>
            <div class="ov-stat">
                <span class="muted">Orders</span>
                <strong class="mono">{{ orders.length }}</strong>
            </div>
            <div class="ov-stat">
                <span class="muted">Average delivery</span>
                <strong class="mono">3.4 days</strong>
            </div>
        </div>

        <div class="layout">
            <!-- List -->
            <section class="card flush list-card" aria-label="Your orders">
                <div class="list-tools">
                    <IconField>
                        <InputIcon class="pi pi-search" />
                        <InputText v-model="query" placeholder="Order number or product" aria-label="Search orders" fluid />
                    </IconField>
                    <div class="chips" role="radiogroup" aria-label="Filter by status">
                        <button
                            v-for="f in filterOptions"
                            :key="f.value"
                            type="button"
                            role="radio"
                            class="chip"
                            :class="{ on: filter === f.value }"
                            :aria-checked="filter === f.value"
                            :disabled="!f.count && filter !== f.value"
                            @click="filter = f.value"
                        >
                            {{ f.label }}<span class="chip-count mono">{{ f.count }}</span>
                        </button>
                    </div>
                </div>

                <ul v-if="visible.length" ref="list" class="order-list" role="listbox" aria-label="Orders" tabindex="0" :aria-activedescendant="selected ? `ord-${selected.id}` : undefined" @keydown="onListKey">
                    <li
                        v-for="o in visible"
                        :id="`ord-${o.id}`"
                        :key="o.id"
                        role="option"
                        class="order-row"
                        :class="{ selected: selected?.id === o.id }"
                        :aria-selected="selected?.id === o.id"
                        @click="select(o, true)"
                    >
                        <span class="stack" aria-hidden="true">
                            <span v-for="(it, k) in o.items.slice(0, 3)" :key="it.name" class="thumb" :style="{ '--h': it.hue, '--k': k }"><i :class="it.icon" /></span>
                        </span>
                        <span class="row-main">
                            <span class="row-top">
                                <strong class="mono">#{{ o.id }}</strong>
                                <span class="mono row-total">{{ money2(o.total) }}</span>
                            </span>
                            <span class="row-sub muted">{{ o.date }} · {{ itemsCount(o) }} {{ itemsCount(o) === 1 ? 'item' : 'items' }}</span>
                            <span class="row-status">
                                <OStatusBadge :status="o.status" :pulse="o.status === 'Shipped' && o.stage >= 3" />
                                <span class="muted small">{{ statusNote(o) }}</span>
                            </span>
                        </span>
                    </li>
                </ul>
                <OEmptyState v-else compact icon="pi pi-search" :title="query ? `No orders match “${query}”` : `No ${filter.toLowerCase()} orders`" description="Search by order number, like ORB-48132, or a product name.">
                    <Button label="Clear filters" outlined size="small" @click="clearFilters" />
                </OEmptyState>
            </section>

            <!-- Detail -->
            <Transition name="detail" mode="out-in">
                <section v-if="selected" id="order-detail" :key="selected.id" class="detail" :aria-label="`Order ${selected.id}`">
                    <OCard class="detail-head">
                        <div class="dh">
                            <div>
                                <div class="dh-title">
                                    <h2 class="mono">#{{ selected.id }}</h2>
                                    <OStatusBadge :status="selected.status" />
                                </div>
                                <p class="muted">Placed {{ selected.date }} · {{ itemsCount(selected) }} items · {{ money2(selected.total * 1.08) }}</p>
                            </div>
                            <div class="dh-actions">
                                <Button v-if="selected.status !== 'Cancelled'" label="Buy again" icon="pi pi-replay" severity="secondary" outlined size="small" @click="buyAgain(selected)" />
                                <Button v-if="selected.status === 'Processing'" label="Cancel" icon="pi pi-times" severity="danger" text size="small" @click="cancel(selected)" />
                                <Button icon="pi pi-ellipsis-h" severity="secondary" text rounded size="small" aria-label="More actions" aria-haspopup="true" @click="moreMenu.toggle($event)" />
                                <Menu ref="moreMenu" :model="moreItems" popup />
                            </div>
                        </div>
                        <OOrderTracker
                            :current="selected.status === 'Cancelled' ? Math.min(selected.stage, 1) : selected.stage"
                            :cancelled="selected.status === 'Cancelled'"
                            :dates="selected.dates"
                            :eta="selected.eta"
                            :carrier="selected.carrier"
                            :tracking="selected.tracking"
                            :events="selected.events"
                        />
                    </OCard>

                    <div class="detail-grid">
                        <OCard title="Items" flush class="items-card">
                            <ul class="items">
                                <li v-for="it in selected.items" :key="it.name">
                                    <span class="thumb big" :style="{ '--h': it.hue }"><i :class="it.icon" aria-hidden="true" /></span>
                                    <span class="grow">
                                        <strong>{{ it.name }}</strong>
                                        <span class="muted small">Qty {{ it.qty }} · {{ money2(it.price) }} each</span>
                                    </span>
                                    <span class="mono">{{ money2(it.price * it.qty) }}</span>
                                    <Button v-if="selected.status === 'Delivered'" label="Review" icon="pi pi-star" text size="small" class="item-action" />
                                </li>
                            </ul>
                            <dl class="totals">
                                <dt>Subtotal</dt>
                                <dd class="mono">{{ money2(subtotal) }}</dd>
                                <dt>Shipping</dt>
                                <dd class="mono">Free</dd>
                                <dt>Tax</dt>
                                <dd class="mono">{{ money2(tax) }}</dd>
                                <dt class="total">{{ selected.status === 'Cancelled' ? 'Refunded' : 'Total' }}</dt>
                                <dd class="total mono">{{ money2(subtotal + tax) }}</dd>
                            </dl>
                        </OCard>

                        <OCard title="Details" class="facts-card">
                            <dl class="facts">
                                <div>
                                    <dt><i class="pi pi-map-marker" aria-hidden="true" />Ship to</dt>
                                    <dd v-if="shipTo">
                                        <strong>{{ shipTo.name }}</strong> <span class="pill">{{ shipTo.label }}</span><br />
                                        {{ shipTo.line1 }}, {{ shipTo.line2 }}<br />{{ shipTo.city }}, {{ shipTo.region }} {{ shipTo.postal }}
                                    </dd>
                                </div>
                                <div>
                                    <dt><i class="pi pi-credit-card" aria-hidden="true" />Paid with</dt>
                                    <dd>{{ selected.payment }}</dd>
                                </div>
                                <div v-if="selected.carrier">
                                    <dt><i class="pi pi-truck" aria-hidden="true" />Carrier</dt>
                                    <dd>{{ selected.carrier }}</dd>
                                </div>
                            </dl>
                            <template #footer>
                                <span>Questions about this order?</span>
                                <Button label="Contact support" text size="small" />
                            </template>
                        </OCard>
                    </div>
                </section>
            </Transition>
        </div>

        <ConfirmDialog group="orders" :style="{ width: '28rem' }" :breakpoints="{ '575px': '92vw' }" />
    </div>
</template>

<style scoped>
/* ---------- Overview ---------- */
.overview {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
    padding: 1.1rem 1.35rem;
}

.ov-lead {
    flex: 1;
    min-width: 18rem;
    display: flex;
    align-items: center;
    gap: 1rem;
}

.ov-truck {
    width: 3rem;
    height: 3rem;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    font-size: 1.15rem;
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--p-primary-color) 14%, transparent);
}

.ov-title {
    font-weight: 650;
    font-size: 1.05rem;
    margin-bottom: 0.15rem;
}

.ov-lead .muted {
    font-size: 0.85rem;
}

.ov-link {
    all: unset;
    cursor: pointer;
    color: var(--app-primary-text);
    font-weight: 600;
}

.ov-link:hover {
    text-decoration: underline;
}

.ov-link:focus-visible {
    outline: 2px solid var(--p-primary-color);
    border-radius: 3px;
}

.ov-stat {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding-left: 2rem;
    border-left: 1px solid var(--app-border);
    font-size: 0.8rem;
}

.ov-stat strong {
    font-size: 1.2rem;
    letter-spacing: -0.02em;
}

/* ---------- Layout ---------- */
.layout {
    display: grid;
    grid-template-columns: minmax(0, 25rem) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
}

.list-card {
    position: sticky;
    top: calc(var(--topbar-h) + var(--inset) * 2 + 1rem);
}

.list-tools {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border-bottom: 1px solid var(--app-border);
}

.chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
}

.chip {
    all: unset;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.3rem 0.65rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--app-muted);
    border: 1px solid var(--app-border);
    transition: background-color var(--dur-state) ease, color var(--dur-state) ease, border-color var(--dur-state) ease;
}

.chip:hover:not(:disabled) {
    color: var(--app-text);
    border-color: color-mix(in srgb, var(--p-primary-color) 35%, var(--app-border));
}

.chip.on {
    background: var(--p-primary-color);
    border-color: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.chip:disabled {
    opacity: 0.45;
    cursor: default;
}

.chip:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.chip-count {
    font-size: 0.7rem;
    opacity: 0.7;
}

.order-list {
    list-style: none;
    margin: 0;
    padding: 0.4rem;
    max-height: calc(100vh - 22rem);
    min-height: 14rem;
    overflow-y: auto;
    outline: none;
}

.order-list:focus-visible {
    box-shadow: inset 0 0 0 2px var(--p-primary-color);
}

.order-row {
    position: relative;
    display: flex;
    gap: 0.9rem;
    padding: 0.85rem 0.8rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: background-color var(--dur-state) ease;
}

.order-row:hover {
    background: var(--app-hover);
}

.order-row.selected {
    background: color-mix(in srgb, var(--p-primary-color) 9%, transparent);
}

.order-row.selected::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.85rem;
    bottom: 0.85rem;
    width: 3px;
    border-radius: 3px;
    background: var(--p-primary-color);
}

/* Product thumbnails fanned like a hand of cards */
.stack {
    position: relative;
    width: 4.5rem;
    height: 3rem;
    flex-shrink: 0;
}

.thumb {
    width: 2.5rem;
    height: 2.5rem;
    display: grid;
    place-items: center;
    border-radius: 10px;
    font-size: 0.95rem;
    background: color-mix(in srgb, hsl(var(--h) 60% 55%) 16%, var(--app-card));
    color: hsl(var(--h) 55% 45%);
    border: 2px solid var(--app-card);
}

.app-dark .thumb {
    color: hsl(var(--h) 70% 72%);
}

.stack .thumb {
    position: absolute;
    left: calc(var(--k) * 0.95rem);
    top: 0.25rem;
    z-index: calc(3 - var(--k));
    transform: rotate(calc(var(--k) * 7deg - 3deg));
    box-shadow: 0 2px 6px -2px rgb(15 23 42 / 0.25);
}

.thumb.big {
    width: 3rem;
    height: 3rem;
    font-size: 1.1rem;
    flex-shrink: 0;
}

.row-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
}

.row-top {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.9rem;
}

.row-total {
    font-weight: 650;
}

.row-sub,
.small {
    font-size: 0.78rem;
}

.row-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.25rem;
    min-width: 0;
}

.row-status .small {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* ---------- Detail ---------- */
.detail {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
    scroll-margin-top: calc(var(--topbar-h) + var(--inset) * 2 + 1rem);
}

.dh {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
    padding-bottom: 1.25rem;
    margin-bottom: 1.25rem;
    border-bottom: 1px solid var(--app-border);
}

.dh-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.dh-title h2 {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    font-stretch: normal;
}

.dh p {
    margin: 0.3rem 0 0;
    font-size: 0.85rem;
}

.dh-actions {
    display: flex;
    align-items: center;
    gap: 0.4rem;
}

.detail-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
}

.items {
    list-style: none;
    margin: 0;
    padding: 0 1.35rem;
}

.items li {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 0;
    font-size: 0.875rem;
}

.items li + li {
    border-top: 1px solid var(--app-border);
}

.grow {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
}

.item-action {
    margin-left: -0.25rem;
}

.totals {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.5rem;
    margin: 0;
    padding: 1rem 1.35rem 1.25rem;
    border-top: 1px solid var(--app-border);
    background: var(--well);
    font-size: 0.875rem;
}

.totals dt {
    color: var(--app-muted);
}

.totals dd {
    margin: 0;
    text-align: right;
}

.totals .total {
    padding-top: 0.6rem;
    border-top: 1px solid var(--app-border);
    font-weight: 700;
    font-size: 1rem;
    color: var(--app-text);
}

.facts {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    font-size: 0.875rem;
}

.facts dt {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    margin-bottom: 0.3rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--app-muted);
}

.facts dt .pi {
    font-size: 0.75rem;
}

.facts dd {
    margin: 0;
    line-height: 1.55;
}

.pill {
    font-size: 0.7rem;
    font-weight: 650;
    padding: 0.05rem 0.45rem;
    border-radius: 999px;
    background: var(--app-hover);
    color: var(--app-muted);
    vertical-align: 1px;
}

:global(.danger-item .p-menu-item-label),
:global(.danger-item .p-menu-item-icon) {
    color: #e11d48 !important;
}

.detail-enter-active,
.detail-leave-active {
    transition: opacity var(--dur-state) ease, transform var(--dur-move) var(--ease-out);
}

.detail-enter-from {
    opacity: 0;
    transform: translateY(6px);
}

.detail-leave-to {
    opacity: 0;
}

/* ---------- Responsive ---------- */
@media (max-width: 1199px) {
    .layout {
        grid-template-columns: minmax(0, 1fr);
    }

    .list-card {
        position: static;
    }

    .order-list {
        max-height: 24rem;
    }

    .detail-grid {
        grid-template-columns: minmax(0, 1fr);
    }
}

@media (max-width: 767px) {
    .overview {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
    }

    .ov-lead {
        grid-column: 1 / -1;
        min-width: 0;
    }

    .ov-stat {
        padding-left: 0;
        border-left: 0;
    }

    .ov-stat strong {
        font-size: 1rem;
    }

    .items {
        padding: 0 1rem;
    }

    .item-action {
        display: none;
    }
}
</style>
