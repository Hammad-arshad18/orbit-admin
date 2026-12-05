<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import Rating from 'primevue/rating';
import Tag from 'primevue/tag';
import SelectButton from 'primevue/selectbutton';
import InputNumber from 'primevue/inputnumber';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { products } from '@/data/mock';
import { featured as product } from '@/data/shop';
import { money2, initials, avatarStyle } from '@/utils/format';

const toast = useToast();

const views = [
    { label: 'Front', shift: 0, rotate: 0 },
    { label: 'Side', shift: 25, rotate: -18 },
    { label: 'Detail', shift: -25, rotate: 12 },
    { label: 'Case', shift: 50, rotate: 0 }
];
const activeView = ref(0);
const color = ref(product.colors[0]);
const size = ref(product.sizes[0]);
const qty = ref(1);
const wished = ref(false);

const hue = computed(() => product.hue + views[activeView.value].shift);

const breakdown = [
    { stars: 5, pct: 72 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 6 },
    { stars: 2, pct: 3 },
    { stars: 1, pct: 1 }
];

const related = products.filter((p) => p.id !== product.id && p.category === 'Audio').concat(products.slice(4, 8)).slice(0, 4);

const addToCart = () =>
    toast.add({ severity: 'success', summary: 'Added to cart', detail: `${qty.value} × ${product.name} (${color.value.name}, ${size.value})`, life: 2500 });

const toggleWish = () => {
    wished.value = !wished.value;
    toast.add({ severity: 'info', summary: wished.value ? 'Saved to wishlist' : 'Removed from wishlist', life: 1800 });
};
</script>

