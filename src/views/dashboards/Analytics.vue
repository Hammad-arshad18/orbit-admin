<script setup>
import { computed, ref } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Chart from 'primevue/chart';
import { useToast } from 'primevue/usetoast';
import { useThemeColors, alpha } from '@/composables/useThemeColors';
import { OBarList, OCalendarHeatmap, OCard, OCohortTable, ODeltaBadge, OFunnel, OGauge, OPageHeader, OTreemap } from '@/components/orbit';
import { cohorts, featureAdoption, funnel, revenueByPlan, signupsByDay, TODAY, weekLabels, weeklyActive, weeklyActivePrev } from '@/data/analytics';
import { compact, money } from '@/utils/format';

const toast = useToast();
const colors = useThemeColors();

const span = ref('26 weeks');
const spans = ['8 weeks', '13 weeks', '26 weeks'];
const weeks = computed(() => parseInt(span.value, 10));

const current = computed(() => weeklyActive.slice(-weeks.value));
const previous = computed(() => weeklyActivePrev.slice(-weeks.value));
const latest = computed(() => current.value[current.value.length - 1]);
const change = computed(() => +(((latest.value - current.value[0]) / current.value[0]) * 100).toFixed(1));

const activeData = computed(() => ({
    labels: weekLabels.slice(-weeks.value),
    datasets: [
        {
            label: 'This period',
            data: current.value,
            borderColor: colors.value.primary,
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: colors.value.primary,
            pointHoverBorderColor: colors.value.surface,
            pointHoverBorderWidth: 3,
            fill: 'start',
            backgroundColor: (ctx) => {
                const { chart } = ctx;
                if (!chart.chartArea) return 'transparent';
                const g = chart.ctx.createLinearGradient(0, chart.chartArea.top, 0, chart.chartArea.bottom);
                g.addColorStop(0, alpha(colors.value.primary, 0.28));
                g.addColorStop(1, alpha(colors.value.primary, 0));
                return g;
            }
        },
        {
            label: 'Previous period',
            data: previous.value,
            borderColor: colors.value.neutral,
            borderWidth: 2,
            borderDash: [5, 5],
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 0,
            fill: false
        }
    ]
}));

