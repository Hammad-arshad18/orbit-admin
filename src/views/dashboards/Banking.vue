<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import Chart from 'primevue/chart';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Select from 'primevue/select';
import SelectButton from 'primevue/selectbutton';
import InputNumber from 'primevue/inputnumber';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { useThemeColors, alpha } from '@/composables/useThemeColors';
import { accounts, card, cashflow, spending, transactions, payees, goals, bills } from '@/data/banking';
import { money, money2, compact } from '@/utils/format';
import { OAvatar, OCard, OPageHeader, OStatCard, OStatusBadge } from '@/components/orbit';

const toast = useToast();
const colors = useThemeColors();

const showNumber = ref(false);
const maskedNumber = computed(() => (showNumber.value ? card.number : '•••• •••• •••• ' + card.number.slice(-4)));
const totalBalance = computed(() => accounts.filter((a) => a.id !== 'credit').reduce((s, a) => s + a.balance, 0));

const view = ref('Bars');
const flowData = computed(() => {
    const line = view.value === 'Lines';
    return {
        labels: cashflow.labels,
        datasets: [
            {
                type: line ? 'line' : 'bar',
                label: 'Income',
                data: cashflow.income,
                backgroundColor: line ? alpha(colors.value.primary, 0.12) : colors.value.primary,
                borderColor: colors.value.primary,
                fill: line,
                tension: 0.4,
                borderRadius: 8,
                barPercentage: 0.6,
                categoryPercentage: 0.6
            },
            {
                type: line ? 'line' : 'bar',
                label: 'Expenses',
                data: cashflow.expense,
                backgroundColor: line ? 'transparent' : colors.value.primary200,
                borderColor: colors.value.primary300,
                borderDash: line ? [6, 4] : [],
                tension: 0.4,
                borderRadius: 8,
                barPercentage: 0.6,
                categoryPercentage: 0.6
            }
        ]
    };
});
const flowOptions = computed(() => ({
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${money(c.parsed.y)}` } }
    },
    elements: { point: { radius: 0, hoverRadius: 5 } },
    scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: colors.value.muted } },
        y: { grid: { color: colors.value.border }, border: { display: false }, ticks: { color: colors.value.muted, callback: (v) => '$' + compact(v) } }
    }
}));

const spendTotal = spending.reduce((s, c) => s + c.value, 0);
const spendColors = computed(() => [colors.value.primary700, colors.value.primary, colors.value.primary300, colors.value.primary200, colors.value.neutral]);
const spendData = computed(() => ({
    labels: spending.map((s) => s.label),
    datasets: [{ data: spending.map((s) => s.value), backgroundColor: spendColors.value, borderWidth: 0, hoverOffset: 4 }]
}));
const spendOptions = {
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${money(c.parsed)}` } } }
};

const txFilter = ref('All');
const txRows = computed(() => {
    if (txFilter.value === 'Income') return transactions.filter((t) => t.amount > 0);
    if (txFilter.value === 'Expenses') return transactions.filter((t) => t.amount < 0);
    return transactions;
});
const txSeverity = (s) => ({ Completed: 'success', Pending: 'warn', Failed: 'danger' })[s];
const txDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const payee = ref(payees[0]);
const amount = ref(250);
const fromAccount = ref('checking');
const sendMoney = () => {
    if (!amount.value || amount.value <= 0) {
        toast.add({ severity: 'warn', summary: 'Enter an amount', life: 2000 });
        return;
    }
    toast.add({ severity: 'success', summary: 'Transfer scheduled', detail: `${money2(amount.value)} to ${payee.value.name} (demo)`, life: 3000 });
};
</script>

