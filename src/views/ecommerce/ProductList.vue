<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Select from 'primevue/select';
import Rating from 'primevue/rating';
import Tag from 'primevue/tag';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputText from 'primevue/inputtext';
import { useToast } from 'primevue/usetoast';
import { products } from '@/data/mock';
import { money2 } from '@/utils/format';

const toast = useToast();
const categories = ['All', ...new Set(products.map((p) => p.category))];
const category = ref('All');
const query = ref('');
const sort = ref('popular');
const sorts = [
    { label: 'Most popular', value: 'popular' },
    { label: 'Price: low to high', value: 'price-asc' },
    { label: 'Price: high to low', value: 'price-desc' },
    { label: 'Top rated', value: 'rating' }
];

const visible = computed(() => {
    const q = query.value.trim().toLowerCase();
    const list = products.filter((p) => (category.value === 'All' || p.category === category.value) && (!q || p.name.toLowerCase().includes(q)));
    const by = {
        popular: (a, b) => b.sold - a.sold,
        'price-asc': (a, b) => a.price - b.price,
        'price-desc': (a, b) => b.price - a.price,
        rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews
    }[sort.value];
    return [...list].sort(by);
});

const stockTag = (s) => (s === 0 ? { value: 'Out of stock', severity: 'danger' } : s < 15 ? { value: `Only ${s} left`, severity: 'warn' } : { value: 'In stock', severity: 'success' });

const addToCart = (p) => toast.add({ severity: 'success', summary: 'Added to cart', detail: p.name, life: 2000 });
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Products</h1>
                <p>{{ products.length }} items across {{ categories.length - 1 }} categories.</p>
            </div>
            <div class="page-actions">
                <router-link to="/ecommerce/new-product"><Button label="New product" icon="pi pi-plus" /></router-link>
            </div>
        </div>

        <div class="card filters">
            <SelectButton v-model="category" :options="categories" :allow-empty="false" class="cat-buttons" />
            <div class="filters-right">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="query" placeholder="Search products" />
                </IconField>
                <Select v-model="sort" :options="sorts" option-label="label" option-value="value" />
            </div>
        </div>

        <div v-if="visible.length" class="product-grid">
            <article v-for="p in visible" :key="p.id" class="card product">
                <div class="product-media" :style="{ '--h': p.hue }">
                    <i :class="p.icon" />
                    <Tag v-bind="stockTag(p.stock)" class="stock-tag" />
                </div>
                <div class="product-body">
                    <span class="muted category">{{ p.category }}</span>
                    <h3><router-link to="/ecommerce/product-overview" class="product-link">{{ p.name }}</router-link></h3>
                    <div class="rating-row">
                        <Rating :model-value="p.rating" readonly />
                        <span class="muted">({{ p.reviews }})</span>
                    </div>
                    <div class="price-row">
                        <span class="price mono">{{ money2(p.price) }}</span>
                        <Button icon="pi pi-shopping-cart" rounded :disabled="p.stock === 0" :aria-label="`Add ${p.name} to cart`" @click="addToCart(p)" />
                    </div>
                </div>
            </article>
        </div>
        <div v-else class="card empty">
            <i class="pi pi-inbox" />
            <p>No products match “{{ query }}”.</p>
            <Button label="Clear filters" text @click="(query = ''), (category = 'All')" />
        </div>
    </div>
</template>

<style scoped>
.filters {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 0.85rem;
    margin-bottom: 1.25rem;
}

.cat-buttons {
    flex-wrap: wrap;
}

.filters-right {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr));
    gap: 1.25rem;
}

.product {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgb(15 23 42 / 0.08);
}

.product-media {
    position: relative;
    height: 10rem;
    display: grid;
    place-items: center;
    font-size: 3rem;
    background: radial-gradient(circle at 30% 20%, hsl(var(--h) 80% 70% / 0.35), transparent 60%), hsl(var(--h) 60% 55% / 0.12);
    color: hsl(var(--h) 55% 45%);
}

.product-media > i {
    font-size: 3rem;
    opacity: 0.85;
}

.app-dark .product-media {
    color: hsl(var(--h) 70% 70%);
}

.stock-tag {
    position: absolute;
    top: 0.75rem;
    left: 0.75rem;
}

.product-body {
    padding: 1rem 1.1rem 1.1rem;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.category {
    font-size: 0.78rem;
    font-weight: 600;
}

.product-link:hover,
.product-link:focus-visible {
    color: var(--app-primary-text);
}

h3 {
    font-size: 1.05rem;
    margin: 0.2rem 0 0.4rem;
}

.rating-row {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
}

.rating-row :deep(.p-rating-icon) {
    width: 0.85rem;
    height: 0.85rem;
}

.price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 1rem;
}

.price {
    font-size: 1.3rem;
    font-weight: 700;
}

.empty {
    text-align: center;
    color: var(--app-muted);
    padding: 3rem 1rem;
}

.empty .pi {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}
</style>
