<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import InputNumber from 'primevue/inputnumber';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { products } from '@/data/mock';
import { cartSeed, promoCodes } from '@/data/shop';
import { money2 } from '@/utils/format';

const toast = useToast();
const items = ref(cartSeed.map((i) => ({ ...i })));
const saved = ref([]);

const FREE_SHIPPING = 150;
const TAX_RATE = 0.08;

const promo = ref('');
const applied = ref(null);
const promoError = ref('');

const subtotal = computed(() => items.value.reduce((a, i) => a + i.price * i.qty, 0));
const discount = computed(() => (applied.value ? subtotal.value * promoCodes[applied.value] : 0));
const shipping = computed(() => (subtotal.value === 0 || subtotal.value - discount.value >= FREE_SHIPPING ? 0 : 9.99));
const tax = computed(() => (subtotal.value - discount.value) * TAX_RATE);
const total = computed(() => subtotal.value - discount.value + shipping.value + tax.value);
const count = computed(() => items.value.reduce((a, i) => a + i.qty, 0));
const toFree = computed(() => Math.max(0, FREE_SHIPPING - (subtotal.value - discount.value)));

const applyPromo = () => {
    const code = promo.value.trim().toUpperCase();
    if (promoCodes[code]) {
        applied.value = code;
        promoError.value = '';
        toast.add({ severity: 'success', summary: 'Promo applied', detail: `${code}: ${promoCodes[code] * 100}% off`, life: 2500 });
    } else {
        promoError.value = 'That code is not valid. Try ORBIT10.';
    }
};

const remove = (item) => {
    items.value = items.value.filter((i) => i !== item);
    toast.add({ severity: 'info', summary: 'Removed from cart', detail: item.name, life: 2000 });
};

const saveForLater = (item) => {
    items.value = items.value.filter((i) => i !== item);
    saved.value.push(item);
};

const moveToCart = (item) => {
    saved.value = saved.value.filter((i) => i !== item);
    items.value.push({ ...item, qty: 1 });
};

const suggestions = products.filter((p) => !cartSeed.some((c) => c.id === p.id)).slice(10, 13);
const addSuggestion = (p) => {
    const existing = items.value.find((i) => i.id === p.id);
    if (existing) existing.qty++;
    else items.value.push({ id: p.id, name: p.name, icon: p.icon, hue: p.hue, variant: 'Default', price: p.price, qty: 1 });
    toast.add({ severity: 'success', summary: 'Added to cart', detail: p.name, life: 2000 });
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Shopping cart</h1>
                <p>{{ count }} {{ count === 1 ? 'item' : 'items' }} in your cart</p>
            </div>
            <div class="page-actions">
                <router-link to="/ecommerce/products"><Button label="Continue shopping" icon="pi pi-arrow-left" severity="secondary" text /></router-link>
            </div>
        </div>

        <div class="cart-layout">
            <div class="cart-main">
                <div v-if="items.length" class="card ship-progress">
                    <div v-if="toFree > 0">
                        Add <strong class="mono">{{ money2(toFree) }}</strong> more for <strong>free shipping</strong>
                    </div>
                    <div v-else><i class="pi pi-check-circle ok" /> You’ve unlocked <strong>free shipping</strong></div>
                    <ProgressBar :value="Math.min(100, ((subtotal - discount) / FREE_SHIPPING) * 100)" :show-value="false" class="bar" />
                </div>

                <div class="card flush">
                    <ul v-if="items.length" class="cart-list">
                        <li v-for="item in items" :key="item.id" class="cart-item">
                            <div class="thumb" :style="{ '--h': item.hue }"><i :class="item.icon" /></div>
                            <div class="item-info">
                                <div class="item-top">
                                    <div>
                                        <strong>{{ item.name }}</strong>
                                        <div class="muted small">{{ item.variant }}</div>
                                    </div>
                                    <span class="mono line-total">{{ money2(item.price * item.qty) }}</span>
                                </div>
                                <div class="item-bottom">
                                    <InputNumber
                                        v-model="item.qty"
                                        show-buttons
                                        button-layout="horizontal"
                                        :min="1"
                                        :max="10"
                                        size="small"
                                        class="qty"
                                        input-class="qty-input"
                                        :aria-label="`Quantity of ${item.name}`"
                                    >
                                        <template #incrementbuttonicon><span class="pi pi-plus" /></template>
                                        <template #decrementbuttonicon><span class="pi pi-minus" /></template>
                                    </InputNumber>
                                    <span class="muted small mono">{{ money2(item.price) }} each</span>
                                    <div class="item-actions">
                                        <Button label="Save for later" text size="small" severity="secondary" @click="saveForLater(item)" />
                                        <Button icon="pi pi-trash" text rounded size="small" severity="danger" :aria-label="`Remove ${item.name}`" @click="remove(item)" />
                                    </div>
                                </div>
                            </div>
                        </li>
                    </ul>
                    <div v-else class="empty">
                        <span class="icon-chip tone-primary big"><i class="pi pi-shopping-cart" /></span>
                        <h3>Your cart is empty</h3>
                        <p class="muted">Browse the catalog and add something you like.</p>
                        <router-link to="/ecommerce/products"><Button label="Browse products" /></router-link>
                    </div>
                </div>

                <div v-if="saved.length" class="card">
                    <div class="card-title section-title">Saved for later</div>
                    <ul class="saved-list">
                        <li v-for="s in saved" :key="s.id">
                            <div class="thumb sm" :style="{ '--h': s.hue }"><i :class="s.icon" /></div>
                            <div class="grow">
                                <strong>{{ s.name }}</strong>
                                <div class="muted small mono">{{ money2(s.price) }}</div>
                            </div>
                            <Button label="Move to cart" size="small" outlined @click="moveToCart(s)" />
                        </li>
                    </ul>
                </div>

                <div class="card">
                    <div class="card-title section-title">Frequently bought together</div>
                    <div class="suggestions">
                        <div v-for="p in suggestions" :key="p.id" class="suggestion">
                            <div class="thumb sm" :style="{ '--h': p.hue }"><i :class="p.icon" /></div>
                            <div class="grow">
                                <strong>{{ p.name }}</strong>
                                <div class="muted small mono">{{ money2(p.price) }}</div>
                            </div>
                            <Button icon="pi pi-plus" rounded outlined size="small" :aria-label="`Add ${p.name}`" @click="addSuggestion(p)" />
                        </div>
                    </div>
                </div>
            </div>

            <aside class="card summary">
                <div class="card-title section-title">Order summary</div>

                <form class="promo" @submit.prevent="applyPromo">
                    <label for="promo" class="sr-only">Promo code</label>
                    <InputText id="promo" v-model="promo" placeholder="Promo code" :invalid="!!promoError" fluid />
                    <Button type="submit" label="Apply" severity="secondary" />
                </form>
                <Message v-if="promoError" severity="error" size="small" variant="simple">{{ promoError }}</Message>
                <div v-if="applied" class="applied">
                    <span><i class="pi pi-tag" /> {{ applied }}</span>
                    <button type="button" class="link" @click="applied = null">Remove</button>
                </div>

                <dl class="totals">
                    <dt>Subtotal</dt>
                    <dd class="mono">{{ money2(subtotal) }}</dd>
                    <template v-if="discount">
                        <dt>Discount</dt>
                        <dd class="mono discount">−{{ money2(discount) }}</dd>
                    </template>
                    <dt>Shipping</dt>
                    <dd class="mono">{{ shipping ? money2(shipping) : 'Free' }}</dd>
                    <dt>Estimated tax</dt>
                    <dd class="mono">{{ money2(tax) }}</dd>
                    <dt class="total">Total</dt>
                    <dd class="total mono">{{ money2(total) }}</dd>
                </dl>

                <router-link to="/ecommerce/checkout" :tabindex="items.length ? 0 : -1">
                    <Button label="Proceed to checkout" icon="pi pi-lock" fluid size="large" :disabled="!items.length" />
                </router-link>
                <p class="muted small center">Secure checkout · Free 30-day returns</p>
            </aside>
        </div>
    </div>
</template>

<style scoped>
.cart-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 22rem;
    gap: 1.25rem;
    align-items: start;
}

