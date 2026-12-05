<script setup>
import { ref, computed } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Button from 'primevue/button';
import Select from 'primevue/select';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { customers as seed } from '@/data/mock';
import { money, date } from '@/utils/format';
import { OEmptyState, OPageHeader, OStatCard, OStatusBadge, OUserCell } from '@/components/orbit';

const toast = useToast();
const dt = ref();
const rows = ref(seed.map((c) => ({ ...c, countryName: c.country.name })));
const selected = ref([]);

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.EQUALS }
});
const statusOptions = ['Active', 'Pending', 'Inactive', 'Churned'];

const stats = computed(() => {
    const list = rows.value;
    return [
        { label: 'Total customers', value: list.length, icon: 'pi pi-users' },
        { label: 'Active', value: list.filter((c) => c.status === 'Active').length, icon: 'pi pi-check-circle' },
        { label: 'Pending', value: list.filter((c) => c.status === 'Pending').length, icon: 'pi pi-clock' },
        { label: 'Lifetime value', value: money(list.reduce((a, c) => a + c.spent, 0)), icon: 'pi pi-wallet' }
    ];
});

const clearFilters = () => {
    filters.value.global.value = null;
    filters.value.status.value = null;
};

const dialogOpen = ref(false);
const submitted = ref(false);
const blank = () => ({ name: '', email: '', company: '', status: 'Active' });
const draft = ref(blank());

const openNew = () => {
    draft.value = blank();
    submitted.value = false;
    dialogOpen.value = true;
};

const save = () => {
    submitted.value = true;
    if (!draft.value.name.trim() || !draft.value.email.includes('@')) return;
    rows.value.unshift({
        id: Math.max(...rows.value.map((r) => r.id)) + 1,
        ...draft.value,
        country: { name: 'United States', flag: '🇺🇸' },
        countryName: 'United States',
        spent: 0,
        orders: 0,
        lastOrder: new Date()
    });
    dialogOpen.value = false;
    toast.add({ severity: 'success', summary: 'Customer added', detail: draft.value.name, life: 2500 });
};

const removeSelected = () => {
    const ids = new Set(selected.value.map((s) => s.id));
    rows.value = rows.value.filter((r) => !ids.has(r.id));
    toast.add({ severity: 'info', summary: `${ids.size} removed`, life: 2500 });
    selected.value = [];
};
</script>

<template>
    <div>
        <OPageHeader title="Customers" description="Manage your customer base and track lifetime value.">
            <template #actions>
                <Button label="Export CSV" icon="pi pi-upload" severity="secondary" outlined @click="dt.exportCSV()" />
                <Button label="Add customer" icon="pi pi-plus" @click="openNew" />
            </template>
        </OPageHeader>

        <div class="grid stats">
            <OStatCard v-for="s in stats" :key="s.label" class="xs-6 xl-3" :label="s.label" :value="s.value" :icon="s.icon" />
        </div>

        <div class="card flush">
            <DataTable
                ref="dt"
                v-model:selection="selected"
                v-model:filters="filters"
                :value="rows"
                data-key="id"
                paginator
                :rows="10"
                :rows-per-page-options="[10, 25, 50]"
                :global-filter-fields="['name', 'email', 'company', 'countryName']"
                sort-field="lastOrder"
                :sort-order="-1"
                scrollable
                removable-sort
                export-filename="customers"
                paginator-template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                current-page-report-template="{first}–{last} of {totalRecords}"
            >
                <template #header>
                    <div class="table-toolbar">
                        <IconField class="table-search">
                            <InputIcon class="pi pi-search" />
                            <InputText v-model="filters.global.value" placeholder="Search name, email, company…" />
                        </IconField>
                        <Select v-model="filters.status.value" :options="statusOptions" placeholder="All statuses" show-clear class="status-filter" />
                        <div class="toolbar-spacer" />
                        <Button v-if="selected.length" :label="`Delete (${selected.length})`" icon="pi pi-trash" severity="danger" text @click="removeSelected" />
                    </div>
                </template>

                <template #empty>
                    <OEmptyState icon="pi pi-search" title="No customers match your filters" description="Search by name, email or company, or clear the filters." compact>
                        <Button label="Clear filters" outlined size="small" @click="clearFilters" />
                    </OEmptyState>
                </template>

                <Column selection-mode="multiple" header-style="width: 3rem" />
                <Column field="name" header="Customer" sortable style="min-width: 16rem">
                    <template #body="{ data }">
                        <OUserCell :name="data.name" :subtitle="data.email" />
                    </template>
                </Column>
                <Column field="company" header="Company" sortable style="min-width: 11rem" />
                <Column field="countryName" header="Country" sortable style="min-width: 11rem">
                    <template #body="{ data }">
                        <span class="flag">{{ data.country.flag }}</span>
                        {{ data.country.name }}
                    </template>
                </Column>
                <Column field="status" header="Status" sortable style="min-width: 8rem">
                    <template #body="{ data }"><OStatusBadge :status="data.status" /></template>
                </Column>
                <Column field="orders" header="Orders" sortable style="min-width: 6rem">
                    <template #body="{ data }"><span class="mono">{{ data.orders }}</span></template>
                </Column>
                <Column field="spent" header="Spent" sortable style="min-width: 8rem">
                    <template #body="{ data }"><span class="mono strong">{{ money(data.spent) }}</span></template>
                </Column>
                <Column field="lastOrder" header="Last order" sortable style="min-width: 9rem">
                    <template #body="{ data }"><span class="muted">{{ date(data.lastOrder) }}</span></template>
                </Column>
                <Column header-style="width: 4rem" :exportable="false">
                    <template #body>
                        <Button icon="pi pi-ellipsis-v" text rounded severity="secondary" size="small" aria-label="Row actions" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="dialogOpen" header="New customer" modal :style="{ width: '28rem' }" :breakpoints="{ '575px': '92vw' }">
            <div class="form-stack">
                <div class="field">
                    <label for="c-name">Full name</label>
                    <InputText id="c-name" v-model="draft.name" :invalid="submitted && !draft.name.trim()" autofocus fluid />
                    <small v-if="submitted && !draft.name.trim()" class="error">Name is required.</small>
                </div>
                <div class="field">
                    <label for="c-email">Email</label>
                    <InputText id="c-email" v-model="draft.email" type="email" :invalid="submitted && !draft.email.includes('@')" fluid />
                    <small v-if="submitted && !draft.email.includes('@')" class="error">Enter a valid email.</small>
                </div>
                <div class="field">
                    <label for="c-company">Company</label>
                    <InputText id="c-company" v-model="draft.company" fluid />
                </div>
                <div class="field">
                    <label for="c-status">Status</label>
                    <Select id="c-status" v-model="draft.status" :options="statusOptions" fluid />
                </div>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="dialogOpen = false" />
                <Button label="Save customer" icon="pi pi-check" @click="save" />
            </template>
        </Dialog>
    </div>
</template>

<style scoped>
.stats {
    margin-bottom: 1.25rem;
}

.table-toolbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    padding: 0.5rem 0.35rem;
}

.table-search {
    flex: 1 1 18rem;
    max-width: 24rem;
}

.table-search :deep(.p-inputtext) {
    width: 100%;
}

.status-filter {
    min-width: 10rem;
}

.toolbar-spacer {
    flex: 1;
}

.flag {
    margin-right: 0.35rem;
}

.strong {
    font-weight: 600;
}

.form-stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.field label {
    font-weight: 600;
    font-size: 0.9rem;
}

.error {
    color: var(--p-red-500);
}
</style>