<template>
    <div>
        <nav class="crumbs muted" aria-label="Breadcrumb">
            <router-link to="/ecommerce/products">Products</router-link>
            <i class="pi pi-angle-right" />
            <span>{{ product.category }}</span>
            <i class="pi pi-angle-right" />
            <span class="current">{{ product.name }}</span>
        </nav>

        <div class="card overview">
            <div class="gallery">
                <div class="main-visual" :style="{ '--h': hue }">
                    <i :class="product.icon" :style="{ transform: `rotate(${views[activeView].rotate}deg)` }" />
                    <Tag value="Best seller" severity="contrast" class="badge" />
                    <span class="view-label">{{ views[activeView].label }}</span>
                </div>
                <div class="thumbs" role="tablist" aria-label="Product images">
                    <button
                        v-for="(v, i) in views"
                        :key="v.label"
                        type="button"
                        role="tab"
                        class="thumb"
                        :class="{ active: activeView === i }"
                        :aria-selected="activeView === i"
                        :aria-label="`${v.label} view`"
                        :style="{ '--h': product.hue + v.shift }"
                        @click="activeView = i"
                    >
                        <i :class="product.icon" :style="{ transform: `rotate(${v.rotate}deg)` }" />
                    </button>
                </div>
            </div>

            <div class="info">
                <span class="eyebrow">{{ product.category }}</span>
                <h1>{{ product.name }}</h1>
                <div class="rating-row">
                    <Rating :model-value="5" readonly />
                    <span class="muted">4.8 · {{ product.reviews }} reviews</span>
                    <Tag :value="product.stock > 0 ? 'In stock' : 'Out of stock'" :severity="product.stock > 0 ? 'success' : 'danger'" rounded />
                </div>

                <div class="price-block">
                    <span class="price mono">{{ money2(product.price) }}</span>
                    <span class="was mono">{{ money2(product.price * 1.25) }}</span>
                    <span class="delta tone-green">Save 20%</span>
                </div>

                <p class="description">{{ product.description }}</p>

                <div class="option">
                    <div class="option-label">
                        Color: <strong>{{ color.name }}</strong>
                    </div>
                    <div class="colors">
                        <button
                            v-for="c in product.colors"
                            :key="c.name"
                            type="button"
                            class="color"
                            :class="{ selected: color.name === c.name }"
                            :style="{ background: c.value }"
                            :aria-label="c.name"
                            :aria-pressed="color.name === c.name"
                            @click="color = c"
                        />
                    </div>
                </div>

                <div class="option">
                    <div class="option-label">Size</div>
                    <SelectButton v-model="size" :options="product.sizes" :allow-empty="false" />
                </div>

                <div class="buy-row">
                    <InputNumber v-model="qty" show-buttons button-layout="horizontal" :min="1" :max="10" class="qty" input-class="qty-input" aria-label="Quantity">
                        <template #incrementbuttonicon><span class="pi pi-plus" /></template>
                        <template #decrementbuttonicon><span class="pi pi-minus" /></template>
                    </InputNumber>
                    <Button label="Add to cart" icon="pi pi-shopping-cart" class="grow" @click="addToCart" />
                    <Button
                        :icon="wished ? 'pi pi-heart-fill' : 'pi pi-heart'"
                        severity="secondary"
                        outlined
                        :aria-label="wished ? 'Remove from wishlist' : 'Add to wishlist'"
                        @click="toggleWish"
                    />
                </div>

                <ul class="perks">
                    <li><i class="pi pi-truck" /> Free delivery on orders over $50</li>
                    <li><i class="pi pi-replay" /> 30-day free returns</li>
                    <li><i class="pi pi-shield" /> 2-year warranty included</li>
                </ul>
            </div>
        </div>

        <div class="card tabs-card">
            <Tabs value="details">
                <TabList>
                    <Tab value="details">Details</Tab>
                    <Tab value="reviews">Reviews ({{ product.reviewList.length }})</Tab>
                    <Tab value="shipping">Shipping &amp; returns</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="details">
                        <div class="details-grid">
                            <div>
                                <h3>Highlights</h3>
                                <ul class="highlights">
                                    <li v-for="h in product.highlights" :key="h"><i class="pi pi-check" />{{ h }}</li>
                                </ul>
                            </div>
                            <div>
                                <h3>Specifications</h3>
                                <dl class="specs">
                                    <template v-for="[k, val] in product.specs" :key="k">
                                        <dt>{{ k }}</dt>
                                        <dd>{{ val }}</dd>
                                    </template>
                                </dl>
                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel value="reviews">
                        <div class="reviews-grid">
                            <div class="summary">
                                <div class="score mono">4.8</div>
                                <Rating :model-value="5" readonly />
                                <span class="muted">Based on {{ product.reviews }} reviews</span>
                                <ul class="bars">
                                    <li v-for="b in breakdown" :key="b.stars">
                                        <span class="mono">{{ b.stars }}<i class="pi pi-star-fill" /></span>
                                        <ProgressBar :value="b.pct" :show-value="false" class="bar" />
                                        <span class="mono muted">{{ b.pct }}%</span>
                                    </li>
                                </ul>
                            </div>
                            <ul class="review-list">
                                <li v-for="r in product.reviewList" :key="r.name">
                                    <div class="avatar-cell">
                                        <span class="initials" :style="avatarStyle(r.name)">{{ initials(r.name) }}</span>
                                        <div>
                                            <div class="name">{{ r.name }}</div>
                                            <div class="sub">{{ r.date }} · Verified buyer</div>
                                        </div>
                                    </div>
                                    <Rating :model-value="r.rating" readonly class="small-rating" />
                                    <strong>{{ r.title }}</strong>
                                    <p class="muted">{{ r.text }}</p>
                                </li>
                            </ul>
                        </div>
                    </TabPanel>
                    <TabPanel value="shipping">
                        <div class="shipping-grid">
                            <div class="ship-item">
                                <span class="icon-chip tone-primary"><i class="pi pi-truck" /></span>
                                <div>
                                    <strong>Standard delivery</strong>
                                    <p class="muted">4–6 business days. Free over $50, otherwise $4.99.</p>
                                </div>
                            </div>
                            <div class="ship-item">
                                <span class="icon-chip tone-sky"><i class="pi pi-bolt" /></span>
                                <div>
                                    <strong>Express delivery</strong>
                                    <p class="muted">1–2 business days for $14. Order before 2 pm.</p>
                                </div>
                            </div>
                            <div class="ship-item">
                                <span class="icon-chip tone-green"><i class="pi pi-replay" /></span>
                                <div>
                                    <strong>Easy returns</strong>
                                    <p class="muted">Return within 30 days in original packaging for a full refund.</p>
                                </div>
                            </div>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>

        <div class="card-header related-head">
            <div class="card-title">You may also like</div>
            <router-link to="/ecommerce/products"><Button label="View all" text icon="pi pi-arrow-right" icon-pos="right" size="small" /></router-link>
        </div>
        <div class="related">
            <article v-for="r in related" :key="r.id" class="card rel">
                <div class="rel-visual" :style="{ '--h': r.hue }"><i :class="r.icon" /></div>
                <div class="rel-body">
                    <span class="muted eyebrow-sm">{{ r.category }}</span>
                    <strong>{{ r.name }}</strong>
                    <span class="mono price-sm">{{ money2(r.price) }}</span>
                </div>
            </article>
        </div>
    </div>
</template>

<style scoped>
.crumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
    font-size: 0.9rem;
}

.crumbs a:hover {
    color: var(--app-primary-text);
}

.crumbs .pi {
    font-size: 0.7rem;
}

.crumbs .current {
    color: var(--app-text);
    font-weight: 600;
}

.overview {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2.5rem;
    padding: 1.75rem;
}

.main-visual,
.thumb,
.rel-visual {
    background: radial-gradient(circle at 30% 20%, hsl(var(--h) 80% 70% / 0.4), transparent 60%), hsl(var(--h) 60% 55% / 0.13);
    color: hsl(var(--h) 55% 45%);
}