.cart-main {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
}

.ship-progress {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.ok {
    color: #10b981;
    margin-right: 0.3rem;
}

.bar {
    height: 6px;
}

.cart-list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.cart-item {
    display: flex;
    gap: 1rem;
    padding: 1.25rem 1.35rem;
    border-bottom: 1px solid var(--app-border);
}

.cart-item:last-child {
    border-bottom: 0;
}

.thumb {
    width: 6rem;
    height: 6rem;
    flex-shrink: 0;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    font-size: 2rem;
    background: radial-gradient(circle at 30% 20%, hsl(var(--h) 80% 70% / 0.4), transparent 60%), hsl(var(--h) 60% 55% / 0.13);
    color: hsl(var(--h) 55% 45%);
}

.app-dark .thumb {
    color: hsl(var(--h) 70% 72%);
}

.thumb.sm {
    width: 3.25rem;
    height: 3.25rem;
    font-size: 1.2rem;
}

.item-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.75rem;
}

.item-top {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
}

.line-total {
    font-weight: 700;
    font-size: 1.05rem;
}

.item-bottom {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.qty :deep(.qty-input) {
    width: 3rem;
    text-align: center;
}

.item-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
}

.small {
    font-size: 0.85rem;
}

.empty {
    text-align: center;
    padding: 3rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
}

.icon-chip.big {
    width: 3.5rem;
    height: 3.5rem;
    font-size: 1.5rem;
    border-radius: 50%;
}

.section-title {
    margin-bottom: 1rem;
}

.saved-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
}

.saved-list li,
.suggestion {
    display: flex;
    align-items: center;
    gap: 0.85rem;
}

.grow {
    flex: 1;
    min-width: 0;
}

.suggestions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1rem;
}

.suggestion {
    padding: 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.summary {
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.promo {
    display: flex;
    gap: 0.5rem;
}

.applied {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 600;
    font-size: 0.9rem;
}

.link {
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
}

.totals {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.65rem 1rem;
    margin: 0.5rem 0;
}

.totals dt {
    color: var(--app-muted);
}

.totals dd {
    margin: 0;
    text-align: right;
}

.totals .total {
    padding-top: 0.85rem;
    border-top: 1px solid var(--app-border);
    font-weight: 700;
    color: var(--app-text);
    font-size: 1.15rem;
}

.discount {
    color: #10b981;
}

.center {
    text-align: center;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}

@media (max-width: 1199px) {
    .cart-layout {
        grid-template-columns: 1fr;
    }
    .summary {
        position: static;
    }
}

@media (max-width: 575px) {
    .cart-item {
        padding: 1rem;
    }
    .thumb {
        width: 4.25rem;
        height: 4.25rem;
        font-size: 1.5rem;
    }
    .item-top {
        flex-direction: column;
        gap: 0.25rem;
    }
}
</style>
