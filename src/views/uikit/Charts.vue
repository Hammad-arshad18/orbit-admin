<script setup>
import { computed } from 'vue';
import Chart from 'primevue/chart';
import { useThemeColors, alpha } from '@/composables/useThemeColors';
import { months } from '@/data/mock';

const c = useThemeColors();

// Fixed accent colors so multi-series charts stay readable alongside the primary color.
const ACCENTS = {
    sky: 'rgb(14, 165, 233)',
    amber: 'rgb(245, 158, 11)',
    rose: 'rgb(244, 63, 94)',
    emerald: 'rgb(16, 185, 129)'
};

const axes = (extra = {}) => ({
    x: { grid: { display: false }, border: { display: false }, ticks: { color: c.value.muted }, ...extra.x },
    y: { grid: { color: c.value.border }, border: { display: false }, ticks: { color: c.value.muted }, ...extra.y }
});

const legend = computed(() => ({
    position: 'bottom',
    labels: { color: c.value.text, usePointStyle: true, pointStyle: 'circle', padding: 16 }
}));

const lineData = computed(() => ({
    labels: months.slice(0, 9),
    datasets: [
        {
            label: 'Visitors',
            data: [65, 59, 80, 81, 56, 55, 72, 90, 94],
            borderColor: c.value.primary,
            backgroundColor: alpha(c.value.primary, 0.12),
            fill: true,
            tension: 0.4
        },
        {
            label: 'Sign-ups',
            data: [28, 48, 40, 19, 46, 37, 50, 61, 58],
            borderColor: ACCENTS.sky,
            tension: 0.4,
            borderDash: [6, 6]
        }
    ]
}));
const lineOptions = computed(() => ({ maintainAspectRatio: false, plugins: { legend: legend.value }, scales: axes() }));

const barData = computed(() => ({
    labels: months.slice(0, 7),
    datasets: [
        { label: 'Online', data: [65, 59, 80, 81, 56, 55, 40], backgroundColor: c.value.primary, borderRadius: 6 },
        { label: 'In store', data: [28, 48, 40, 19, 86, 27, 90], backgroundColor: c.value.primary300, borderRadius: 6 }
    ]
}));
const barOptions = computed(() => ({ maintainAspectRatio: false, plugins: { legend: legend.value }, scales: axes() }));

const hBarOptions = computed(() => ({
    indexAxis: 'y',
    maintainAspectRatio: false,
    plugins: { legend: legend.value },
    scales: {
        x: { grid: { color: c.value.border }, border: { display: false }, ticks: { color: c.value.muted } },
        y: { grid: { display: false }, border: { display: false }, ticks: { color: c.value.muted } }
    }
}));

const stackedData = computed(() => ({
    labels: months.slice(0, 7),
    datasets: [
        { type: 'bar', label: 'Hardware', data: [50, 25, 12, 48, 90, 76, 42], backgroundColor: c.value.primary700, borderRadius: 4 },
        { type: 'bar', label: 'Software', data: [21, 84, 24, 75, 37, 65, 34], backgroundColor: c.value.primary, borderRadius: 4 },
        { type: 'bar', label: 'Services', data: [41, 52, 24, 74, 23, 21, 32], backgroundColor: c.value.primary200, borderRadius: 4 }
    ]
}));
const stackedOptions = computed(() => ({
    maintainAspectRatio: false,
    plugins: { legend: legend.value, tooltip: { mode: 'index', intersect: false } },
    scales: axes({ x: { stacked: true }, y: { stacked: true } })
}));

const comboData = computed(() => ({
    labels: months.slice(0, 7),
    datasets: [
        { type: 'line', label: 'Target', data: [50, 52, 55, 60, 62, 66, 70], borderColor: ACCENTS.amber, borderWidth: 2, tension: 0.4, fill: false },
        { type: 'bar', label: 'Revenue', data: [44, 58, 51, 64, 59, 71, 78], backgroundColor: c.value.primary, borderRadius: 6 }
    ]
}));

