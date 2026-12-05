<script setup>
import { computed } from 'vue';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import { useToast } from 'primevue/usetoast';
import { cartSeed } from '@/data/shop';
import { money2 } from '@/utils/format';

const toast = useToast();
const items = cartSeed;
const subtotal = computed(() => items.reduce((a, i) => a + i.price * i.qty, 0));
const shipping = 0;
const tax = computed(() => subtotal.value * 0.08);
const total = computed(() => subtotal.value + shipping + tax.value);

const tracker = [
    { label: 'Order placed', date: 'Dec 4, 10:12', icon: 'pi pi-shopping-bag' },
    { label: 'Packed', date: 'Dec 4, 15:40', icon: 'pi pi-box' },
    { label: 'Shipped', date: 'Expected Dec 5', icon: 'pi pi-truck' },
    { label: 'Out for delivery', date: 'Expected Dec 8', icon: 'pi pi-map-marker' },
    { label: 'Delivered', date: 'Expected Dec 8', icon: 'pi pi-home' }
];
const current = 1; // index of the latest completed step

const print = () => window.print();
const copied = () => {
    navigator.clipboard?.writeText('ORB-48217').catch(() => {});
    toast.add({ severity: 'success', summary: 'Order number copied', life: 1800 });
};
</script>

<template>
    <div>
        <div class="card hero">
            <span class="check"><i class="pi pi-check" /></span>
            <div class="hero-text">
                <span class="eyebrow">Payment successful</span>
                <h1>Thanks, Alex! Your order is confirmed.</h1>
                <p class="muted">
                    We sent a receipt to <strong>alex@orbit.example</strong>. Order
                    <button type="button" class="order-no mono" title="Copy order number" @click="copied">#ORB-48217 <i class="pi pi-copy" /></button>
                    will arrive by <strong>Monday, Dec 8</strong>.
                </p>
            </div>
            <div class="hero-actions">
                <Button label="Print receipt" icon="pi pi-print" severity="secondary" outlined @click="print" />
                <router-link to="/ecommerce/products"><Button label="Keep shopping" icon="pi pi-arrow-right" icon-pos="right" /></router-link>
            </div>
        </div>

        <section class="card tracker-card">
            <div class="card-header">
                <div>
                    <div class="card-title">Shipment progress</div>
                    <div class="card-subtitle">Tracking number <span class="mono">1Z 999 AA1 01 2345 6784</span></div>
                </div>
                <Tag value="Packed" severity="info" rounded />
            </div>
            <ol class="tracker">
                <li v-for="(s, i) in tracker" :key="s.label" :class="{ done: i <= current, now: i === current }">
                    <span class="node"><i :class="i <= current ? 'pi pi-check' : s.icon" /></span>
                    <div>
                        <strong>{{ s.label }}</strong>
                        <span class="muted">{{ s.date }}</span>
                    </div>
                </li>
            </ol>
        </section>

        <div class="grid">
            <section class="card xl-7">
                <div class="card-title section-title">Items ({{ items.reduce((a, i) => a + i.qty, 0) }})</div>
                <ul class="items">
                    <li v-for="i in items" :key="i.id">
                        <div class="thumb" :style="{ '--h': i.hue }"><i :class="i.icon" /></div>
                        <div class="grow">
                            <strong>{{ i.name }}</strong>
                            <div class="muted small">{{ i.variant }} · Qty {{ i.qty }}</div>
                        </div>
                        <span class="mono strong">{{ money2(i.price * i.qty) }}</span>
                    </li>
                </ul>
                <dl class="totals">
                    <dt>Subtotal</dt>
                    <dd class="mono">{{ money2(subtotal) }}</dd>
                    <dt>Shipping</dt>
                    <dd class="mono">Free</dd>
                    <dt>Tax</dt>
                    <dd class="mono">{{ money2(tax) }}</dd>
                    <dt class="total">Total paid</dt>
                    <dd class="total mono">{{ money2(total) }}</dd>
                </dl>
            </section>

            <div class="xl-5 side">
                <section class="card">
                    <div class="info-grid">
                        <div>
                            <h3><i class="pi pi-map-marker" /> Shipping to</h3>
                            <address>
                                Alex Morgan<br />
                                221 Harbor Street, Apt 4B<br />
                                San Francisco, CA 94107<br />
                                United States
                            </address>
                        </div>
                        <div>
                            <h3><i class="pi pi-truck" /> Delivery</h3>
                            <p>Standard (4–6 business days)</p>
                            <p class="muted">Free shipping applied</p>
                        </div>
                        <div>
                            <h3><i class="pi pi-credit-card" /> Payment</h3>
                            <p>Card ending in •••• (demo)</p>
                            <p class="muted">Charged Dec 4, 2026</p>
                        </div>
                        <div>
                            <h3><i class="pi pi-file" /> Billing</h3>
                            <p>Same as shipping address</p>
                        </div>
                    </div>
                </section>

                <section class="card help">
                    <span class="icon-chip tone-primary"><i class="pi pi-question-circle" /></span>
                    <div class="grow">
                        <strong>Need help with this order?</strong>
                        <p class="muted">Change the address or cancel within 1 hour of ordering.</p>
                    </div>
                    <router-link to="/pages/contact"><Button label="Contact us" size="small" severity="secondary" outlined /></router-link>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding: 1.75rem;
    margin-bottom: 1.25rem;
    background: radial-gradient(circle at 100% 0%, var(--app-primary-soft), transparent 55%), var(--app-card);
}

