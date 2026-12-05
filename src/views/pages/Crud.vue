<script setup>
import { ref, computed } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import Rating from 'primevue/rating';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import Textarea from 'primevue/textarea';
import RadioButton from 'primevue/radiobutton';
import Select from 'primevue/select';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Toolbar from 'primevue/toolbar';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { products as seed } from '@/data/mock';
import { money2 } from '@/utils/format';

const toast = useToast();
const dt = ref();

const statusOf = (qty) => (qty === 0 ? 'Out of stock' : qty < 15 ? 'Low stock' : 'In stock');
const severityOf = (status) => ({ 'In stock': 'success', 'Low stock': 'warn', 'Out of stock': 'danger' })[status];

const rows = ref(
    seed.map((p) => ({
        id: p.id,
        name: p.name,
        description: `${p.name} from the ${p.category.toLowerCase()} collection.`,
        category: p.category,
        price: p.price,
        quantity: p.stock,
        rating: p.rating,
        icon: p.icon,
        hue: p.hue
    }))
);
const categories = [...new Set(seed.map((p) => p.category))];
const selected = ref([]);
const filters = ref({ global: { value: null, matchMode: FilterMatchMode.CONTAINS } });

// Edit dialog
const editing = ref(null);
const editOpen = ref(false);
const submitted = ref(false);
const blank = () => ({ id: null, name: '', description: '', category: categories[0], price: null, quantity: 0, rating: 0, icon: 'pi pi-box', hue: Math.floor(Math.random() * 360) });

const openNew = () => {
    editing.value = blank();
    submitted.value = false;
    editOpen.value = true;
};
const edit = (row) => {
    editing.value = { ...row };
    submitted.value = false;
    editOpen.value = true;
};
const errors = computed(() => ({
    name: !editing.value?.name?.trim() ? 'Name is required.' : '',
    price: !(editing.value?.price > 0) ? 'Enter a price above 0.' : ''
}));
const save = () => {
    submitted.value = true;
    if (errors.value.name || errors.value.price) return;
    const item = editing.value;
    if (item.id) {
        const i = rows.value.findIndex((r) => r.id === item.id);
        rows.value[i] = item;
        toast.add({ severity: 'success', summary: 'Product updated', detail: item.name, life: 2500 });
    } else {
        item.id = `P-${2400 + rows.value.length + Math.floor(Math.random() * 900)}`;
        rows.value.unshift(item);
        toast.add({ severity: 'success', summary: 'Product created', detail: item.name, life: 2500 });
    }
    editOpen.value = false;
};

