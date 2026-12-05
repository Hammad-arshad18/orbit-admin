<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import AutoComplete from 'primevue/autocomplete';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import ToggleSwitch from 'primevue/toggleswitch';
import Textarea from 'primevue/textarea';
import { OCreditCard, OOrderTracker, OPageHeader, OStepper } from '@/components/orbit';
import { addressBook, cartSeed, deliveryOptions, freeExpressOver, promoCodes, savedAddresses, savedCards } from '@/data/shop';
import { cardBrand, digits, formatCardNumber, formatExpiry, luhn, validExpiry } from '@/utils/card';
import { money2 } from '@/utils/format';

/* ---------- Steps ---------- */
const steps = [
    { label: 'Information', description: 'Contact and address' },
    { label: 'Delivery', description: 'Speed and gifting' },
    { label: 'Payment', description: 'Card or wallet' },
    { label: 'Review', description: 'Check and pay' }
];
const step = ref(0);
const reached = ref(0);
const placed = ref(false);
const placing = ref(false);
const stateOf = (i) => (i < step.value ? 'done' : i === step.value ? 'current' : 'upcoming');

/* ---------- Form ---------- */
const form = ref({
    email: 'alex@orbit.example',
    newsletter: true,
    address: 'home', // saved address id or 'new'
    first: '',
    last: '',
    line1: '',
    line2: '',
    city: '',
    region: '',
    postal: '',
    country: 'United States',
    phone: '',
    delivery: 'standard',
    gift: false,
    giftNote: '',
    method: 'card',
    card: 'visa', // saved card id or 'new'
    number: '',
    holder: '',
    expiry: '',
    cvc: '',
    billingSame: true,
    terms: false
});
const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'United Arab Emirates', 'Pakistan', 'Japan', 'Australia'];
const touched = ref({});

/* Address lookup: type a street and pick a suggestion to fill city and postal code */
const suggestions = ref([]);
const searchAddress = ({ query }) => {
    const q = query.trim().toLowerCase();
    suggestions.value = addressBook.filter((a) => `${a.line1} ${a.city}`.toLowerCase().includes(q)).map((a) => ({ ...a, text: `${a.line1}, ${a.city}, ${a.region} ${a.postal}` }));
};
const pickAddress = ({ value }) => {
    Object.assign(form.value, { line1: value.line1, city: value.city, region: value.region, postal: value.postal });
    touched.value = { ...touched.value, city: true, postal: true };
};
const line1Model = computed({
    get: () => form.value.line1,
    set: (v) => (form.value.line1 = typeof v === 'string' ? v : v?.line1 || '')
});

/* ---------- Validation, per step ---------- */
const errors = computed(() => {
    const f = form.value;
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter an email like name@example.com so we can send your receipt.';
    if (f.address === 'new') {
        if (!f.first.trim()) e.first = 'Enter a first name.';
        if (!f.last.trim()) e.last = 'Enter a last name.';
        if (!f.line1.trim()) e.line1 = 'Enter the street address.';
        if (!f.city.trim()) e.city = 'Enter a city.';
        if (!/^[A-Za-z0-9 -]{3,10}$/.test(f.postal.trim())) e.postal = 'Enter a postal code.';
    }
    if (f.gift && f.giftNote.length > 200) e.giftNote = 'Keep the note under 200 characters.';
    if (f.method === 'card' && f.card === 'new') {
        if (!luhn(f.number)) e.number = digits(f.number).length < 12 ? 'Enter the full card number.' : 'This card number doesn’t look right. Check for a typo.';
        if (!f.holder.trim()) e.holder = 'Enter the name as it appears on the card.';
        if (!validExpiry(f.expiry)) e.expiry = digits(f.expiry).length < 4 ? 'Enter the expiry as MM / YY.' : 'This card has expired or the date is wrong.';
        if (digits(f.cvc).length !== brand.value.cvc) e.cvc = `Enter the ${brand.value.cvc}-digit code.`;
    }
    if (!f.terms) e.terms = 'Agree to the terms to place your order.';
    return e;
});
const fieldsOf = [['email', 'first', 'last', 'line1', 'city', 'postal'], ['giftNote'], ['number', 'holder', 'expiry', 'cvc'], ['terms']];
const err = (k) => (touched.value[k] ? errors.value[k] : '');
const touch = (k) => (touched.value = { ...touched.value, [k]: true });

