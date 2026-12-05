<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import Select from 'primevue/select';
import SelectButton from 'primevue/selectbutton';
import Chart from 'primevue/chart';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { useToast } from 'primevue/usetoast';
import { useThemeColors } from '@/composables/useThemeColors';
import { orders, products, activities, months, revenueThisYear, revenueLastYear, channels } from '@/data/mock';
import { money, money2, compact, date } from '@/utils/format';
import { OActivityFeed, OBarList, OCard, OPageHeader, OProgressRing, OStatCard, OStatusBadge, OUserCell } from '@/components/orbit';

const toast = useToast();
const colors = useThemeColors();

const range = ref('30d');
const ranges = [
    { label: 'Last 7 days', value: '7d' },
    { label: 'Last 30 days', value: '30d' },
    { label: 'This quarter', value: 'q' },
    { label: 'This year', value: 'y' }
];

// Greeting and date follow the visitor's clock
const now = new Date();
const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
const today = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const toShip = orders.filter((o) => o.status === 'Processing').length;
const shipNote = toShip ? `${toShip} ${toShip === 1 ? 'order is' : 'orders are'} waiting to ship.` : 'Every order has shipped.';
const compareTo = computed(() => ({ '7d': 'vs previous 7 days', '30d': 'vs previous 30 days', q: 'vs last quarter', y: 'vs last year' })[range.value]);

const kpis = [
    { label: 'Revenue', value: money(98420), delta: 12.4, icon: 'pi pi-wallet', tone: 'tone-primary', spark: [12, 18, 14, 22, 19, 27, 31] },
    { label: 'Orders', value: '1,284', delta: 8.1, icon: 'pi pi-shopping-bag', tone: 'tone-sky', spark: [30, 28, 35, 33, 40, 38, 44] },
    { label: 'New customers', value: '342', delta: -3.2, icon: 'pi pi-users', tone: 'tone-green', spark: [22, 25, 21, 24, 20, 19, 18] },
    { label: 'Conversion rate', value: '3.86%', delta: 0.6, icon: 'pi pi-percentage', tone: 'tone-amber', spark: [3.1, 3.3, 3.2, 3.5, 3.6, 3.7, 3.86] }
];


const period = ref('Monthly');
const revenueData = computed(() => {
    const quarterly = period.value === 'Quarterly';
    const sumQ = (arr) => [0, 1, 2, 3].map((q) => arr.slice(q * 3, q * 3 + 3).reduce((a, b) => a + b, 0));
    return {
        labels: quarterly ? ['Q1', 'Q2', 'Q3', 'Q4'] : months,
        datasets: [
            {
                type: 'bar',
                label: '2026',
                data: quarterly ? sumQ(revenueThisYear) : revenueThisYear,
                backgroundColor: colors.value.primary,
                borderRadius: { topLeft: 5, topRight: 5 },
                borderSkipped: 'bottom',
                barPercentage: 0.78,
                categoryPercentage: 0.5,
                maxBarThickness: 16
            },
            {
                type: 'bar',
                label: '2025',
                data: quarterly ? sumQ(revenueLastYear) : revenueLastYear,
                backgroundColor: colors.value.neutral,
                borderRadius: { topLeft: 5, topRight: 5 },
                borderSkipped: 'bottom',
                barPercentage: 0.78,
                categoryPercentage: 0.5,
                maxBarThickness: 16
            }
        ]
    };
});

const revenueOptions = computed(() => ({
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${money(c.parsed.y)}` } }
    },
    scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: colors.value.muted } },
        y: {
            grid: { color: colors.value.border },
            border: { display: false },
            ticks: { color: colors.value.muted, callback: (v) => '$' + compact(v) }
        }
    }
}));

const channelColors = computed(() => [colors.value.primary700, colors.value.primary, colors.value.primary300, colors.value.neutral]);
const channelData = computed(() => ({
    labels: channels.map((c) => c.label),
    datasets: [{ data: channels.map((c) => c.value), backgroundColor: channelColors.value, borderWidth: 0, hoverOffset: 6 }]
}));
const channelOptions = {
    maintainAspectRatio: false,
    cutout: '74%',
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` } } }
};

const topProducts = computed(() =>
    [...products]
        .sort((a, b) => b.sold - a.sold)
        .slice(0, 5)
        .map((p) => ({ label: p.name, value: p.sold, icon: p.icon }))
);

const goals = [
    { label: 'Revenue', value: 78, detail: '$274k of $350k' },
    { label: 'New customers', value: 64, detail: '958 of 1,500' },
    { label: 'Retention', value: 91, detail: '91% of 100% target' },
    { label: 'NPS responses', value: 45, detail: '450 of 1,000' }
];

const exportReport = () => toast.add({ severity: 'success', summary: 'Report queued', detail: 'We will email the PDF when it is ready.', life: 3000 });
</script>