// Delete dialogs
const toDelete = ref(null);
const deleteOpen = ref(false);
const bulkOpen = ref(false);
const askDelete = (row) => {
    toDelete.value = row;
    deleteOpen.value = true;
};
const confirmDelete = () => {
    rows.value = rows.value.filter((r) => r.id !== toDelete.value.id);
    toast.add({ severity: 'info', summary: 'Product deleted', detail: toDelete.value.name, life: 2500 });
    deleteOpen.value = false;
};
const confirmBulk = () => {
    const ids = new Set(selected.value.map((s) => s.id));
    rows.value = rows.value.filter((r) => !ids.has(r.id));
    toast.add({ severity: 'info', summary: `${ids.size} products deleted`, life: 2500 });
    selected.value = [];
    bulkOpen.value = false;
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Products CRUD</h1>
                <p>Create, edit and remove items from your catalog.</p>
            </div>
        </div>

        <div class="card flush">
            <Toolbar class="crud-toolbar">
                <template #start>
                    <Button label="New" icon="pi pi-plus" class="mr" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="danger" outlined :disabled="!selected.length" @click="bulkOpen = true" />
                </template>
                <template #end>
                    <Button label="Export" icon="pi pi-upload" severity="secondary" outlined @click="dt.exportCSV()" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                v-model:selection="selected"
                v-model:filters="filters"
                :value="rows"
                data-key="id"
                paginator
                :rows="8"
                :rows-per-page-options="[8, 16, 32]"
                :global-filter-fields="['name', 'category', 'id']"
                scrollable
                export-filename="products"
                paginator-template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                current-page-report-template="{first}–{last} of {totalRecords}"
            >
                <template #header>
                    <div class="table-head">
                        <h3>Manage products</h3>
                        <IconField>
                            <InputIcon class="pi pi-search" />
                            <InputText v-model="filters.global.value" placeholder="Search products…" />
                        </IconField>
                    </div>
                </template>
                <template #empty>
                    <div class="empty"><i class="pi pi-inbox" /> No products found.</div>
                </template>

                <Column selection-mode="multiple" header-style="width: 3rem" :exportable="false" />
                <Column field="id" header="Code" sortable style="min-width: 7rem">
                    <template #body="{ data }"><span class="mono muted">{{ data.id }}</span></template>
                </Column>
                <Column field="name" header="Product" sortable style="min-width: 15rem">
                    <template #body="{ data }">
                        <div class="avatar-cell">
                            <span class="thumb" :style="{ '--h': data.hue }"><i :class="data.icon" /></span>
                            <span class="name">{{ data.name }}</span>
                        </div>
                    </template>
                </Column>
                <Column field="price" header="Price" sortable style="min-width: 7rem">
                    <template #body="{ data }"><span class="mono">{{ money2(data.price) }}</span></template>
                </Column>
                <Column field="category" header="Category" sortable style="min-width: 8rem" />
                <Column field="rating" header="Reviews" sortable style="min-width: 9rem">
                    <template #body="{ data }"><Rating :model-value="data.rating" readonly class="small-rating" /></template>
                </Column>
                <Column field="quantity" header="Status" sortable style="min-width: 9rem">
                    <template #body="{ data }"><Tag :value="statusOf(data.quantity)" :severity="severityOf(statusOf(data.quantity))" rounded /></template>
                </Column>
                <Column :exportable="false" style="min-width: 7rem">
                    <template #body="{ data }">
                        <div class="row-actions">
                            <Button icon="pi pi-pencil" rounded text severity="secondary" :aria-label="`Edit ${data.name}`" @click="edit(data)" />
                            <Button icon="pi pi-trash" rounded text severity="danger" :aria-label="`Delete ${data.name}`" @click="askDelete(data)" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>

        <!-- Create / edit -->
        <Dialog v-model:visible="editOpen" :header="editing?.id ? 'Edit product' : 'New product'" modal :style="{ width: '34rem' }" :breakpoints="{ '600px': '94vw' }">
            <div v-if="editing" class="form">
                <div class="preview" :style="{ '--h': editing.hue }"><i :class="editing.icon" /></div>
                <div class="field">
                    <label for="p-name">Name</label>
                    <InputText id="p-name" v-model.trim="editing.name" :invalid="submitted && !!errors.name" autofocus fluid />
                    <small v-if="submitted && errors.name" class="error">{{ errors.name }}</small>
                </div>
                <div class="field">
                    <label for="p-desc">Description</label>
                    <Textarea id="p-desc" v-model="editing.description" rows="3" auto-resize fluid />
                </div>
                <fieldset class="field">
                    <legend>Category</legend>
                    <div class="radios">
                        <label v-for="c in categories" :key="c" class="radio">
                            <RadioButton v-model="editing.category" :input-id="`cat-${c}`" name="category" :value="c" />
                            <span>{{ c }}</span>
                        </label>
                    </div>
                </fieldset>
                <div class="two">
                    <div class="field">
                        <label for="p-price">Price</label>
                        <InputNumber id="p-price" v-model="editing.price" mode="currency" currency="USD" locale="en-US" :invalid="submitted && !!errors.price" fluid />
                        <small v-if="submitted && errors.price" class="error">{{ errors.price }}</small>
                    </div>
                    <div class="field">
                        <label for="p-qty">Quantity</label>
                        <InputNumber id="p-qty" v-model="editing.quantity" :min="0" show-buttons fluid />
                    </div>
                </div>
                <div class="field">
                    <label for="p-icon">Icon</label>
                    <Select
                        id="p-icon"
                        v-model="editing.icon"
                        :options="['pi pi-box', 'pi pi-headphones', 'pi pi-camera', 'pi pi-desktop', 'pi pi-clock', 'pi pi-briefcase', 'pi pi-lightbulb']"
                        fluid
                    >
                        <template #value="{ value }"><i :class="value" /> {{ value?.replace('pi pi-', '') }}</template>
                        <template #option="{ option }"><i :class="option" /> &nbsp;{{ option.replace('pi pi-', '') }}</template>
                    </Select>
                </div>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="editOpen = false" />
                <Button label="Save" icon="pi pi-check" @click="save" />
            </template>
        </Dialog>

        <!-- Delete one -->
        <Dialog v-model:visible="deleteOpen" header="Delete product" modal :style="{ width: '26rem' }" :breakpoints="{ '480px': '94vw' }">
            <div class="confirm">
                <span class="icon-chip tone-rose"><i class="pi pi-exclamation-triangle" /></span>
                <p>
                    Delete <strong>{{ toDelete?.name }}</strong>? This can’t be undone.
                </p>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="deleteOpen = false" />
                <Button label="Delete" icon="pi pi-trash" severity="danger" @click="confirmDelete" />
            </template>
        </Dialog>

        <!-- Delete many -->
        <Dialog v-model:visible="bulkOpen" header="Delete products" modal :style="{ width: '26rem' }" :breakpoints="{ '480px': '94vw' }">
            <div class="confirm">
                <span class="icon-chip tone-rose"><i class="pi pi-exclamation-triangle" /></span>
                <p>
                    Delete <strong>{{ selected.length }}</strong> selected products? This can’t be undone.
                </p>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="bulkOpen = false" />
                <Button label="Delete all" icon="pi pi-trash" severity="danger" @click="confirmBulk" />
            </template>
        </Dialog>
    </div>
</template>

<style scoped>
.crud-toolbar {
    border: 0;
    border-bottom: 1px solid var(--app-border);
    border-radius: 0;
    background: transparent;
    padding: 1rem 1.25rem;
}

.mr {
    margin-right: 0.5rem;
}

.table-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 0.25rem 0.35rem;
}