const activeOptions = computed(() => ({
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${c.parsed.y.toLocaleString('en-US')}` } }
    },
    scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: colors.value.muted, maxTicksLimit: 7, maxRotation: 0 } },
        y: { grid: { color: colors.value.border }, border: { display: false }, ticks: { color: colors.value.muted, maxTicksLimit: 5, callback: (v) => compact(v) } }
    }
}));

const pulse = [
    { label: 'Daily / monthly active', value: '42%', delta: 3.1 },
    { label: 'Median session', value: '6m 12s', delta: 8.4 },
    { label: 'New this week', value: '1,204', delta: -2.3 }
];

const conversion = computed(() => ((funnel[funnel.length - 1].value / funnel[0].value) * 100).toFixed(2));
const mrr = revenueByPlan.reduce((s, p) => s + p.value, 0);
const selectedPlan = ref(null);

const exportReport = () => toast.add({ severity: 'success', summary: 'Report queued', detail: 'We will email the PDF when it is ready.', life: 3000 });
</script>

<template>
    <div class="analytics">
        <OPageHeader title="Product analytics" description="How people find Orbit, get started, and keep coming back.">
            <template #actions>
                <Button label="Share" icon="pi pi-share-alt" severity="secondary" outlined />
                <Button label="Export" icon="pi pi-download" @click="exportReport" />
            </template>
        </OPageHeader>

        <div class="grid">
            <!-- Weekly active users -->
            <OCard class="xl-8 wau">
                <div class="wau-top">
                    <div>
                        <div class="wau-label">Weekly active users</div>
                        <div class="wau-figure">
                            <span v-count-up class="wau-value mono">{{ latest.toLocaleString('en-US') }}</span>
                            <ODeltaBadge :value="change" />
                            <span class="muted wau-compare">over {{ span }}</span>
                        </div>
                    </div>
                    <SelectButton v-model="span" :options="spans" :allow-empty="false" size="small" aria-label="Time span" />
                </div>
                <div class="wau-legend" aria-hidden="true">
                    <span><i class="swatch solid" />This period</span>
                    <span><i class="swatch dashed" />Previous period</span>
                </div>
                <div class="wau-chart">
                    <Chart type="line" :data="activeData" :options="activeOptions" class="wau-canvas" />
                </div>
                <div class="pulse">
                    <div v-for="p in pulse" :key="p.label" class="pulse-item">
                        <span class="muted">{{ p.label }}</span>
                        <strong class="mono">{{ p.value }}</strong>
                        <ODeltaBadge :value="p.delta" />
                    </div>
                </div>
            </OCard>

            <!-- Activation -->
            <OCard class="xl-4" title="Activation" subtitle="New workspaces that ran a first report within 7 days">
                <div class="gauge-wrap">
                    <OGauge
                        :value="64.8"
                        :precision="1"
                        suffix="%"
                        :target="70"
                        label="activated"
                        :zones="[
                            { to: 50, color: '#f43f5e' },
                            { to: 70, color: '#f59e0b' },
                            { to: 100, color: '#10b981' }
                        ]"
                    />
                </div>
                <ul class="gauge-notes">
                    <li><span class="dot" style="--c: #10b981" />Templates lifted activation 6.2 points since October.</li>
                    <li><span class="dot" style="--c: #f59e0b" />5.2 points short of target. Teams without an invite activate half as often.</li>
                </ul>
            </OCard>

            <!-- Funnel -->
            <OCard class="xl-8" title="Signup funnel" :subtitle="`Last 30 days · ${conversion}% of visitors became paying customers`">
                <template #actions>
                    <Button label="Segments" icon="pi pi-filter" text size="small" />
                </template>
                <OFunnel :stages="funnel" :height="200" />
            </OCard>

            <!-- Revenue by plan -->
            <OCard class="xl-4" title="Revenue by plan" :subtitle="`${money(mrr)} monthly recurring revenue`">
                <OTreemap :items="revenueByPlan" :format="(v) => '$' + compact(v)" :height="250" @select="selectedPlan = $event" />
                <template #footer>
                    <span v-if="selectedPlan">{{ selectedPlan.label }}: <strong class="mono">{{ money(selectedPlan.value) }}</strong><template v-if="selectedPlan.hint"> from {{ selectedPlan.hint }}</template></span>
                    <span v-else>Select a plan to see its accounts</span>
                </template>
            </OCard>

            <!-- Retention -->
            <OCard class="xl-8" title="Retention by signup month" subtitle="Share of each month's new users still active">
                <OCohortTable :cohorts="cohorts" period="Month" size-label="Users" />
            </OCard>

            <!-- Feature adoption -->
            <OCard class="xl-4" title="Feature adoption" subtitle="Share of active workspaces using each feature">
                <OBarList :items="featureAdoption" :format="(v) => `${v}%`" :max="100" />
            </OCard>

            <!-- Signups heatmap -->
            <OCard title="Daily signups" subtitle="Launches show up as the darkest weeks">
                <OCalendarHeatmap :values="signupsByDay" :end="TODAY" unit="signups">
                    <template #summary="{ total, busiest }">
                        <strong class="mono">{{ total.toLocaleString('en-US') }}</strong> signups in the last year. Busiest day was
                        {{ busiest.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) }} with <strong class="mono">{{ busiest.value }}</strong>.
                    </template>
                </OCalendarHeatmap>
            </OCard>
        </div>
    </div>
</template>

<style scoped>
.wau-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
}

.wau-label {
    color: var(--app-muted);
    font-weight: 560;
}

.wau-figure {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    flex-wrap: wrap;
    margin-top: 0.35rem;
}

.wau-value {
    font-size: 2.6rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
}

.wau-compare {
    font-size: 0.82rem;
}

.wau-legend {
    display: flex;
    gap: 1.25rem;
    margin: 1.25rem 0 0.5rem;
    font-size: 0.78rem;
    color: var(--app-muted);
}

.wau-legend span {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
}

.swatch {
    width: 1rem;
    height: 0;
    border-top: 2.5px solid var(--p-primary-color);
}

.swatch.dashed {
    border-top: 2px dashed var(--app-muted);
}

.wau-chart {
    height: 15rem;
}

.wau-canvas {
    height: 100%;
}

.pulse {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 1.25rem;
    border-top: 1px solid var(--app-border);
}

.pulse-item {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    row-gap: 0.25rem;
    padding: 1rem 1.25rem 0;
    border-left: 1px solid var(--app-border);
    font-size: 0.82rem;
}

.pulse-item:first-child {
    border-left: 0;
    padding-left: 0;
}

.pulse-item span.muted {
    grid-column: 1 / -1;
}

.pulse-item strong {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
}

.gauge-wrap {
    display: grid;
    place-items: center;
    padding: 0.5rem 0 0.25rem;
}

.gauge-notes {
    list-style: none;
    margin: 1.25rem 0 0;
    padding: 1rem 0 0;
    border-top: 1px solid var(--app-border);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    font-size: 0.85rem;
    color: var(--app-muted);
}

.gauge-notes li {
    display: flex;
    gap: 0.6rem;
    line-height: 1.45;
}

.dot {
    width: 0.5rem;
    height: 0.5rem;
    margin-top: 0.4rem;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--c);
}

@media (max-width: 640px) {
    .pulse {
        grid-template-columns: minmax(0, 1fr);
    }

    .pulse-item {
        border-left: 0;
        padding-left: 0;
        border-top: 1px solid var(--app-border);
        padding-bottom: 0.75rem;
    }

    .pulse-item:first-child {
        border-top: 0;
    }

    .wau-value {
        font-size: 2.1rem;
    }
}
</style>