.app-dark .main-visual,
.app-dark .thumb,
.app-dark .rel-visual {
    color: hsl(var(--h) 70% 72%);
}

.main-visual {
    position: relative;
    aspect-ratio: 1 / 0.9;
    border-radius: var(--radius);
    display: grid;
    place-items: center;
    transition: background 0.3s;
}

.main-visual > i {
    font-size: 8rem;
    transition: transform 0.3s ease;
}

.badge {
    position: absolute;
    top: 1rem;
    left: 1rem;
}

.view-label {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background: var(--app-card);
    color: var(--app-text);
}

.thumbs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.75rem;
    margin-top: 0.75rem;
}

.thumb {
    aspect-ratio: 1;
    border-radius: var(--radius-sm);
    border: 2px solid transparent;
    display: grid;
    place-items: center;
    font-size: 1.75rem;
    cursor: pointer;
}

.thumb.active {
    border-color: var(--p-primary-color);
}

.thumb:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.eyebrow {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--app-primary-text);
}

h1 {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0.25rem 0 0.6rem;
}

.rating-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.price-block {
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
    margin: 1.25rem 0 1rem;
}

.price {
    font-size: 2rem;
    font-weight: 800;
}

.was {
    text-decoration: line-through;
    color: var(--app-muted);
}

.description {
    color: var(--app-muted);
    line-height: 1.7;
}

.option {
    margin-top: 1.5rem;
}

.option-label {
    margin-bottom: 0.6rem;
    font-weight: 500;
}

.colors {
    display: flex;
    gap: 0.75rem;
}

.color {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    border: 2px solid var(--app-card);
    outline: 2px solid var(--app-border);
    cursor: pointer;
}

.color.selected,
.color:focus-visible {
    outline-color: var(--p-primary-color);
}

.buy-row {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.75rem;
    flex-wrap: wrap;
}

.qty :deep(.qty-input) {
    width: 3.5rem;
    text-align: center;
}

.grow {
    flex: 1 1 10rem;
}

.perks {
    list-style: none;
    padding: 1.25rem 0 0;
    margin: 1.5rem 0 0;
    border-top: 1px solid var(--app-border);
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    color: var(--app-muted);
}

.perks .pi {
    color: var(--app-primary-text);
    margin-right: 0.6rem;
}

.tabs-card {
    margin-top: 1.25rem;
    padding-top: 0.5rem;
}

.tabs-card :deep(.p-tablist-tab-list),
.tabs-card :deep(.p-tabpanels) {
    background: transparent;
}

.tabs-card :deep(.p-tabpanels) {
    padding: 1.5rem 0 0.25rem;
}

h3 {
    font-size: 1rem;
    margin-bottom: 0.85rem;
}

.details-grid,
.reviews-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: 2.5rem;
}

.highlights {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
}

.highlights .pi {
    color: var(--app-primary-text);
    margin-right: 0.6rem;
    font-size: 0.85rem;
}

.specs {
    display: grid;
    grid-template-columns: max-content 1fr;
    margin: 0;
    border-top: 1px solid var(--app-border);
}

.specs dt,
.specs dd {
    margin: 0;
    padding: 0.65rem 0;
    border-bottom: 1px solid var(--app-border);
}

.specs dt {
    color: var(--app-muted);
    padding-right: 2rem;
}

.specs dd {
    font-weight: 500;
}

.summary {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
}

.score {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1;
}

.bars {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bars li {
    display: grid;
    grid-template-columns: 2.5rem 1fr 2.5rem;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.85rem;
}

.bars .pi {
    font-size: 0.7rem;
    margin-left: 0.2rem;
    color: #f59e0b;
}

.bar {
    height: 6px;
}

.review-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.review-list li {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--app-border);
}

.review-list li:first-child {
    padding-top: 0;
}

.small-rating :deep(.p-rating-icon) {
    width: 0.85rem;
    height: 0.85rem;
}

.shipping-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1.25rem;
}

.ship-item {
    display: flex;
    gap: 0.85rem;
}

.ship-item p {
    margin-top: 0.25rem;
    font-size: 0.9rem;
}

.related-head {
    margin: 1.75rem 0 1rem;
}

.related {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
    gap: 1.25rem;
}

.rel {
    padding: 0;
    overflow: hidden;
}

.rel-visual {
    height: 8rem;
    display: grid;
    place-items: center;
    font-size: 2.5rem;
}

.rel-body {
    padding: 0.9rem 1rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
}

.eyebrow-sm {
    font-size: 0.75rem;
    font-weight: 600;
}

.price-sm {
    font-weight: 700;
    margin-top: 0.3rem;
}

@media (max-width: 991px) {
    .overview,
    .details-grid,
    .reviews-grid {
        grid-template-columns: 1fr;
        gap: 1.75rem;
    }
    .overview {
        padding: 1.1rem;
    }
    .main-visual > i {
        font-size: 6rem;
    }
}
</style>