<template>
    <div>
        <OPageHeader title="Banking" description="Balances, cash flow and payments across all your accounts.">
            <template #actions>
                <Button label="Statements" icon="pi pi-download" severity="secondary" outlined />
                <Button label="Add funds" icon="pi pi-plus" />
            </template>
        </OPageHeader>

        <div class="grid">
            <!-- Accounts: a rise in credit used is bad news, so it reads red -->
            <OStatCard
                v-for="a in accounts"
                :key="a.id"
                class="md-6 xl-3"
                :label="a.label"
                :value="money2(a.balance)"
                :icon="a.icon"
                :delta="a.delta"
                :invert="a.id === 'credit'"
                compare="vs last month"
            >
                <template #badge><span class="muted mono small">{{ a.number }}</span></template>
            </OStatCard>

            <!-- Card + balance -->
            <OCard title="My card" :subtitle="`Total balance ${money2(totalBalance)}`" class="xl-4 wallet">
                <template #actions>
                    <Button :icon="showNumber ? 'pi pi-eye-slash' : 'pi pi-eye'" text rounded severity="secondary" :aria-label="showNumber ? 'Hide card number' : 'Show card number'" @click="showNumber = !showNumber" />
                </template>

                <div class="pay-card">
                    <div class="pay-card-top">
                        <span class="chip" aria-hidden="true" />
                        <svg viewBox="0 0 48 30" class="pay-brand" aria-hidden="true">
                            <circle cx="17" cy="15" r="12" fill="currentColor" opacity=".55" />
                            <circle cx="31" cy="15" r="12" fill="currentColor" opacity=".85" />
                        </svg>
                    </div>
                    <div class="pay-number mono">{{ maskedNumber }}</div>
                    <div class="pay-bottom">
                        <div>
                            <span>Card holder</span>
                            <strong>{{ card.holder }}</strong>
                        </div>
                        <div>
                            <span>Expires</span>
                            <strong class="mono">{{ card.expiry }}</strong>
                        </div>
                    </div>
                </div>

                <div class="limit">
                    <div class="limit-row">
                        <span class="muted">Monthly limit</span>
                        <span class="mono"><strong>{{ money(card.spent) }}</strong> <span class="muted">/ {{ money(card.limit) }}</span></span>
                    </div>
                    <ProgressBar :value="Math.round((card.spent / card.limit) * 100)" :show-value="false" class="thin-bar" />
                </div>

                <div class="card-actions">
                    <button type="button" class="action"><i class="pi pi-send" /><span>Send</span></button>
                    <button type="button" class="action"><i class="pi pi-download" /><span>Request</span></button>
                    <button type="button" class="action"><i class="pi pi-lock" /><span>Freeze</span></button>
                    <button type="button" class="action"><i class="pi pi-ellipsis-h" /><span>More</span></button>
                </div>
            </OCard>

            <!-- Cash flow -->
            <OCard title="Cash flow" class="xl-8">
                <template #subtitle>
                    <span class="dot" :style="{ background: colors.primary }" /> Income
                    <span class="dot" :style="{ background: colors.primary300 }" /> Expenses
                </template>
                <template #actions>
                    <SelectButton v-model="view" :options="['Bars', 'Lines']" :allow-empty="false" size="small" aria-label="Chart style" />
                </template>
                <div class="flow-stats">
                    <div>
                        <span class="muted">Income (6 mo)</span>
                        <strong v-count-up class="mono">{{ money(cashflow.income.reduce((a, b) => a + b, 0)) }}</strong>
                    </div>
                    <div>
                        <span class="muted">Expenses (6 mo)</span>
                        <strong v-count-up class="mono">{{ money(cashflow.expense.reduce((a, b) => a + b, 0)) }}</strong>
                    </div>
                    <div>
                        <span class="muted">Net savings</span>
                        <strong v-count-up class="mono positive">+{{ money(cashflow.income.reduce((a, b) => a + b, 0) - cashflow.expense.reduce((a, b) => a + b, 0)) }}</strong>
                    </div>
                </div>
                <Chart type="bar" :data="flowData" :options="flowOptions" class="flow-chart" />
            </OCard>

            <!-- Transactions -->
            <OCard title="Recent transactions" subtitle="Across checking, savings and card" flush class="xl-8">
                <template #actions>
                    <SelectButton v-model="txFilter" :options="['All', 'Income', 'Expenses']" :allow-empty="false" size="small" aria-label="Filter transactions" />
                </template>
                <DataTable :value="txRows" data-key="id" size="small" scrollable class="tx-table">
                    <Column header="Transaction" style="min-width: 15rem">
                        <template #body="{ data }">
                            <div class="avatar-cell">
                                <span class="icon-chip tx-icon" :class="data.amount > 0 ? 'tone-green' : 'tone-primary'"><i :class="data.icon" /></span>
                                <div>
                                    <div class="name">{{ data.name }}</div>
                                    <div class="sub">{{ data.category }}</div>
                                </div>
                            </div>
                        </template>
                    </Column>
                    <Column header="Date" style="min-width: 10rem">
                        <template #body="{ data }"><span class="muted">{{ txDate(data.date) }}</span></template>
                    </Column>
                    <Column header="Status" style="min-width: 7rem">
                        <template #body="{ data }"><OStatusBadge :status="data.status" :severity="txSeverity(data.status)" /></template>
                    </Column>
                    <Column header="Amount" style="min-width: 7rem" class="amount-col">
                        <template #body="{ data }">
                            <span class="mono strong" :class="{ positive: data.amount > 0 }">{{ data.amount > 0 ? '+' : '−' }}{{ money2(Math.abs(data.amount)) }}</span>
                        </template>
                    </Column>
                </DataTable>
            </OCard>

            <!-- Quick transfer -->
            <OCard title="Quick transfer" class="xl-4">
                <div class="payees" role="radiogroup" aria-label="Choose a payee">
                    <button
                        v-for="p in payees"
                        :key="p.handle"
                        type="button"
                        role="radio"
                        :aria-checked="payee.handle === p.handle"
                        class="payee"
                        :class="{ selected: payee.handle === p.handle }"
                        @click="payee = p"
                    >
                        <OAvatar :name="p.name" size="lg" />
                        <span class="payee-name">{{ p.name.split(' ')[0] }}</span>
                    </button>
                </div>
                <div class="field">
                    <label for="tf-from">From</label>
                    <Select
                        id="tf-from"
                        v-model="fromAccount"
                        :options="accounts.filter((a) => a.id !== 'credit')"
                        option-label="label"
                        option-value="id"
                        fluid
                    />
                </div>
                <div class="field">
                    <label for="tf-amount">Amount</label>
                    <InputNumber input-id="tf-amount" v-model="amount" mode="currency" currency="USD" locale="en-US" :min="0" fluid />
                </div>
                <div class="quick-amounts">
                    <button v-for="q in [50, 100, 250, 500]" :key="q" type="button" class="quick" :class="{ selected: amount === q }" @click="amount = q">${{ q }}</button>
                </div>
                <Button :label="`Send to ${payee.name.split(' ')[0]}`" icon="pi pi-send" fluid class="send-btn" @click="sendMoney" />
            </OCard>

            <!-- Spending -->
            <OCard title="Spending" subtitle="December so far" class="md-6 xl-4">
                <div class="spend-wrap">
                    <Chart type="doughnut" :data="spendData" :options="spendOptions" class="spend-chart" />
                    <div class="spend-center">
                        <strong v-count-up class="mono">{{ money(spendTotal) }}</strong>
                        <span class="muted">spent</span>
                    </div>
                </div>
                <ul class="legend">
                    <li v-for="(s, i) in spending" :key="s.label">
                        <span class="dot" :style="{ background: spendColors[i] }" />
                        <span class="legend-label">{{ s.label }}</span>
                        <span class="mono">{{ money(s.value) }}</span>
                    </li>
                </ul>
            </OCard>

            <!-- Goals -->
            <OCard title="Savings goals" class="md-6 xl-4">
                <template #actions>
                    <Button icon="pi pi-plus" text rounded severity="secondary" size="small" aria-label="Add goal" />
                </template>
                <ul class="goals">
                    <li v-for="g in goals" :key="g.label">
                        <span class="icon-chip tone-primary"><i :class="g.icon" /></span>
                        <div class="goal-main">
                            <div class="goal-row">
                                <strong>{{ g.label }}</strong>
                                <span class="mono muted small">{{ Math.round((g.saved / g.target) * 100) }}%</span>
                            </div>
                            <ProgressBar :value="Math.round((g.saved / g.target) * 100)" :show-value="false" class="thin-bar" />
                            <div class="muted small mono">{{ money(g.saved) }} of {{ money(g.target) }}</div>
                        </div>
                    </li>
                </ul>
            </OCard>

            <!-- Upcoming bills -->
            <OCard title="Upcoming bills" class="md-6 xl-4">
                <template #actions>
                    <OStatusBadge :status="`${bills.length} due`" severity="warn" />
                </template>
                <ul class="bills">
                    <li v-for="b in bills" :key="b.name">
                        <span class="icon-chip tone-amber"><i :class="b.icon" /></span>
                        <div class="bill-main">
                            <strong>{{ b.name }}</strong>
                            <span class="muted small">Due {{ b.due }}</span>
                        </div>
                        <span class="mono strong">{{ money2(b.amount) }}</span>
                    </li>
                </ul>
                <Button label="Pay all bills" severity="secondary" outlined fluid class="pay-all" />
            </OCard>
        </div>
    </div>