async function next() {
    const keys = fieldsOf[step.value];
    keys.forEach(touch);
    const bad = keys.find((k) => errors.value[k]);
    if (bad) {
        await nextTick();
        document.getElementById(`co-${bad}`)?.focus?.();
        document.getElementById(`co-${bad}`)?.querySelector?.('input')?.focus();
        return;
    }
    if (step.value === steps.length - 1) return placeOrder();
    step.value++;
    reached.value = Math.max(reached.value, step.value);
}
const goTo = (i) => {
    if (i <= reached.value) step.value = i;
};
// Bring the open step into view when it changes
watch(step, async () => {
    await nextTick();
    document.querySelector('.co-step.is-current')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ---------- Card entry ---------- */
const brand = computed(() => cardBrand(form.value.number));
const cvcFocused = ref(false);
const onNumber = (v) => (form.value.number = formatCardNumber(v));
const onExpiry = (v) => (form.value.expiry = formatExpiry(v));
const onCvc = (v) => (form.value.cvc = digits(v).slice(0, brand.value.cvc));

/* ---------- Order ---------- */
const items = cartSeed;
const subtotal = computed(() => items.reduce((a, i) => a + i.price * i.qty, 0));
const promo = ref('');
const promoApplied = ref('');
const promoError = ref('');
const applyPromo = () => {
    const code = promo.value.trim().toUpperCase();
    if (!code) return;
    if (promoCodes[code]) {
        promoApplied.value = code;
        promoError.value = '';
        promo.value = '';
    } else promoError.value = `“${code}” isn’t a valid code. Try ORBIT10.`;
};
const discount = computed(() => (promoApplied.value ? subtotal.value * promoCodes[promoApplied.value] : 0));
const afterDiscount = computed(() => subtotal.value - discount.value);
const freeExpress = computed(() => afterDiscount.value >= freeExpressOver);
const deliveryPrice = (d) => (d.id === 'express' && freeExpress.value ? 0 : d.price);
const delivery = computed(() => deliveryOptions.find((d) => d.id === form.value.delivery));
const shipping = computed(() => deliveryPrice(delivery.value));
const tax = computed(() => afterDiscount.value * 0.08);
const total = computed(() => afterDiscount.value + shipping.value + tax.value);
const toFreeExpress = computed(() => Math.max(0, freeExpressOver - afterDiscount.value));

// Arrival dates from today, skipping weekends
const arrival = (days) => {
    const d = new Date();
    let left = days;
    while (left > 0) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() !== 0 && d.getDay() !== 6) left--;
    }
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

/* ---------- Summaries for finished steps ---------- */
const address = computed(() => {
    const f = form.value;
    if (f.address !== 'new') return savedAddresses.find((a) => a.id === f.address);
    return { name: `${f.first} ${f.last}`.trim(), line1: f.line1, line2: f.line2, city: f.city, region: f.region, postal: f.postal, country: f.country };
});
const addressLine = (a) => [a.line1, a.line2, `${a.city}${a.region ? `, ${a.region}` : ''} ${a.postal}`].filter(Boolean).join(', ');
const paymentLine = computed(() => {
    const f = form.value;
    if (f.method === 'paypal') return 'PayPal';
    if (f.method === 'bank') return 'Bank transfer';
    if (f.card !== 'new') {
        const c = savedCards.find((x) => x.id === f.card);
        return `${c.brand} ending ${c.last4}`;
    }
    return `${brand.value.label || 'Card'} ending ${digits(f.number).slice(-4)}`;
});
const summaries = computed(() => [
    `${form.value.email} · ${addressLine(address.value)}`,
    `${delivery.value.label}, arrives ${arrival(delivery.value.days)}${form.value.gift ? ' · Gift' : ''}`,
    paymentLine.value,
    ''
]);

/* ---------- Place order ---------- */
const orderNo = `ORB-${48217 + Math.floor(Math.random() * 60)}`;
function placeOrder() {
    placing.value = true;
    setTimeout(() => {
        placing.value = false;
        placed.value = true;
        step.value = steps.length - 1;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
}

const summaryOpen = ref(false); // phones: the order summary folds above the form
</script>

<template>
    <div class="checkout-page">
        <OPageHeader :title="placed ? 'Order confirmed' : 'Checkout'" :description="placed ? `Receipt sent to ${form.email}.` : 'Four short steps. Your cart is saved if you leave.'">
            <template #actions>
                <span class="secure"><i class="pi pi-lock" aria-hidden="true" />Secure checkout</span>
            </template>
        </OPageHeader>

        <div class="card stepper-card">
            <OStepper :model-value="placed ? steps.length : step" :steps="steps" :reached="reached" :readonly="placed" @update:model-value="goTo" />
        </div>

        <Transition name="swap" mode="out-in">
            <!-- ======== Confirmation ======== -->
            <section v-if="placed" key="done" class="card done">
                <div class="done-hero">
                    <svg class="done-check" viewBox="0 0 64 64" aria-hidden="true">
                        <circle cx="32" cy="32" r="29" />
                        <path d="M20 33l8 8 16-18" />
                    </svg>
                    <div>
                        <h2>Thanks, {{ address.name.split(' ')[0] || 'there' }}. Your order is confirmed.</h2>
                        <p class="muted">
                            Order <strong class="mono">#{{ orderNo }}</strong> · {{ money2(total) }} charged to {{ paymentLine }}. We’ll email tracking as soon as it ships.
                        </p>
                    </div>
                </div>
                <OOrderTracker :current="0" :eta="arrival(delivery.days)" :carrier="delivery.carrier" :dates="['Today', '', '', '', arrival(delivery.days)]" />
                <div class="done-grid">
                    <div>
                        <span class="muted">Shipping to</span>
                        <strong>{{ address.name }}</strong>
                        <span>{{ addressLine(address) }}</span>
                    </div>
                    <div>
                        <span class="muted">Delivery</span>
                        <strong>{{ delivery.label }}</strong>
                        <span>{{ delivery.carrier }}</span>
                    </div>
                    <div>
                        <span class="muted">Payment</span>
                        <strong>{{ paymentLine }}</strong>
                        <span>{{ form.billingSame ? 'Billing same as shipping' : 'Separate billing address' }}</span>
                    </div>
                </div>
                <div class="done-actions">
                    <router-link to="/ecommerce/orders"><Button label="Track your order" icon="pi pi-map-marker" /></router-link>
                    <router-link to="/ecommerce/order-summary"><Button label="View receipt" icon="pi pi-file" severity="secondary" outlined /></router-link>
                    <router-link to="/ecommerce/products" class="keep">Keep shopping</router-link>
                </div>
            </section>

            <!-- ======== Checkout ======== -->
            <form v-else key="form" class="checkout" novalidate @submit.prevent="next">
                <div class="steps-col">
                    <!-- 1. Information -->
                    <section class="card co-step" :class="`is-${stateOf(0)}`">
                        <header class="co-head">
                            <span class="co-num"><i v-if="stateOf(0) === 'done'" class="pi pi-check" aria-hidden="true" /><template v-else>1</template></span>
                            <div class="co-title">
                                <h2>Contact and address</h2>
                                <p v-if="stateOf(0) === 'done'" class="co-summary">{{ summaries[0] }}</p>
                            </div>
                            <Button v-if="stateOf(0) === 'done'" label="Edit" text size="small" @click="goTo(0)" />
                        </header>
                        <div v-if="stateOf(0) === 'current'" class="co-body">
                            <div class="field">
                                <label for="co-email">Email</label>
                                <InputText id="co-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!err('email')" fluid @blur="touch('email')" />
                                <small v-if="err('email')" class="error">{{ err('email') }}</small>
                                <div class="inline">
                                    <Checkbox v-model="form.newsletter" input-id="co-news" binary />
                                    <label for="co-news">Email me about new products and offers</label>
                                </div>
                            </div>

                            <fieldset class="group">
                                <legend>Ship to</legend>
                                <div class="choice-grid">
                                    <label v-for="a in savedAddresses" :key="a.id" class="choice" :class="{ selected: form.address === a.id }">
                                        <input v-model="form.address" type="radio" name="address" :value="a.id" class="sr-only" />
                                        <span class="choice-top"><i class="pi" :class="a.id === 'home' ? 'pi-home' : 'pi-building'" aria-hidden="true" /><strong>{{ a.label }}</strong><span class="radio-dot" aria-hidden="true" /></span>
                                        <span class="choice-text">{{ a.name }}<br />{{ a.line1 }}, {{ a.line2 }}<br />{{ a.city }}, {{ a.region }} {{ a.postal }}</span>
                                    </label>
                                    <label class="choice choice-new" :class="{ selected: form.address === 'new' }">
                                        <input v-model="form.address" type="radio" name="address" value="new" class="sr-only" />
                                        <span class="choice-top"><i class="pi pi-plus" aria-hidden="true" /><strong>New address</strong><span class="radio-dot" aria-hidden="true" /></span>
                                        <span class="choice-text">Ship somewhere else</span>
                                    </label>
                                </div>

                                <div v-if="form.address === 'new'" class="fields">
                                    <div class="field">
                                        <label for="co-first">First name</label>
                                        <InputText id="co-first" v-model="form.first" autocomplete="given-name" :invalid="!!err('first')" fluid @blur="touch('first')" />
                                        <small v-if="err('first')" class="error">{{ err('first') }}</small>
                                    </div>
                                    <div class="field">
                                        <label for="co-last">Last name</label>
                                        <InputText id="co-last" v-model="form.last" autocomplete="family-name" :invalid="!!err('last')" fluid @blur="touch('last')" />
                                        <small v-if="err('last')" class="error">{{ err('last') }}</small>
                                    </div>
                                    <div class="field full">
                                        <label for="co-line1">Street address</label>
                                        <AutoComplete
                                            id="co-line1"
                                            v-model="line1Model"
                                            :suggestions="suggestions"
                                            option-label="text"
                                            input-id="co-line1-input"
                                            placeholder="Start typing, e.g. 120 Park"
                                            :invalid="!!err('line1')"
                                            fluid
                                            @complete="searchAddress"
                                            @option-select="pickAddress"
                                            @blur="touch('line1')"
                                        >
                                            <template #option="{ option }"><span class="sugg"><i class="pi pi-map-marker" aria-hidden="true" />{{ option.text }}</span></template>
                                        </AutoComplete>
                                        <small v-if="err('line1')" class="error">{{ err('line1') }}</small>
                                    </div>
                                    <div class="field full">
                                        <label for="co-line2">Apartment, suite, floor <span class="muted">(optional)</span></label>
                                        <InputText id="co-line2" v-model="form.line2" autocomplete="address-line2" fluid />
                                    </div>
                                    <div class="field">
                                        <label for="co-city">City</label>
                                        <InputText id="co-city" v-model="form.city" autocomplete="address-level2" :invalid="!!err('city')" fluid @blur="touch('city')" />
                                        <small v-if="err('city')" class="error">{{ err('city') }}</small>
                                    </div>
                                    <div class="field split">
                                        <div>
                                            <label for="co-region">State</label>
                                            <InputText id="co-region" v-model="form.region" autocomplete="address-level1" fluid />
                                        </div>
                                        <div>
                                            <label for="co-postal">Postal code</label>
                                            <InputText id="co-postal" v-model="form.postal" autocomplete="postal-code" :invalid="!!err('postal')" fluid @blur="touch('postal')" />
                                        </div>
                                        <small v-if="err('postal')" class="error full">{{ err('postal') }}</small>
                                    </div>
                                    <div class="field">
                                        <label for="co-country">Country</label>
                                        <Select v-model="form.country" input-id="co-country" :options="countries" fluid />
                                    </div>
                                    <div class="field">
                                        <label for="co-phone">Phone <span class="muted">(for the courier)</span></label>
                                        <InputText id="co-phone" v-model="form.phone" type="tel" autocomplete="tel" fluid />
                                    </div>
                                </div>
                            </fieldset>
                            <div class="co-foot">
                                <router-link to="/ecommerce/cart" class="back"><i class="pi pi-arrow-left" aria-hidden="true" />Back to cart</router-link>
                                <Button type="submit" label="Continue to delivery" icon="pi pi-arrow-right" icon-pos="right" />
                            </div>
                        </div>
                    </section>

                    <!-- 2. Delivery -->
                    <section class="card co-step" :class="`is-${stateOf(1)}`">
                        <header class="co-head">
                            <span class="co-num"><i v-if="stateOf(1) === 'done'" class="pi pi-check" aria-hidden="true" /><template v-else>2</template></span>
                            <div class="co-title">
                                <h2>Delivery</h2>
                                <p v-if="stateOf(1) === 'done'" class="co-summary">{{ summaries[1] }}</p>
                            </div>
                            <Button v-if="stateOf(1) === 'done'" label="Edit" text size="small" @click="goTo(1)" />
                        </header>
                        <div v-if="stateOf(1) === 'current'" class="co-body">
                            <div class="ship-list" role="radiogroup" aria-label="Delivery speed">
                                <label v-for="d in deliveryOptions" :key="d.id" class="ship" :class="{ selected: form.delivery === d.id }">
                                    <input v-model="form.delivery" type="radio" name="delivery" :value="d.id" class="sr-only" />
                                    <span class="ship-icon"><i :class="d.icon" aria-hidden="true" /></span>
                                    <span class="ship-main">
                                        <strong>{{ d.label }}</strong>
                                        <span class="muted">{{ d.id === 'pickup' ? d.carrier : d.eta }}</span>
                                    </span>
                                    <span class="ship-date">
                                        <span class="muted">{{ d.id === 'pickup' ? 'Ready' : 'Arrives' }}</span>
                                        <strong>{{ arrival(d.days) }}</strong>
                                    </span>
                                    <span class="ship-price mono">
                                        <s v-if="d.price && !deliveryPrice(d)" class="muted">{{ money2(d.price) }}</s>
                                        {{ deliveryPrice(d) ? money2(deliveryPrice(d)) : 'Free' }}
                                    </span>
                                </label>
                            </div>
                            <div class="gift">
                                <div class="inline">
                                    <ToggleSwitch v-model="form.gift" input-id="co-gift" />
                                    <label for="co-gift"><strong>This is a gift</strong> <span class="muted">· prices are left off the packing slip</span></label>
                                </div>
                                <Transition name="reveal">
                                    <div v-if="form.gift" class="field gift-note">
                                        <label for="co-giftNote">Note for the recipient</label>
                                        <Textarea id="co-giftNote" v-model="form.giftNote" rows="3" auto-resize fluid :invalid="!!errors.giftNote" placeholder="Happy birthday! Enjoy the quiet." />
                                        <small class="counter mono" :class="{ over: form.giftNote.length > 200 }">{{ form.giftNote.length }} / 200</small>
                                    </div>
                                </Transition>
                            </div>
                            <div class="co-foot">
                                <button type="button" class="back" @click="goTo(0)"><i class="pi pi-arrow-left" aria-hidden="true" />Information</button>
                                <Button type="submit" label="Continue to payment" icon="pi pi-arrow-right" icon-pos="right" />
                            </div>
                        </div>
                    </section>

                    <!-- 3. Payment -->
                    <section class="card co-step" :class="`is-${stateOf(2)}`">
                        <header class="co-head">
                            <span class="co-num"><i v-if="stateOf(2) === 'done'" class="pi pi-check" aria-hidden="true" /><template v-else>3</template></span>
                            <div class="co-title">
                                <h2>Payment</h2>
                                <p v-if="stateOf(2) === 'done'" class="co-summary">{{ summaries[2] }}</p>
                            </div>
                            <Button v-if="stateOf(2) === 'done'" label="Edit" text size="small" @click="goTo(2)" />
                        </header>
                        <div v-if="stateOf(2) === 'current'" class="co-body">
                            <div class="methods" role="radiogroup" aria-label="Payment method">
                                <label v-for="m in [{ id: 'card', label: 'Card', icon: 'pi pi-credit-card' }, { id: 'paypal', label: 'PayPal', icon: 'pi pi-paypal' }, { id: 'bank', label: 'Bank transfer', icon: 'pi pi-building-columns' }]" :key="m.id" class="method" :class="{ selected: form.method === m.id }">
                                    <input v-model="form.method" type="radio" name="method" :value="m.id" class="sr-only" />
                                    <i :class="m.icon" aria-hidden="true" />{{ m.label }}
                                </label>
                            </div>

                            <template v-if="form.method === 'card'">
                                <div class="saved-cards" role="radiogroup" aria-label="Card">
                                    <label v-for="c in savedCards" :key="c.id" class="saved-card" :class="{ selected: form.card === c.id }">
                                        <input v-model="form.card" type="radio" name="card" :value="c.id" class="sr-only" />
                                        <span class="mini-card" :class="c.id" aria-hidden="true"><i /></span>
                                        <span class="ship-main">
                                            <strong>{{ c.brand }} ending {{ c.last4 }}</strong>
                                            <span class="muted mono">Expires {{ c.expiry }}</span>
                                        </span>
                                        <span class="radio-dot" aria-hidden="true" />
                                    </label>
                                    <label class="saved-card" :class="{ selected: form.card === 'new' }">
                                        <input v-model="form.card" type="radio" name="card" value="new" class="sr-only" />
                                        <span class="mini-card new" aria-hidden="true"><i class="pi pi-plus" /></span>
                                        <span class="ship-main"><strong>New card</strong><span class="muted">Visa, Mastercard, Amex, Discover</span></span>
                                        <span class="radio-dot" aria-hidden="true" />
                                    </label>
                                </div>

                                <Transition name="reveal">
                                    <div v-if="form.card === 'new'" class="new-card">
                                        <div class="card-fields">
                                            <p class="demo-note"><i class="pi pi-info-circle" aria-hidden="true" />Demo checkout: nothing is charged or stored. Try 4242 4242 4242 4242.</p>
                                            <div class="field">
                                                <label for="co-number">Card number</label>
                                                <span class="with-brand">
                                                    <InputText
                                                        id="co-number"
                                                        :model-value="form.number"
                                                        inputmode="numeric"
                                                        autocomplete="cc-number"
                                                        placeholder="1234 1234 1234 1234"
                                                        class="mono"
                                                        :invalid="!!err('number')"
                                                        fluid
                                                        @update:model-value="onNumber"
                                                        @blur="touch('number')"
                                                    />
                                                    <Transition name="swap"><span v-if="brand.label" :key="brand.id" class="brand-chip">{{ brand.label }}</span></Transition>
                                                </span>
                                                <small v-if="err('number')" class="error">{{ err('number') }}</small>
                                            </div>
                                            <div class="field">
                                                <label for="co-holder">Name on card</label>
                                                <InputText id="co-holder" v-model="form.holder" autocomplete="cc-name" :invalid="!!err('holder')" fluid @blur="touch('holder')" />
                                                <small v-if="err('holder')" class="error">{{ err('holder') }}</small>
                                            </div>
                                            <div class="field split">
                                                <div>
                                                    <label for="co-expiry">Expiry</label>
                                                    <InputText id="co-expiry" :model-value="form.expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" class="mono" :invalid="!!err('expiry')" fluid @update:model-value="onExpiry" @blur="touch('expiry')" />
                                                </div>
                                                <div>
                                                    <label for="co-cvc">Security code</label>
                                                    <InputText
                                                        id="co-cvc"
                                                        :model-value="form.cvc"
                                                        inputmode="numeric"
                                                        autocomplete="cc-csc"
                                                        :placeholder="brand.cvc === 4 ? '1234' : '123'"
                                                        class="mono"
                                                        :invalid="!!err('cvc')"
                                                        fluid
                                                        @update:model-value="onCvc"
                                                        @focus="cvcFocused = true"
                                                        @blur="(cvcFocused = false), touch('cvc')"
                                                    />
                                                </div>
                                                <small v-if="err('expiry') || err('cvc')" class="error full">{{ err('expiry') || err('cvc') }}</small>
                                            </div>
                                        </div>
                                        <div class="card-preview">
                                            <OCreditCard :number="form.number" :name="form.holder" :expiry="form.expiry" :cvc="form.cvc" :flipped="cvcFocused" />
                                        </div>
                                    </div>
                                </Transition>
                            </template>
                            <div v-else class="method-note">
                                <i :class="form.method === 'paypal' ? 'pi pi-external-link' : 'pi pi-envelope'" aria-hidden="true" />
                                <p v-if="form.method === 'paypal'">After you place the order, you’ll sign in to PayPal to approve <strong class="mono">{{ money2(total) }}</strong>, then come back here.</p>
                                <p v-else>We’ll email the bank details to <strong>{{ form.email }}</strong>. Your order ships once the transfer arrives, usually in 1–2 business days.</p>
                            </div>

                            <div class="inline">
                                <Checkbox v-model="form.billingSame" input-id="co-billing" binary />
                                <label for="co-billing">Billing address is the same as shipping</label>
                            </div>
                            <div class="co-foot">
                                <button type="button" class="back" @click="goTo(1)"><i class="pi pi-arrow-left" aria-hidden="true" />Delivery</button>
                                <Button type="submit" label="Review order" icon="pi pi-arrow-right" icon-pos="right" />
                            </div>
                        </div>
                    </section>

                    <!-- 4. Review -->
                    <section class="card co-step" :class="`is-${stateOf(3)}`">
                        <header class="co-head">
                            <span class="co-num">4</span>
                            <div class="co-title"><h2>Review and pay</h2></div>
                        </header>
                        <div v-if="stateOf(3) === 'current'" class="co-body">
                            <dl class="review">
                                <div>
                                    <dt>Ship to</dt>
                                    <dd><strong>{{ address.name }}</strong><br />{{ addressLine(address) }}</dd>
                                    <button type="button" class="edit" @click="goTo(0)">Change</button>
                                </div>
                                <div>
                                    <dt>Delivery</dt>
                                    <dd><strong>{{ delivery.label }}</strong> · arrives {{ arrival(delivery.days) }}<template v-if="form.gift"><br />Gift, with a note</template></dd>
                                    <button type="button" class="edit" @click="goTo(1)">Change</button>
                                </div>
                                <div>
                                    <dt>Payment</dt>
                                    <dd><strong>{{ paymentLine }}</strong></dd>
                                    <button type="button" class="edit" @click="goTo(2)">Change</button>
                                </div>
                            </dl>
                            <div class="field">
                                <div class="inline">
                                    <Checkbox id="co-terms" v-model="form.terms" input-id="co-terms-input" binary :invalid="!!err('terms')" @change="touch('terms')" />
                                    <label for="co-terms-input">I agree to the <a href="#" @click.prevent>terms of sale</a> and <a href="#" @click.prevent>return policy</a>.</label>
                                </div>
                                <small v-if="err('terms')" class="error">{{ err('terms') }}</small>
                            </div>
                            <div class="co-foot">
                                <button type="button" class="back" @click="goTo(2)"><i class="pi pi-arrow-left" aria-hidden="true" />Payment</button>
                                <Button type="submit" :label="placing ? 'Placing order…' : `Pay ${money2(total)}`" icon="pi pi-lock" size="large" :loading="placing" class="pay" />
                            </div>
                        </div>
                    </section>
                </div>

                <!-- ======== Summary ======== -->
                <aside class="card summary" :class="{ open: summaryOpen }">
                    <button type="button" class="summary-toggle" :aria-expanded="summaryOpen" aria-controls="co-summary-body" @click="summaryOpen = !summaryOpen">
                        <span><i class="pi pi-shopping-bag" aria-hidden="true" />{{ summaryOpen ? 'Hide' : 'Show' }} order summary</span>
                        <strong class="mono">{{ money2(total) }}</strong>
                    </button>
                    <div id="co-summary-body" class="summary-body">
                        <div class="card-title">Your order</div>
                        <ul class="items">
                            <li v-for="i in items" :key="i.id">
                                <span class="thumb" :style="{ '--h': i.hue }"><i :class="i.icon" aria-hidden="true" /><span class="qty-badge" :aria-label="`Quantity ${i.qty}`">{{ i.qty }}</span></span>
                                <span class="grow">
                                    <strong>{{ i.name }}</strong>
                                    <span class="muted small">{{ i.variant }}</span>
                                </span>
                                <span class="mono">{{ money2(i.price * i.qty) }}</span>
                            </li>
                        </ul>

                        <div class="promo">
                            <div v-if="promoApplied" class="promo-chip">
                                <i class="pi pi-tag" aria-hidden="true" /><strong class="mono">{{ promoApplied }}</strong> {{ Math.round(promoCodes[promoApplied] * 100) }}% off
                                <button type="button" :aria-label="`Remove code ${promoApplied}`" @click="promoApplied = ''"><i class="pi pi-times" aria-hidden="true" /></button>
                            </div>
                            <form v-else class="promo-form" @submit.prevent="applyPromo">
                                <InputText v-model="promo" placeholder="Discount code" aria-label="Discount code" :invalid="!!promoError" fluid @input="promoError = ''" />
                                <Button type="submit" label="Apply" severity="secondary" outlined :disabled="!promo.trim()" />
                            </form>
                            <small v-if="promoError" class="error">{{ promoError }}</small>
                        </div>

                        <div class="unlock" :class="{ ok: freeExpress }">
                            <span>
                                <i :class="freeExpress ? 'pi pi-check-circle' : 'pi pi-bolt'" aria-hidden="true" />
                                <template v-if="freeExpress">Express shipping is on us.</template>
                                <template v-else>Add <strong class="mono">{{ money2(toFreeExpress) }}</strong> for free express shipping.</template>
                            </span>
                            <span class="unlock-track" aria-hidden="true"><span :style="{ width: `${Math.min(100, (afterDiscount / freeExpressOver) * 100)}%` }" /></span>
                        </div>

                        <dl class="totals">
                            <dt>Subtotal</dt>
                            <dd class="mono">{{ money2(subtotal) }}</dd>
                            <template v-if="discount">
                                <dt>Discount</dt>
                                <dd class="mono good">−{{ money2(discount) }}</dd>
                            </template>
                            <dt>Shipping</dt>
                            <dd class="mono">{{ shipping ? money2(shipping) : 'Free' }}</dd>
                            <dt>Estimated tax</dt>
                            <dd class="mono">{{ money2(tax) }}</dd>
                            <dt class="total">Total</dt>
                            <dd class="total mono">
                                <Transition name="tick" mode="out-in"><span :key="total.toFixed(2)">{{ money2(total) }}</span></Transition>
                            </dd>
                        </dl>
                        <ul class="trust">
                            <li><i class="pi pi-shield" aria-hidden="true" />Encrypted payment</li>
                            <li><i class="pi pi-replay" aria-hidden="true" />30-day returns</li>
                            <li><i class="pi pi-verified" aria-hidden="true" />2-year warranty</li>
                        </ul>
                    </div>
                </aside>
            </form>
        </Transition>
    </div>
</template>

<style scoped>
.secure {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--app-muted);
}

.stepper-card {
    margin-bottom: 1.25rem;
    padding: 1.25rem 1rem 1.1rem;
}

.checkout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 24rem;
    gap: 1.25rem;
    align-items: start;
}

.steps-col {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
}

/* ---------- Step cards ---------- */
.co-step {
    padding: 1.1rem 1.35rem;
    transition: opacity var(--dur-move) ease, box-shadow var(--dur-move) ease;
}

.co-step.is-upcoming {
    opacity: 0.55;
    box-shadow: none;
}

.co-step.is-current {
    padding-bottom: 1.35rem;
    box-shadow: var(--glass-shadow), 0 0 0 1px color-mix(in srgb, var(--p-primary-color) 30%, transparent);
}

.co-head {
    display: flex;
    align-items: center;
    gap: 0.85rem;
}

.co-num {
    width: 1.9rem;
    height: 1.9rem;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 0.8rem;
    font-weight: 700;
    background: var(--app-hover);
    color: var(--app-muted);
}

.is-current .co-num {
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.is-done .co-num {
    background: color-mix(in srgb, #10b981 15%, transparent);
    color: #059669;
}

.co-title {
    flex: 1;
    min-width: 0;
}

.co-title h2 {
    margin: 0;
    font-size: 1.02rem;
    font-weight: 650;
    letter-spacing: -0.01em;
    font-stretch: normal;
}

.co-summary {
    margin: 0.15rem 0 0;
    font-size: 0.85rem;
    color: var(--app-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.co-body {
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
    margin-top: 1.25rem;
    padding-left: 2.75rem;
    animation: co-open var(--dur-reveal) var(--ease-out) backwards;
}

.co-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-top: 1.1rem;
    border-top: 1px solid var(--app-border);
}

.back {
    all: unset;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--app-muted);
}

.back:hover {
    color: var(--app-text);
}

.back:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 3px;
    border-radius: 4px;
}

.back .pi {
    font-size: 0.75rem;
}

/* ---------- Fields ---------- */
.group {
    border: 0;
    margin: 0;
    padding: 0;
    min-width: 0;
}

legend {
    font-weight: 620;
    font-size: 0.9rem;
    margin-bottom: 0.7rem;
    padding: 0;
}

.fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 1.1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 0;
}

.field.full {
    grid-column: 1 / -1;
}

.field.split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.4rem 0.75rem;
}