<template>
    <div class="dashboard">
        <OPageHeader :title="`${greeting}, Alex`" :description="`${today}. ${shipNote}`">
            <template #actions>
                <Select v-model="range" :options="ranges" option-label="label" option-value="value" class="range-select" aria-label="Date range" />
                <Button label="Export" icon="pi pi-download" @click="exportReport" />
            </template>
        </OPageHeader>

        <div class="grid">
            <!-- KPI cards -->
            <OStatCard
                v-for="k in kpis"
                :key="k.label"
                class="md-6 xl-3"
                :label="k.label"
                :value="k.value"
                :icon="k.icon"
                :delta="k.delta"
                :compare="compareTo"
                :trend="k.spark"
            />

            <!-- Revenue -->
            <div class="card xl-8">
                <div class="card-header">
                    <div>
                        <div class="card-title">Revenue overview</div>
                        <div class="card-subtitle">
                            <span class="legend-dot" :style="{ background: colors.primary }" /> 2026
                            <span class="legend-dot" :style="{ background: colors.neutral }" /> 2025
                        </div>
                    </div>
                    <SelectButton v-model="period" :options="['Monthly', 'Quarterly']" :allow-empty="false" size="small" />
                </div>
                <div class="revenue-summary">
                    <div>
                        <span class="muted">Total revenue</span>
                        <strong v-count-up class="mono">{{ money(revenueThisYear.reduce((a, b) => a + b, 0)) }}</strong>
                    </div>
                    <div>
                        <span class="muted">Avg. order value</span>
                        <strong v-count-up class="mono">{{ money2(76.65) }}</strong>
                    </div>
                    <div>
                        <span class="muted">Growth vs 2025</span>
                        <strong class="mono positive">+29.4%</strong>
                    </div>
                </div>
                <Chart type="bar" :data="revenueData" :options="revenueOptions" class="chart-lg" />
            </div>

            <!-- Channels -->
            <div class="card xl-4">
                <div class="card-header">
                    <div>
                        <div class="card-title">Traffic sources</div>
                        <div class="card-subtitle">Share of sessions this month</div>
                    </div>
                </div>
                <div class="doughnut-wrap">
                    <Chart type="doughnut" :data="channelData" :options="channelOptions" class="chart-doughnut" />
                    <div class="doughnut-center">
                        <strong v-count-up class="mono">84.2k</strong>
                        <span class="muted">sessions</span>
                    </div>
                </div>
                <ul class="channel-list">
                    <li v-for="(c, i) in channels" :key="c.label">
                        <span class="legend-dot" :style="{ background: channelColors[i] }" />
                        <span class="channel-name">{{ c.label }}</span>
                        <strong class="mono">{{ c.value }}%</strong>
                    </li>
                </ul>
            </div>

            <!-- Orders -->
            <OCard title="Recent orders" subtitle="Latest purchases across all channels" flush class="xl-8">
                <template #actions>
                    <router-link to="/customers"><Button label="View all" text icon="pi pi-arrow-right" icon-pos="right" size="small" /></router-link>
                </template>
                <DataTable :value="orders" data-key="id" size="small" class="orders-table" scrollable>
                    <Column header="Order" style="min-width: 9rem">
                        <template #body="{ data }">
                            <div class="mono strong">{{ data.id }}</div>
                            <div class="muted small">{{ date(data.date) }}</div>
                        </template>
                    </Column>
                    <Column header="Customer" style="min-width: 13rem">
                        <template #body="{ data }">
                            <OUserCell :name="data.customer" :subtitle="data.product" />
                        </template>
                    </Column>
                    <Column header="Amount" style="min-width: 7rem">
                        <template #body="{ data }"><span class="mono strong">{{ money2(data.amount) }}</span></template>
                    </Column>
                    <Column header="Status" style="min-width: 7rem">
                        <template #body="{ data }"><OStatusBadge :status="data.status" /></template>
                    </Column>
                </DataTable>
            </OCard>

            <!-- Activity -->
            <OCard title="Activity" class="xl-4">
                <template #actions>
                    <Button icon="pi pi-ellipsis-h" text rounded severity="secondary" size="small" aria-label="More" />
                </template>
                <OActivityFeed :items="activities" />
            </OCard>

            <!-- Top products -->
            <OCard title="Best sellers" subtitle="Units sold, last 30 days" class="xl-6">
                <template #actions>
                    <router-link to="/products"><Button label="Catalog" text size="small" /></router-link>
                </template>
                <OBarList :items="topProducts" />
            </OCard>

            <!-- Goals -->
            <OCard title="Quarterly goals" subtitle="Q4 2026, 27 days left" class="goals xl-6">
                <div class="goal-grid">
                    <div v-for="g in goals" :key="g.label" class="goal">
                        <OProgressRing :value="g.value" :label="`${g.label} goal`" />
                        <div>
                            <strong>{{ g.label }}</strong>
                            <div class="muted">{{ g.detail }}</div>
                        </div>
                    </div>
                </div>
            </OCard>
        </div>
    </div>
</template>

<style scoped>
.range-select {
    min-width: 11rem;
}

.legend-dot {
    display: inline-block;
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 3px;
    margin: 0 0.3rem 0 0.6rem;
}

.card-subtitle .legend-dot:first-child {
    margin-left: 0;
}

.revenue-summary {
    display: flex;
    gap: 2.5rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
}

.revenue-summary > div {
    display: flex;
    flex-direction: column;
}

.revenue-summary strong {
    font-size: 1.25rem;
}

.positive {
    color: #10b981;
}

.chart-lg {
    height: 18rem;
}

.doughnut-wrap {
    position: relative;
    height: 13rem;
}

.chart-doughnut {
    height: 100%;
}

.doughnut-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.doughnut-center strong {
    font-size: 1.6rem;
}

.channel-list {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
}

.channel-list li {
    display: flex;
    align-items: center;
}

.channel-list .legend-dot {
    margin-left: 0;
    margin-right: 0.6rem;
}

.channel-name {
    flex: 1;
}

.strong {
    font-weight: 600;
}

.small {
    font-size: 0.8rem;
}

.orders-table :deep(td),
.orders-table :deep(th) {
    padding-left: 1.35rem;
}

.goal-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
    gap: 1.25rem;
}

.goal {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    border-radius: var(--radius-sm);
    background: var(--app-bg);
}

</style>