</template>

<style scoped>
.small {
    font-size: 0.8rem;
}

.strong {
    font-weight: 600;
}

.positive {
    color: #10b981;
}

/* Payment card */
.pay-card {
    position: relative;
    overflow: hidden;
    aspect-ratio: 1.6;
    max-height: 13rem;
    width: 100%;
    border-radius: 18px;
    padding: 1.25rem 1.4rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: var(--p-primary-contrast-color);
    background:
        radial-gradient(circle at 110% -10%, color-mix(in srgb, var(--p-primary-300) 70%, transparent), transparent 55%),
        radial-gradient(circle at -20% 120%, color-mix(in srgb, var(--p-primary-950) 80%, transparent), transparent 60%),
        linear-gradient(135deg, var(--p-primary-500), var(--p-primary-800));
    box-shadow: 0 14px 30px color-mix(in srgb, var(--p-primary-700) 30%, transparent);
}

.pay-card::after {
    content: '';
    position: absolute;
    right: -3rem;
    bottom: -4rem;
    width: 12rem;
    height: 12rem;
    border-radius: 50%;
    border: 1.5rem solid rgb(255 255 255 / 0.07);
}

.pay-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.chip {
    width: 2.4rem;
    height: 1.8rem;
    border-radius: 6px;
    background: linear-gradient(135deg, #f8e7a8, #d4b45c);
}

.pay-brand {
    width: 3rem;
    color: #fff;
}

.pay-number {
    font-size: 1.2rem;
    letter-spacing: 0.12em;
    white-space: nowrap;
}

.pay-bottom {
    display: flex;
    justify-content: space-between;
    position: relative;
    z-index: 1;
}

.pay-bottom div {
    display: flex;
    flex-direction: column;
}

.pay-bottom span {
    font-size: 0.7rem;
    opacity: 0.75;
}

.limit {
    margin-top: 1.25rem;
}

.limit-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
}

