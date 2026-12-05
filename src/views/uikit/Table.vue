<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import ColumnGroup from 'primevue/columngroup';
import Row from 'primevue/row';
import Tag from 'primevue/tag';
import Rating from 'primevue/rating';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Select from 'primevue/select';
import MultiSelect from 'primevue/multiselect';
import ToggleButton from 'primevue/togglebutton';
import TreeTable from 'primevue/treetable';
import { FilterMatchMode } from '@primevue/core/api';
import { tableProducts, tableCustomers, fileTree } from '@/data/uikit';
import { money, money2, date, initials, avatarStyle, statusSeverity } from '@/utils/format';

const products = ref(tableProducts);
const customers = ref(tableCustomers);

const stockSeverity = (s) => ({ 'In stock': 'success', 'Low stock': 'warn', 'Out of stock': 'danger' })[s];

// Filter
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    countryName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.EQUALS }
});
const statuses = ['Active', 'Pending', 'Inactive', 'Churned'];
const clearFilters = () => {
    for (const f of Object.values(filters.value)) f.value = null;
};

// Selection
const selectedProducts = ref([]);
const selectedSingle = ref(null);

// Expansion
const expandedRows = ref({});
const expandAll = () => (expandedRows.value = Object.fromEntries(products.value.map((p) => [p.id, true])));
const collapseAll = () => (expandedRows.value = {});

// Frozen
const balanceFrozen = ref(false);

