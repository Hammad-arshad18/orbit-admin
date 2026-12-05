<script setup>
import { computed } from 'vue';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import AppLogo from '@/layout/AppLogo.vue';
import { invoice } from '@/data/pages';
import { money2 } from '@/utils/format';

const subtotal = computed(() => invoice.items.reduce((s, i) => s + i.qty * i.price, 0));
const tax = computed(() => (subtotal.value - invoice.discount) * invoice.taxRate);
const total = computed(() => subtotal.value - invoice.discount + tax.value);

const print = () => window.print();
</script>

<template>
    <div class="invoice-page">
        <div class="page-header no-print">
            <div>
                <h1>Invoice</h1>
                <p>{{ invoice.number }} · issued {{ invoice.issued }}</p>
            </div>
            <div class="page-actions">
                <Button label="Send" icon="pi pi-send" severity="secondary" outlined />
                <Button label="Print" icon="pi pi-print" @click="print" />
            </div>
        </div>

        <article class="card invoice">
            <header class="inv-head">
                <div class="inv-brand">
                    <AppLogo />
                    <div>
                        <strong>{{ invoice.from.name }}</strong>
                        <div v-for="l in invoice.from.lines" :key="l" class="muted">{{ l }}</div>
                    </div>
                </div>
                <div class="inv-meta">
                    <div class="inv-title">INVOICE</div>
                    <div class="mono">{{ invoice.number }}</div>
                    <Tag :value="invoice.status" severity="warn" rounded class="inv-status" />
                </div>
            </header>

            <section class="inv-parties">
                <div>
                    <div class="label">Billed to</div>
                    <strong>{{ invoice.to.name }}</strong>
                    <div v-for="l in invoice.to.lines" :key="l" class="muted">{{ l }}</div>
                </div>
                <div class="dates">
                    <div>
                        <div class="label">Issued</div>
                        <strong>{{ invoice.issued }}</strong>
                    </div>
                    <div>
                        <div class="label">Due</div>
                        <strong>{{ invoice.due }}</strong>
                    </div>
                    <div>
                        <div class="label">Amount due</div>
                        <strong class="mono accent">{{ money2(total) }}</strong>
                    </div>
                </div>
            </section>

            <div class="table-wrap">
                <table class="inv-table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th class="num">Qty</th>
                            <th class="num">Unit price</th>
                            <th class="num">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in invoice.items" :key="item.description">
                            <td>
                                <strong>{{ item.description }}</strong>
                                <div class="muted small">{{ item.detail }}</div>
                            </td>
                            <td class="num mono">{{ item.qty }}</td>
                            <td class="num mono">{{ money2(item.price) }}</td>
                            <td class="num mono">{{ money2(item.qty * item.price) }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <section class="inv-bottom">
                <div class="notes">
                    <div class="label">Notes</div>
                    <p class="muted">{{ invoice.notes }}</p>
                    <div class="label pay">Payment details</div>
                    <p class="muted mono small">Bank: Orbit Business Account · IBAN PK00 ORBT 0000 1234 5678 9012</p>
                </div>
                <dl class="totals">
                    <div><dt>Subtotal</dt><dd class="mono">{{ money2(subtotal) }}</dd></div>
                    <div><dt>Discount</dt><dd class="mono">−{{ money2(invoice.discount) }}</dd></div>
                    <div><dt>Tax ({{ invoice.taxRate * 100 }}%)</dt><dd class="mono">{{ money2(tax) }}</dd></div>
                    <div class="grand"><dt>Total</dt><dd class="mono">{{ money2(total) }}</dd></div>
                </dl>
            </section>
        </article>
    </div>
</template>

<style scoped>
.invoice {
    padding: 2.25rem;
    max-width: 960px;
}

.inv-head {
    display: flex;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding-bottom: 1.75rem;
    border-bottom: 1px solid var(--app-border);
}

.inv-brand {
    display: flex;
    gap: 1rem;
    font-size: 0.9rem;
}

.inv-brand :deep(.app-logo) {
    width: 2.75rem;
    height: 2.75rem;
}

.inv-meta {
    text-align: right;
}

.inv-title {
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: 0.15em;
    color: var(--p-primary-color);
}

.inv-status {
    margin-top: 0.5rem;
}

.inv-parties {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
    padding: 1.75rem 0;
    font-size: 0.92rem;
}

.dates {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
}

.label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--app-muted);
    margin-bottom: 0.3rem;
}

.accent {
    color: var(--p-primary-color);
    font-size: 1.15rem;
}

.table-wrap {
    overflow-x: auto;
}

.inv-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
    min-width: 32rem;
}

.inv-table th {
    text-align: left;
    font-size: 0.75rem;
    color: var(--app-muted);
    padding: 0.75rem 1rem;
    background: var(--app-bg);
}

.inv-table th:first-child {
    border-radius: var(--radius-sm) 0 0 var(--radius-sm);
}

.inv-table th:last-child {
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.inv-table td {
    padding: 1rem;
    border-bottom: 1px solid var(--app-border);
    vertical-align: top;
}

.num {
    text-align: right !important;
    white-space: nowrap;
}

.small {
    font-size: 0.82rem;
}

.inv-bottom {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
    padding-top: 1.75rem;
}

.notes {
    flex: 1 1 18rem;
    max-width: 28rem;
    font-size: 0.9rem;
}

.pay {
    margin-top: 1rem;
}

.totals {
    flex: 0 1 18rem;
    margin: 0;
}

.totals div {
    display: flex;
    justify-content: space-between;
    padding: 0.4rem 0;
}

.totals dt {
    color: var(--app-muted);
}

.totals dd {
    margin: 0;
}

.totals .grand {
    margin-top: 0.5rem;
    padding-top: 0.85rem;
    border-top: 2px solid var(--app-text);
    font-size: 1.15rem;
    font-weight: 800;
}

.totals .grand dt {
    color: var(--app-text);
}

@media (max-width: 640px) {
    .invoice {
        padding: 1.25rem;
    }
    .inv-meta {
        text-align: left;
    }
}

/* Print only the invoice */
@media print {
    :global(.layout-sidebar),
    :global(.layout-topbar),
    :global(.layout-footer),
    :global(.layout-mask),
    :global(.p-toast),
    .no-print {
        display: none !important;
    }
    :global(.layout-main) {
        margin: 0 !important;
    }
    :global(.layout-content) {
        padding: 0 !important;
        max-width: none !important;
    }
    :global(body) {
        background: #fff !important;
    }
    .invoice {
        border: 0;
        box-shadow: none;
        padding: 0;
        max-width: none;
    }
}
</style>