.thin-bar {
    height: 6px;
}

.card-actions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;
    margin-top: 1.25rem;
}

.action {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    padding: 0.7rem 0.25rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--app-text);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
}

.action .pi {
    color: var(--app-primary-text);
}

.action:hover {
    background: var(--app-primary-soft);
    border-color: transparent;
}

.action:focus-visible,
.payee:focus-visible,
.quick:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

/* Cash flow */
.dot {
    display: inline-block;
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 3px;
    margin: 0 0.3rem 0 0.6rem;
}

.card-subtitle .dot:first-child {
    margin-left: 0;
}

.flow-stats {
    display: flex;
    gap: 2.25rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
}

.flow-stats div {
    display: flex;
    flex-direction: column;
}

.flow-stats strong {
    font-size: 1.2rem;
}

.flow-chart {
    height: 17rem;
}

/* Transactions */
.tx-table :deep(td),
.tx-table :deep(th) {
    padding-left: 1.35rem;
}

.tx-icon {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    font-size: 0.95rem;
}

/* Transfer */
.payees {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding: 0.25rem 0.1rem 0.75rem;
    scrollbar-width: none;
}

.payee {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    min-width: 3.9rem;
    padding: 0.5rem 0.25rem;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--app-text);
    font: inherit;
    font-size: 0.8rem;
    cursor: pointer;
}

.payee.selected {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    margin-bottom: 0.9rem;
}

.field label {
    font-weight: 600;
    font-size: 0.875rem;
}

.quick-amounts {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;
}

.quick {
    padding: 0.45rem 0;
    border: 1px solid var(--app-border);
    border-radius: 999px;
    background: transparent;
    color: var(--app-text);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
}

.quick.selected {
    border-color: var(--p-primary-color);
    color: var(--app-primary-text);
    background: var(--app-primary-soft);
}

.send-btn {
    margin-top: 1rem;
}

/* Spending */
.spend-wrap {
    position: relative;
    height: 11rem;
}

.spend-chart {
    height: 100%;
}

.spend-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.spend-center strong {
    font-size: 1.3rem;
}

.legend {
    list-style: none;
    padding: 0;
    margin: 1.25rem 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    font-size: 0.9rem;
}

.legend li {
    display: flex;
    align-items: center;
}

.legend .dot {
    margin-left: 0;
}

.legend-label {
    flex: 1;
}

/* Goals + bills */
.goals,
.bills {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.goals li,
.bills li {
    display: flex;
    align-items: center;
    gap: 0.9rem;
}

.goal-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
}

.goal-row {
    display: flex;
    justify-content: space-between;
}

.bill-main {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.pay-all {
    margin-top: 1.5rem;
}
</style>