const pieColors = computed(() => [c.value.primary, ACCENTS.sky, ACCENTS.amber, ACCENTS.emerald]);
const pieData = computed(() => ({
    labels: ['Desktop', 'Mobile', 'Tablet', 'Other'],
    datasets: [{ data: [540, 325, 202, 88], backgroundColor: pieColors.value, borderColor: c.value.surface, borderWidth: 2 }]
}));
const doughnutData = computed(() => ({
    labels: ['Paid', 'Pending', 'Overdue', 'Draft'],
    datasets: [{ data: [62, 18, 8, 12], backgroundColor: [c.value.primary, c.value.primary300, ACCENTS.rose, c.value.neutral], borderColor: c.value.surface, borderWidth: 2 }]
}));
const roundOptions = computed(() => ({ maintainAspectRatio: false, plugins: { legend: legend.value } }));
const doughnutOptions = computed(() => ({ maintainAspectRatio: false, cutout: '65%', plugins: { legend: legend.value } }));

const polarData = computed(() => ({
    labels: ['North', 'East', 'South', 'West', 'Online'],
    datasets: [
        {
            data: [11, 16, 7, 3, 14],
            backgroundColor: [alpha(c.value.primary, 0.7), alpha(ACCENTS.sky, 0.7), alpha(ACCENTS.amber, 0.7), alpha(ACCENTS.rose, 0.7), alpha(ACCENTS.emerald, 0.7)],
            borderWidth: 0
        }
    ]
}));
const polarOptions = computed(() => ({
    maintainAspectRatio: false,
    plugins: { legend: legend.value },
    scales: { r: { grid: { color: c.value.border }, ticks: { display: false }, angleLines: { color: c.value.border } } }
}));

const radarData = computed(() => ({
    labels: ['Speed', 'Design', 'Support', 'Price', 'Docs', 'Features'],
    datasets: [
        { label: 'Orbit', data: [90, 85, 78, 70, 88, 82], borderColor: c.value.primary, backgroundColor: alpha(c.value.primary, 0.2), pointBackgroundColor: c.value.primary },
        { label: 'Average', data: [65, 60, 70, 75, 55, 68], borderColor: ACCENTS.sky, backgroundColor: alpha(ACCENTS.sky, 0.15), pointBackgroundColor: ACCENTS.sky }
    ]
}));
const radarOptions = computed(() => ({
    maintainAspectRatio: false,
    plugins: { legend: legend.value },
    scales: {
        r: {
            grid: { color: c.value.border },
            angleLines: { color: c.value.border },
            pointLabels: { color: c.value.muted },
            ticks: { display: false },
            suggestedMin: 0,
            suggestedMax: 100
        }
    }
}));
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Charts</h1>
                <p>Chart.js charts that follow the theme’s colors and dark mode.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card xl-6">
                <div class="card-title">Line</div>
                <Chart type="line" :data="lineData" :options="lineOptions" class="chart" />
            </section>
            <section class="card xl-6">
                <div class="card-title">Bar</div>
                <Chart type="bar" :data="barData" :options="barOptions" class="chart" />
            </section>
            <section class="card xl-6">
                <div class="card-title">Stacked bar</div>
                <Chart type="bar" :data="stackedData" :options="stackedOptions" class="chart" />
            </section>
            <section class="card xl-6">
                <div class="card-title">Horizontal bar</div>
                <Chart type="bar" :data="barData" :options="hBarOptions" class="chart" />
            </section>
            <section class="card xl-4">
                <div class="card-title">Pie</div>
                <Chart type="pie" :data="pieData" :options="roundOptions" class="chart round" />
            </section>
            <section class="card xl-4">
                <div class="card-title">Doughnut</div>
                <Chart type="doughnut" :data="doughnutData" :options="doughnutOptions" class="chart round" />
            </section>
            <section class="card xl-4">
                <div class="card-title">Polar area</div>
                <Chart type="polarArea" :data="polarData" :options="polarOptions" class="chart round" />
            </section>
            <section class="card xl-6">
                <div class="card-title">Radar</div>
                <Chart type="radar" :data="radarData" :options="radarOptions" class="chart" />
            </section>
            <section class="card xl-6">
                <div class="card-title">Combo (bar + line)</div>
                <Chart type="bar" :data="comboData" :options="barOptions" class="chart" />
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.chart {
    height: 20rem;
}

.chart.round {
    height: 18rem;
}
</style>