.field.split > div {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 0;
}

.field label {
    font-size: 0.85rem;
    font-weight: 600;
}

.error {
    color: #e11d48;
    font-size: 0.8rem;
}

.app-dark .error {
    color: #fb7185;
}

.inline {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.875rem;
}

.field .inline {
    margin-top: 0.4rem;
}

.sr-only {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    pointer-events: none;
}

.sugg {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.sugg .pi {
    color: var(--app-muted);
    font-size: 0.8rem;
}

/* ---------- Choice cards (address, delivery, cards) ---------- */
.choice-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
}

.choice,
.ship,
.saved-card,
.method {
    position: relative;
    cursor: pointer;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    background: var(--glass-strong);
    transition: border-color var(--dur-state) ease, box-shadow var(--dur-state) ease, background-color var(--dur-state) ease;
}

.choice:hover,
.ship:hover,
.saved-card:hover,
.method:hover {
    border-color: color-mix(in srgb, var(--p-primary-color) 40%, var(--app-border));
}

.choice.selected,
.ship.selected,
.saved-card.selected,
.method.selected {
    border-color: var(--p-primary-color);
    background: color-mix(in srgb, var(--p-primary-color) 6%, var(--glass-strong));
    box-shadow: 0 0 0 1px var(--p-primary-color);
}

