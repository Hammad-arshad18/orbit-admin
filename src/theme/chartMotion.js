import { reducedMotion } from '@/composables/useMotion';

/**
 * Chart.js motion for the whole app, set once on Chart.defaults:
 *  - bars grow from the baseline in sequence, lines rise left to right,
 *    doughnuts and polar charts sweep around;
 *  - only a chart's first draw animates. PrimeVue's <Chart> rebuilds the chart
 *    on the same canvas when its data or options change (theme colors, filters),
 *    and those rebuilds redraw instantly instead of replaying the intro.
 *
 * Loaded lazily so Chart.js stays out of the main bundle; it shares the module
 * PrimeVue imports, and this import starts first, so the defaults are in place
 * before any chart is created.
 */
import('chart.js').then(({ Chart }) => {
    const ROUND = ['doughnut', 'pie', 'polarArea'];

    Chart.register({
        id: 'orbitIntro',
        beforeInit(chart) {
            const canvas = chart.canvas;
            chart.$orbitIntro = !canvas.__orbitDrawn && !reducedMotion();
            canvas.__orbitDrawn = true;
        }
    });

    // Glow: each line casts a soft light in its own color onto the glass
    const solid = (c) => (typeof c === 'string' ? c : Array.isArray(c) && typeof c[0] === 'string' ? c[0] : null);
    const glowColor = (color, a) => {
        if (/^#[\da-f]{6}$/i.test(color)) color = `rgb(${[1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join(',')})`;
        if (!color.startsWith('rgb')) return null;
        const m = color.match(/[\d.]+/g);
        if (!m || m.length < 3) return null;
        const own = m.length > 3 ? Number(m[3]) : 1;
        // Faint series (comparison bars, tracks) stay flat
        return own < 0.5 ? null : `rgba(${m[0]}, ${m[1]}, ${m[2]}, ${a})`;
    };
    Chart.register({
        id: 'orbitGlow',
        beforeDatasetDraw(chart, { index, meta }) {
            const ds = chart.data.datasets[index];
            const { ctx } = chart;
            ctx.save();
            // Lines only: filled shapes (bars, slices) stay flat and crisp
            if (meta.type !== 'line' && meta.type !== 'radar') return;
            const shadow = glowColor(solid(ds.borderColor) || '', 0.3);
            if (!shadow) return;
            ctx.shadowColor = shadow;
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
        },
        afterDatasetDraw(chart) {
            chart.ctx.restore();
        }
    });

    const intro = (ctx) => !!ctx.chart?.$orbitIntro;

    Chart.defaults.animation.easing = 'easeOutQuart';
    Chart.defaults.animation.duration = (ctx) => (intro(ctx) ? 900 : 0);
    Chart.defaults.animation.delay = (ctx) => {
        if (!intro(ctx) || ctx.type !== 'data' || ctx.mode !== 'default') return 0;
        if (ROUND.includes(ctx.chart.config.type)) return 0;
        const points = ctx.chart.data.labels?.length || 12;
        // Spread the whole sequence over about 450ms whatever the number of points
        return Math.round((ctx.dataIndex * 450) / points) + ctx.datasetIndex * 90;
    };
});