// Column toggle
const allCols = [
    { field: 'category', header: 'Category' },
    { field: 'price', header: 'Price' },
    { field: 'stock', header: 'Stock' },
    { field: 'sold', header: 'Sold' }
];
const visibleCols = ref(allCols.slice(0, 3));
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Table</h1>
                <p>DataTable and TreeTable patterns with real-world data.</p>
            </div>
        </div>

        <div class="tables">
            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Filtering</div>
                        <div class="card-subtitle">Global search plus per-column filters in the header row.</div>
                    </div>
                </div>
                <DataTable
                    v-model:filters="filters"
                    :value="customers"
                    data-key="id"
                    filter-display="row"
                    :global-filter-fields="['name', 'email', 'company', 'countryName']"
                    paginator
                    :rows="5"
                    scrollable
                    size="small"
                >
                    <template #header>
                        <div class="toolbar">
                            <Button label="Clear" icon="pi pi-filter-slash" outlined severity="secondary" size="small" @click="clearFilters" />
                            <IconField>
                                <InputIcon class="pi pi-search" />
                                <InputText v-model="filters.global.value" placeholder="Search everything" size="small" />
                            </IconField>
                        </div>
                    </template>
                    <template #empty>No customers found.</template>
                    <Column field="name" header="Name" style="min-width: 14rem" :show-filter-menu="false">
                        <template #body="{ data }">
                            <div class="avatar-cell">
                                <span class="initials" :style="avatarStyle(data.name)">{{ initials(data.name) }}</span>
                                <span class="name">{{ data.name }}</span>
                            </div>
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" placeholder="Starts with" size="small" fluid @input="filterCallback()" />
                        </template>
                    </Column>
                    <Column field="countryName" header="Country" style="min-width: 12rem" :show-filter-menu="false">
                        <template #body="{ data }">{{ data.country.flag }} {{ data.country.name }}</template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" placeholder="Country" size="small" fluid @input="filterCallback()" />
                        </template>
                    </Column>
                    <Column field="status" header="Status" style="min-width: 10rem" :show-filter-menu="false">
                        <template #body="{ data }"><Tag :value="data.status" :severity="statusSeverity(data.status)" /></template>
                        <template #filter="{ filterModel, filterCallback }">
                            <Select v-model="filterModel.value" :options="statuses" placeholder="Any" show-clear size="small" fluid @change="filterCallback()" />
                        </template>
                    </Column>
                    <Column field="spent" header="Spent" style="min-width: 8rem">
                        <template #body="{ data }"><span class="mono">{{ money(data.spent) }}</span></template>
                    </Column>
                </DataTable>
            </section>

            <div class="grid">
                <section class="card xl-6">
                    <div class="card-title">Basic</div>
                    <DataTable :value="products.slice(0, 6)" size="small" scrollable>
                        <Column field="code" header="Code" />
                        <Column field="name" header="Name" style="min-width: 10rem" />
                        <Column field="category" header="Category" />
                        <Column header="Price">
                            <template #body="{ data }"><span class="mono">{{ money2(data.price) }}</span></template>
                        </Column>
                    </DataTable>
                </section>

                <section class="card xl-6">
                    <div class="card-title">Sortable &amp; striped</div>
                    <DataTable :value="products.slice(0, 6)" size="small" striped-rows removable-sort sort-mode="multiple" scrollable>
                        <Column field="name" header="Name" sortable style="min-width: 10rem" />
                        <Column field="price" header="Price" sortable>
                            <template #body="{ data }"><span class="mono">{{ money2(data.price) }}</span></template>
                        </Column>
                        <Column field="rating" header="Rating" sortable>
                            <template #body="{ data }"><Rating :model-value="data.rating" readonly /></template>
                        </Column>
                    </DataTable>
                </section>

                <section class="card xl-6">
                    <div class="card-header">
                        <div class="card-title">Checkbox selection</div>
                        <span class="muted">{{ selectedProducts.length }} selected</span>
                    </div>
                    <DataTable v-model:selection="selectedProducts" :value="products.slice(0, 6)" data-key="id" size="small" scrollable>
                        <Column selection-mode="multiple" header-style="width: 3rem" />
                        <Column field="name" header="Name" style="min-width: 10rem" />
                        <Column field="status" header="Stock">
                            <template #body="{ data }"><Tag :value="data.status" :severity="stockSeverity(data.status)" /></template>
                        </Column>
                    </DataTable>
                </section>

                <section class="card xl-6">
                    <div class="card-header">
                        <div class="card-title">Row selection</div>
                        <span class="muted">{{ selectedSingle ? selectedSingle.name : 'Click a row' }}</span>
                    </div>
                    <DataTable v-model:selection="selectedSingle" :value="products.slice(6, 12)" selection-mode="single" data-key="id" size="small" scrollable>
                        <Column field="code" header="Code" />
                        <Column field="name" header="Name" style="min-width: 10rem" />
                        <Column field="sold" header="Sold" />
                    </DataTable>
                </section>
            </div>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Row expansion</div>
                        <div class="card-subtitle">Each product expands into its recent orders.</div>
                    </div>
                    <div class="toolbar-actions">
                        <Button label="Expand all" icon="pi pi-plus" text size="small" @click="expandAll" />
                        <Button label="Collapse all" icon="pi pi-minus" text size="small" @click="collapseAll" />
                    </div>
                </div>
                <DataTable v-model:expanded-rows="expandedRows" :value="products.slice(0, 6)" data-key="id" scrollable>
                    <Column expander style="width: 3rem" />
                    <Column header="Product" style="min-width: 14rem">
                        <template #body="{ data }">
                            <div class="avatar-cell">
                                <span class="thumb" :style="{ '--h': data.hue }"><i :class="data.icon" /></span>
                                <div>
                                    <div class="name">{{ data.name }}</div>
                                    <div class="sub">{{ data.category }}</div>
                                </div>
                            </div>
                        </template>
                    </Column>
                    <Column header="Price">
                        <template #body="{ data }"><span class="mono">{{ money2(data.price) }}</span></template>
                    </Column>
                    <Column header="Rating" style="min-width: 9rem">
                        <template #body="{ data }"><Rating :model-value="data.rating" readonly /></template>
                    </Column>
                    <Column header="Stock">
                        <template #body="{ data }"><Tag :value="data.status" :severity="stockSeverity(data.status)" /></template>
                    </Column>
                    <template #expansion="{ data }">
                        <div class="expansion">
                            <h4>Orders for {{ data.name }}</h4>
                            <DataTable :value="data.orders" size="small">
                                <Column field="id" header="Order" />
                                <Column field="customer" header="Customer" />
                                <Column header="Date">
                                    <template #body="{ data: o }">{{ date(o.date) }}</template>
                                </Column>
                                <Column header="Amount">
                                    <template #body="{ data: o }"><span class="mono">{{ money2(o.amount) }}</span></template>
                                </Column>
                                <Column header="Status">
                                    <template #body="{ data: o }"><Tag :value="o.status" :severity="statusSeverity(o.status)" /></template>
                                </Column>
                            </DataTable>
                        </div>
                    </template>
                </DataTable>
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Frozen columns &amp; scrolling</div>
                        <div class="card-subtitle">Name stays pinned while the rest scrolls sideways.</div>
                    </div>
                    <ToggleButton v-model="balanceFrozen" on-icon="pi pi-lock" off-icon="pi pi-lock-open" on-label="Spent frozen" off-label="Freeze spent" />
                </div>
                <DataTable :value="customers" scrollable scroll-height="320px" size="small">
                    <Column field="name" header="Name" style="min-width: 13rem" frozen class="frozen-col" />
                    <Column field="id" header="ID" style="min-width: 6rem" />
                    <Column field="email" header="Email" style="min-width: 16rem" />
                    <Column field="company" header="Company" style="min-width: 12rem" />
                    <Column field="countryName" header="Country" style="min-width: 12rem" />
                    <Column field="status" header="Status" style="min-width: 8rem" />
                    <Column field="orders" header="Orders" style="min-width: 6rem" />
                    <Column field="spent" header="Spent" style="min-width: 8rem" align-frozen="right" :frozen="balanceFrozen" class="frozen-col">
                        <template #body="{ data }"><span class="mono strong">{{ money(data.spent) }}</span></template>
                    </Column>
                </DataTable>
            </section>

            <div class="grid">
                <section class="card xl-6">
                    <div class="card-header">
                        <div class="card-title">Column toggle</div>
                        <MultiSelect v-model="visibleCols" :options="allCols" option-label="header" display="chip" placeholder="Columns" class="col-picker" />
                    </div>
                    <DataTable :value="products.slice(0, 5)" size="small" scrollable>
                        <Column field="name" header="Name" style="min-width: 10rem" />
                        <Column v-for="col in visibleCols" :key="col.field" :field="col.field" :header="col.header" />
                    </DataTable>
                </section>

                <section class="card xl-6">
                    <div class="card-title">Column group</div>
                    <DataTable :value="products.slice(0, 4)" size="small" scrollable>
                        <ColumnGroup type="header">
                            <Row>
                                <Column header="Product" :rowspan="2" />
                                <Column header="Sales" :colspan="2" />
                            </Row>
                            <Row>
                                <Column header="Units" />
                                <Column header="Revenue" />
                            </Row>
                        </ColumnGroup>
                        <Column field="name" />
                        <Column field="sold" />
                        <Column>
                            <template #body="{ data }"><span class="mono">{{ money(data.sold * data.price) }}</span></template>
                        </Column>
                        <ColumnGroup type="footer">
                            <Row>
                                <Column footer="Total" footer-style="text-align: right" />
                                <Column :footer="String(products.slice(0, 4).reduce((a, p) => a + p.sold, 0))" />
                                <Column :footer="money(products.slice(0, 4).reduce((a, p) => a + p.sold * p.price, 0))" />
                            </Row>
                        </ColumnGroup>
                    </DataTable>
                </section>
            </div>

            <section class="card">
                <div class="card-title">TreeTable</div>
                <TreeTable :value="fileTree" scrollable>
                    <Column field="name" header="Name" expander style="min-width: 16rem">
                        <template #body="{ node }">
                            <i :class="node.icon" class="tt-icon" /> {{ node.label }}
                        </template>
                    </Column>
                    <Column field="size" header="Size" style="min-width: 7rem" />
                    <Column field="type" header="Type" style="min-width: 8rem" />
                </TreeTable>
            </section>
        </div>
    </div>
</template>

<style scoped>
.tables {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.card > .card-title {
    margin-bottom: 1.1rem;
}

.toolbar {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.toolbar-actions {
    display: flex;
    gap: 0.25rem;
}

.thumb {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: hsl(var(--h) 70% 55% / 0.14);
    color: hsl(var(--h) 60% 45%);
    flex-shrink: 0;
}

.expansion {
    padding: 0.5rem 1rem 1rem;
}

.expansion h4 {
    font-size: 0.95rem;
    margin-bottom: 0.75rem;
}

.strong {
    font-weight: 600;
}

.col-picker {
    min-width: 12rem;
    max-width: 100%;
}

.tt-icon {
    color: var(--app-muted);
    margin-right: 0.35rem;
}

:deep(.p-rating-icon) {
    width: 0.85rem;
    height: 0.85rem;
}
</style>