.choice:focus-within,
.ship:focus-within,
.saved-card:focus-within,
.method:focus-within {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.choice {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.9rem 1rem;
}

.choice-top {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
}

.choice-top .pi {
    color: var(--app-muted);
    font-size: 0.85rem;
}

.choice-text {
    font-size: 0.8rem;
    color: var(--app-muted);
    line-height: 1.5;
}

.choice-new {
    border-style: dashed;
}

.radio-dot {
    margin-left: auto;
    width: 1.05rem;
    height: 1.05rem;
    flex-shrink: 0;
    border-radius: 50%;
    border: 1.5px solid var(--app-border);
    transition: border var(--dur-state) var(--ease-spring);
}

.selected .radio-dot {
    border: 5px solid var(--p-primary-color);
}

.ship-list,
.saved-cards {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
}

.ship,
.saved-card {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 1rem;
}

.ship-icon {
    width: 2.4rem;
    height: 2.4rem;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    border-radius: var(--radius-sm);
    background: var(--app-hover);
    color: var(--app-muted);
    transition: background-color var(--dur-state) ease, color var(--dur-state) ease;
}

.selected .ship-icon {
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.ship-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    font-size: 0.875rem;
}

.ship-main .muted {
    font-size: 0.8rem;
}

.ship-date {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: 0.8rem;
}

.ship-price {
    min-width: 4.5rem;
    text-align: right;
    font-weight: 650;
    font-size: 0.9rem;
}

.ship-price s {
    display: block;
    font-size: 0.75rem;
    font-weight: 500;
}

.gift {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
}

.gift-note {
    position: relative;
}

.counter {
    align-self: flex-end;
    font-size: 0.75rem;
    color: var(--app-muted);
}

.counter.over {
    color: #e11d48;
}

/* ---------- Payment ---------- */
.methods {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
}

.method {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    padding: 0.8rem;
    font-weight: 620;
    font-size: 0.875rem;
}

.mini-card {
    width: 2.6rem;
    height: 1.75rem;
    flex-shrink: 0;
    border-radius: 5px;
    position: relative;
    background: linear-gradient(135deg, var(--p-primary-700), var(--p-primary-500));
}

.mini-card.mc {
    background: linear-gradient(135deg, #334155, #0f172a);
}

.mini-card i:not(.pi) {
    position: absolute;
    left: 0.35rem;
    top: 0.45rem;
    width: 0.6rem;
    height: 0.45rem;
    border-radius: 2px;
    background: #e9cf86;
}

.mini-card.new {
    display: grid;
    place-items: center;
    background: var(--app-hover);
    border: 1px dashed var(--app-border);
    color: var(--app-muted);
    font-size: 0.7rem;
}

.new-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 17rem);
    gap: 1.5rem;
    align-items: start;
    padding: 1.25rem;
    border-radius: var(--radius-sm);
    background: var(--well);
    border: 1px solid var(--app-border);
}

