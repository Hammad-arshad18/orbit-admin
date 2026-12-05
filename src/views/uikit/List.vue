<script setup>
import { ref } from 'vue';
import DataView from 'primevue/dataview';
import SelectButton from 'primevue/selectbutton';
import Select from 'primevue/select';
import OrderList from 'primevue/orderlist';
import PickList from 'primevue/picklist';
import Tag from 'primevue/tag';
import Rating from 'primevue/rating';
import Button from 'primevue/button';
import { tableProducts } from '@/data/uikit';
import { money2 } from '@/utils/format';

const products = ref(tableProducts.slice(0, 9));
const layout = ref('grid');
const sortKey = ref(null);
const sortOrder = ref(null);
const sortField = ref(null);
const sortOptions = [
    { label: 'Price: high to low', value: '!price' },
    { label: 'Price: low to high', value: 'price' }
];
const onSort = (e) => {
    const v = e.value.value;
    sortOrder.value = v.startsWith('!') ? -1 : 1;
    sortField.value = v.replace('!', '');
    sortKey.value = e.value;
};

const stockSeverity = (s) => ({ 'In stock': 'success', 'Low stock': 'warn', 'Out of stock': 'danger' })[s];

const ordered = ref(tableProducts.slice(0, 6));
const picks = ref([tableProducts.slice(6, 12), tableProducts.slice(12, 14)]);
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>List</h1>
                <p>DataView in list and grid layouts, plus reorderable lists.</p>
            </div>
        </div>

        <section class="card">
            <DataView :value="products" :layout="layout" :sort-order="sortOrder" :sort-field="sortField" paginator :rows="6">
                <template #header>
                    <div class="dv-header">
                        <Select v-model="sortKey" :options="sortOptions" option-label="label" placeholder="Sort by price" @change="onSort" />
                        <SelectButton v-model="layout" :options="['list', 'grid']" :allow-empty="false">
                            <template #option="{ option }">
                                <i :class="option === 'list' ? 'pi pi-bars' : 'pi pi-th-large'" :aria-label="option" />
                            </template>
                        </SelectButton>
                    </div>
                </template>

                <template #list="{ items }">
                    <div class="dv-list">
                        <div v-for="item in items" :key="item.id" class="dv-row">
                            <div class="dv-thumb" :style="{ '--h': item.hue }">
                                <i :class="item.icon" />
                                <Tag :value="item.status" :severity="stockSeverity(item.status)" class="dv-tag" />
                            </div>
                            <div class="dv-info">
                                <span class="muted cat">{{ item.category }}</span>
                                <strong>{{ item.name }}</strong>
                                <div class="rate"><Rating :model-value="item.rating" readonly /> <span class="muted">({{ item.reviews }})</span></div>
                            </div>
                            <div class="dv-side">
                                <span class="price mono">{{ money2(item.price) }}</span>
                                <div class="btns">
                                    <Button icon="pi pi-heart" outlined severity="secondary" aria-label="Save" />
                                    <Button icon="pi pi-shopping-cart" label="Buy now" :disabled="item.stock === 0" />
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <template #grid="{ items }">
                    <div class="dv-grid">
                        <div v-for="item in items" :key="item.id" class="dv-card">
                            <div class="dv-thumb big" :style="{ '--h': item.hue }">
                                <i :class="item.icon" />
                                <Tag :value="item.status" :severity="stockSeverity(item.status)" class="dv-tag" />
                            </div>
                            <span class="muted cat">{{ item.category }}</span>
                            <strong>{{ item.name }}</strong>
                            <div class="rate"><Rating :model-value="item.rating" readonly /></div>
                            <div class="dv-foot">
                                <span class="price mono">{{ money2(item.price) }}</span>
                                <Button icon="pi pi-shopping-cart" rounded :disabled="item.stock === 0" :aria-label="`Buy ${item.name}`" />
                            </div>
                        </div>
                    </div>
                </template>
            </DataView>
        </section>

        <div class="grid lower">
            <section class="card xl-5">
                <div class="card-title">OrderList</div>
                <p class="muted hint">Select items and use the buttons, or drag to reorder.</p>
                <OrderList v-model="ordered" data-key="id" breakpoint="575px" scroll-height="20rem">
                    <template #option="{ option }">
                        <div class="ol-item">
                            <span class="dv-thumb small" :style="{ '--h': option.hue }"><i :class="option.icon" /></span>
                            <div>
                                <strong>{{ option.name }}</strong>
                                <div class="muted small">{{ option.category }}</div>
                            </div>
                        </div>
                    </template>
                </OrderList>
            </section>

            <section class="card xl-7">
                <div class="card-title">PickList</div>
                <p class="muted hint">Move products between the catalog and a featured shelf.</p>
                <PickList v-model="picks" data-key="id" breakpoint="900px" scroll-height="20rem">
                    <template #sourceheader>Catalog</template>
                    <template #targetheader>Featured</template>
                    <template #option="{ option }">
                        <div class="ol-item">
                            <span class="dv-thumb small" :style="{ '--h': option.hue }"><i :class="option.icon" /></span>
                            <div class="grow">
                                <strong>{{ option.name }}</strong>
                                <div class="muted small">{{ money2(option.price) }}</div>
                            </div>
                        </div>
                    </template>
                </PickList>
            </section>
        </div>
    </div>
</template>

<style scoped>
.dv-header {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.dv-list {
    display: flex;
    flex-direction: column;
}

.dv-row {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--app-border);
}

.dv-row:last-child {
    border-bottom: 0;
}

.dv-thumb {
    position: relative;
    width: 8rem;
    height: 6rem;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    font-size: 2rem;
    background: hsl(var(--h) 70% 55% / 0.14);
    color: hsl(var(--h) 60% 45%);
    flex-shrink: 0;
}

.app-dark .dv-thumb {
    color: hsl(var(--h) 70% 70%);
}

.dv-thumb > i {
    font-size: 2rem;
}

.dv-thumb.big {
    width: 100%;
    height: 9rem;
}

.dv-thumb.big > i {
    font-size: 2.75rem;
}

.dv-thumb.small {
    width: 2.5rem;
    height: 2.5rem;
}

.dv-thumb.small > i {
    font-size: 1rem;
}

.dv-tag {
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
    font-size: 0.7rem;
}

.dv-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
}

.cat {
    font-size: 0.75rem;
    font-weight: 600;
}

.rate {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
}

.rate :deep(.p-rating-icon) {
    width: 0.85rem;
    height: 0.85rem;
}

.dv-side {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.75rem;
}

.btns {
    display: flex;
    gap: 0.5rem;
}

.price {
    font-size: 1.25rem;
    font-weight: 700;
}

.dv-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
    gap: 1rem;
    padding-top: 0.5rem;
}

.dv-card {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.85rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.dv-card .dv-thumb {
    margin-bottom: 0.5rem;
}

.dv-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.5rem;
}

.lower {
    margin-top: 1.25rem;
}

.card-title {
    margin-bottom: 0.25rem;
}

.hint {
    font-size: 0.85rem;
    margin-bottom: 1rem;
}

.ol-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
}

.grow {
    flex: 1;
}

.small {
    font-size: 0.8rem;
}

@media (max-width: 640px) {
    .dv-row {
        flex-direction: column;
        align-items: stretch;
    }
    .dv-thumb {
        width: 100%;
    }
    .dv-side {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
    }
}
</style>