.check {
    width: 4rem;
    height: 4rem;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 1.6rem;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    box-shadow: 0 0 0 8px var(--app-primary-soft);
}

.hero-text {
    flex: 1 1 22rem;
    min-width: 0;
}

.eyebrow {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--app-primary-text);
}

h1 {
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0.2rem 0 0.4rem;
}

.order-no {
    border: 0;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 700;
    padding: 0.05rem 0.45rem;
    border-radius: 6px;
    cursor: pointer;
}

.order-no .pi {
    font-size: 0.75rem;
}

.hero-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.tracker-card {
    margin-bottom: 1.25rem;
}

.tracker {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
}

.tracker li {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    font-size: 0.9rem;
}

.tracker li div {
    display: flex;
    flex-direction: column;
    padding-right: 0.75rem;
}

.tracker li::before {
    content: '';
    position: absolute;
    top: 1.1rem;
    left: 2.2rem;
    right: 0;
    height: 3px;
    border-radius: 3px;
    background: var(--app-border);
}

.tracker li:last-child::before {
    display: none;
}

.tracker li.done:not(.now)::before {
    background: var(--p-primary-color);
}

.tracker li.now::before {
    background: linear-gradient(90deg, var(--p-primary-color), var(--app-border));
}

.node {
    position: relative;
    z-index: 1;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--app-bg);
    color: var(--app-muted);
    border: 2px solid var(--app-border);
}

.done .node {
    background: var(--p-primary-color);
    border-color: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.now .node {
    box-shadow: 0 0 0 5px var(--app-primary-soft);
}

.section-title {
    margin-bottom: 1rem;
}

.items {
    list-style: none;
    margin: 0;
    padding: 0;
}

.items li {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--app-border);
}

.items li:first-child {
    padding-top: 0;
}

.thumb {
    width: 3.5rem;
    height: 3.5rem;
    flex-shrink: 0;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    font-size: 1.3rem;
    background: hsl(var(--h) 60% 55% / 0.14);
    color: hsl(var(--h) 55% 45%);
}

.app-dark .thumb {
    color: hsl(var(--h) 70% 72%);
}

.grow {
    flex: 1;
    min-width: 0;
}

.strong {
    font-weight: 600;
}

.small {
    font-size: 0.82rem;
}

.totals {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.6rem 1rem;
    margin: 1rem 0 0;
}

.totals dt {
    color: var(--app-muted);
}

.totals dd {
    margin: 0;
    text-align: right;
}

.totals .total {
    padding-top: 0.75rem;
    border-top: 1px solid var(--app-border);
    font-weight: 700;
    font-size: 1.15rem;
    color: var(--app-text);
}

.side {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.info-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
}

.info-grid h3 {
    font-size: 0.85rem;
    color: var(--app-muted);
    margin-bottom: 0.5rem;
}

.info-grid h3 .pi {
    color: var(--app-primary-text);
    margin-right: 0.3rem;
}

address {
    font-style: normal;
    line-height: 1.6;
}

.help {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.help p {
    font-size: 0.88rem;
}

@media (max-width: 767px) {
    .tracker {
        grid-template-columns: 1fr;
        gap: 1.1rem;
    }
    .tracker li {
        flex-direction: row;
        align-items: center;
    }
    .tracker li::before {
        top: 2.25rem;
        bottom: -1.1rem;
        left: 1.05rem;
        right: auto;
        width: 3px;
        height: auto;
    }
    .tracker li.now::before {
        background: linear-gradient(180deg, var(--p-primary-color), var(--app-border));
    }
    .info-grid {
        grid-template-columns: 1fr;
    }
    .hero {
        padding: 1.25rem;
    }
}
</style>