.card-fields {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.card-preview {
    position: sticky;
    top: 6rem;
    display: grid;
    justify-items: center;
    padding-top: 2.25rem;
}

.demo-note {
    display: flex;
    gap: 0.5rem;
    margin: 0;
    font-size: 0.8rem;
    color: var(--app-muted);
}

.demo-note .pi {
    margin-top: 0.15rem;
    font-size: 0.8rem;
}

.with-brand {
    position: relative;
    display: block;
}

.brand-chip {
    position: absolute;
    right: 0.6rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    pointer-events: none;
}

.method-note {
    display: flex;
    gap: 0.85rem;
    padding: 1rem 1.1rem;
    border-radius: var(--radius-sm);
    background: var(--well);
    border: 1px solid var(--app-border);
    font-size: 0.875rem;
}

.method-note p {
    margin: 0;
    line-height: 1.5;
}

.method-note .pi {
    margin-top: 0.2rem;
    color: var(--app-primary-text);
}

/* ---------- Review ---------- */
.review {
    margin: 0;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    overflow: hidden;
}

.review > div {
    display: grid;
    grid-template-columns: 7rem minmax(0, 1fr) auto;
    gap: 1rem;
    padding: 0.9rem 1rem;
    font-size: 0.875rem;
    line-height: 1.5;
}

.review > div + div {
    border-top: 1px solid var(--app-border);
}

.review dt {
    color: var(--app-muted);
    font-weight: 600;
}

.review dd {
    margin: 0;
}

.edit {
    all: unset;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.82rem;
    color: var(--app-primary-text);
    align-self: start;
}

.edit:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.pay {
    min-width: 13rem;
}

/* ---------- Summary ---------- */
.summary {
    position: sticky;
    top: calc(var(--topbar-h) + var(--inset) * 2 + 1rem);
}

.summary-toggle {
    display: none;
}

.summary-body {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
}

.items {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.items li {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    font-size: 0.875rem;
}

.grow {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
}

.small {
    font-size: 0.78rem;
}

.thumb {
    position: relative;
    width: 3.1rem;
    height: 3.1rem;
    flex-shrink: 0;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    font-size: 1.15rem;
    background: hsl(var(--h) 60% 55% / 0.14);
    color: hsl(var(--h) 55% 45%);
}

.app-dark .thumb {
    color: hsl(var(--h) 70% 72%);
}

.qty-badge {
    position: absolute;
    top: -0.4rem;
    right: -0.4rem;
    min-width: 1.25rem;
    height: 1.25rem;
    padding: 0 0.3rem;
    border-radius: 999px;
    display: grid;
    place-items: center;
    font-size: 0.7rem;
    font-weight: 700;
    background: var(--app-text);
    color: var(--app-card);
}

.promo-form {
    display: flex;
    gap: 0.5rem;
}

.promo .error {
    display: block;
    margin-top: 0.4rem;
}

.promo-chip {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 0.8rem;
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
    background: color-mix(in srgb, #10b981 12%, transparent);
    color: #047857;
    animation: co-pop 0.4s var(--ease-spring) backwards;
}

.app-dark .promo-chip {
    color: #6ee7b7;
}

.promo-chip button {
    all: unset;
    cursor: pointer;
    margin-left: auto;
    width: 1.5rem;
    height: 1.5rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 0.7rem;
}

.promo-chip button:hover {
    background: rgb(0 0 0 / 0.06);
}

.unlock {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.75rem 0.85rem;
    border-radius: var(--radius-sm);
    background: var(--well);
    border: 1px solid var(--app-border);
    font-size: 0.82rem;
}

.unlock > span:first-child {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.unlock .pi {
    color: var(--app-primary-text);
}

.unlock.ok .pi {
    color: #10b981;
}

.unlock-track {
    height: 5px;
    border-radius: 999px;
    background: var(--app-border);
    overflow: hidden;
}

.unlock-track span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--p-primary-color);
    transition: width var(--dur-reveal) var(--ease-out), background-color var(--dur-move) ease;
}

.unlock.ok .unlock-track span {
    background: #10b981;
}

.totals {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.55rem;
    margin: 0;
    padding-top: 1rem;
    border-top: 1px solid var(--app-border);
    font-size: 0.875rem;
}

.totals dt {
    color: var(--app-muted);
}

.totals dd {
    margin: 0;
    text-align: right;
}

.totals .good {
    color: #059669;
}

.app-dark .totals .good {
    color: #34d399;
}

.totals .total {
    margin-top: 0.4rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--app-border);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--app-text);
}