.table-head h3 {
    font-size: 1.05rem;
}

.thumb {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 10px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: hsl(var(--h) 70% 55% / 0.14);
    color: hsl(var(--h) 60% 45%);
}

.app-dark .thumb,
.app-dark .preview {
    color: hsl(var(--h) 70% 70%);
}

.small-rating :deep(.p-rating-icon) {
    width: 0.85rem;
    height: 0.85rem;
}

.row-actions {
    display: flex;
    gap: 0.25rem;
}

.empty {
    text-align: center;
    padding: 2rem;
    color: var(--app-muted);
}

.form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.preview {
    height: 7rem;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 30% 20%, hsl(var(--h) 80% 70% / 0.35), transparent 60%), hsl(var(--h) 60% 55% / 0.12);
    color: hsl(var(--h) 55% 45%);
}

.preview .pi {
    font-size: 2.5rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    border: 0;
    padding: 0;
    margin: 0;
    min-width: 0;
}

.field > label,
legend {
    font-weight: 600;
    font-size: 0.9rem;
    padding: 0;
    margin-bottom: 0.45rem;
}

.field > label {
    margin-bottom: 0;
}

.radios {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
    gap: 0.6rem;
}

.radio {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
}

.two {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
}

.error {
    color: var(--p-red-500);
}

.confirm {
    display: flex;
    align-items: center;
    gap: 1rem;
}

@media (max-width: 480px) {
    .two {
        grid-template-columns: 1fr;
    }
}
</style>