.trust {
    list-style: none;
    margin: 0;
    padding: 0.9rem 0 0;
    border-top: 1px solid var(--app-border);
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
    font-size: 0.72rem;
    color: var(--app-muted);
    text-align: center;
}

.trust li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
}

.trust .pi {
    font-size: 1rem;
    color: var(--app-text);
}

/* ---------- Confirmation ---------- */
.done {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem;
}

.done-hero {
    display: flex;
    gap: 1.25rem;
    align-items: center;
}

.done-hero h2 {
    margin: 0 0 0.35rem;
    font-size: 1.35rem;
    letter-spacing: -0.02em;
    font-stretch: normal;
}

.done-hero p {
    margin: 0;
}

.done-check {
    width: 4rem;
    height: 4rem;
    flex-shrink: 0;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.done-check circle {
    stroke: #10b981;
    stroke-width: 3;
    fill: color-mix(in srgb, #10b981 12%, transparent);
    stroke-dasharray: 183;
    animation: co-draw 0.7s var(--ease-out) backwards;
}

.done-check path {
    stroke: #10b981;
    stroke-width: 4;
    stroke-dasharray: 40;
    animation: co-draw 0.45s var(--ease-out) 0.5s backwards;
}

.done-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.done-grid > div {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    padding: 1rem 1.1rem;
    font-size: 0.85rem;
}

.done-grid > div + div {
    border-left: 1px solid var(--app-border);
}

.done-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.keep {
    margin-left: auto;
    font-weight: 600;
    font-size: 0.875rem;
}

/* ---------- Motion ---------- */
.swap-enter-active,
.swap-leave-active {
    transition: opacity var(--dur-move) ease, transform var(--dur-move) var(--ease-out);
}

.swap-enter-from {
    opacity: 0;
    transform: translateY(8px);
}

.swap-leave-to {
    opacity: 0;
}

.reveal-enter-active {
    transition: opacity var(--dur-move) ease, transform var(--dur-move) var(--ease-out);
}

.reveal-enter-from {
    opacity: 0;
    transform: translateY(-6px);
}

.tick-enter-active,
.tick-leave-active {
    display: inline-block;
    transition: opacity 0.18s ease, transform 0.18s var(--ease-out);
}

.tick-enter-from {
    opacity: 0;
    transform: translateY(-6px);
}

.tick-leave-to {
    opacity: 0;
    transform: translateY(6px);
}

@keyframes co-open {
    from {
        opacity: 0;
        transform: translateY(-4px);
    }
}

@keyframes co-pop {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
}

@keyframes co-draw {
    from {
        stroke-dashoffset: 183;
    }
}

/* ---------- Responsive ---------- */
@media (max-width: 1199px) {
    .checkout {
        grid-template-columns: minmax(0, 1fr);
    }

    .summary {
        position: static;
        order: -1;
        padding: 0;
    }

    .summary-toggle {
        all: unset;
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 1rem 1.25rem;
        cursor: pointer;
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--app-primary-text);
    }

    .summary-toggle span {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
    }

    .summary-toggle strong {
        color: var(--app-text);
    }

    .summary-toggle:focus-visible {
        outline: 2px solid var(--p-primary-color);
        outline-offset: -2px;
        border-radius: var(--radius);
    }

    .summary-body {
        display: none;
        padding: 0 1.25rem 1.25rem;
    }

    .summary.open .summary-body {
        display: flex;
    }
}

@media (max-width: 767px) {
    .co-body {
        padding-left: 0;
    }

    .co-step {
        padding: 1rem;
    }

    .choice-grid,
    .fields {
        grid-template-columns: minmax(0, 1fr);
    }

    .new-card {
        grid-template-columns: minmax(0, 1fr);
        padding: 1rem;
    }

    .card-preview {
        position: static;
        order: -1;
        padding-top: 0;
    }

    .ship {
        flex-wrap: wrap;
    }

    .ship-date {
        align-items: flex-start;
        order: 3;
        flex-basis: 100%;
        flex-direction: row;
        gap: 0.35rem;
        padding-left: 3.3rem;
    }

    .methods {
        grid-template-columns: minmax(0, 1fr);
    }

    .review > div {
        grid-template-columns: minmax(0, 1fr) auto;
    }

    .review dt {
        grid-column: 1 / -1;
    }

    .done {
        padding: 1.25rem;
    }

    .done-hero {
        flex-direction: column;
        align-items: flex-start;
    }

    .done-grid {
        grid-template-columns: minmax(0, 1fr);
    }

    .done-grid > div + div {
        border-left: 0;
        border-top: 1px solid var(--app-border);
    }

    .co-foot .pay {
        min-width: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .co-body,
    .done-check circle,
    .done-check path,
    .promo-chip {
        animation: none;
    }
}
</style>
