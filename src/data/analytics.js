// Product analytics demo data. Generated from a fixed seed so every visit shows the same numbers.

function rng(seed) {
    let s = seed;
    return () => {
        s = (s * 1664525 + 1013904223) % 4294967296;
        return s / 4294967296;
    };
}

export const TODAY = '2026-12-05';

/** Weekly active users, the last 26 weeks and the 26 before that. */
const r1 = rng(7);
export const weeklyActive = Array.from({ length: 26 }, (_, i) => Math.round(12400 + i * 230 + Math.sin(i / 2.2) * 620 + r1() * 520));
export const weeklyActivePrev = Array.from({ length: 26 }, (_, i) => Math.round(10100 + i * 150 + Math.sin(i / 2.6 + 1) * 540 + r1() * 480));
export const weekLabels = Array.from({ length: 26 }, (_, i) => {
    const d = new Date(`${TODAY}T12:00`);
    d.setDate(d.getDate() - (25 - i) * 7);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
});

export const funnel = [
    { label: 'Visited the site', value: 48210 },
    { label: 'Started signup', value: 12940 },
    { label: 'Created a workspace', value: 8120 },
    { label: 'Invited a teammate', value: 4310 },
    { label: 'Upgraded to paid', value: 1184 }
];

/** Monthly recurring revenue by plan. */
export const revenueByPlan = [
    { label: 'Enterprise', value: 61200, hint: '38 accounts' },
    { label: 'Business', value: 42100, hint: '214 accounts' },
    { label: 'Pro', value: 28400, hint: '611 accounts' },
    { label: 'Team', value: 16900, hint: '402 accounts' },
    { label: 'Starter', value: 6300, hint: '1,050 accounts' },
    { label: 'Add-ons', value: 4800 },
    { label: 'Services', value: 2600 }
];

/** Share of each monthly signup cohort still active N months later. */
const r2 = rng(42);
const cohortMonths = ['Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026'];
export const cohorts = cohortMonths.map((label, i) => {
    const periods = cohortMonths.length - i;
    const lift = i * 1.6; // newer cohorts retain a little better
    const values = [100];
    for (let p = 1; p < periods; p++) {
        const prev = values[p - 1];
        const drop = p === 1 ? 34 - lift - r2() * 4 : 9 - p * 0.9 + r2() * 3 - lift / 4;
        values.push(Math.max(8, +(prev - drop).toFixed(1)));
    }
    return { label, size: Math.round(820 + i * 96 + r2() * 140), values };
});

export const featureAdoption = [
    { label: 'Dashboards', value: 92, icon: 'pi pi-chart-bar' },
    { label: 'Shared reports', value: 71, icon: 'pi pi-share-alt' },
    { label: 'Alerts', value: 58, icon: 'pi pi-bell' },
    { label: 'API access', value: 34, icon: 'pi pi-code' },
    { label: 'SSO', value: 21, icon: 'pi pi-lock' }
];

/** Daily signups for the last year: weekday rhythm, a slow rise and a few launch spikes. */
const r3 = rng(99);
export const signupsByDay = (() => {
    const out = {};
    const end = new Date(`${TODAY}T12:00`);
    for (let i = 0; i < 371; i++) {
        const d = new Date(end);
        d.setDate(end.getDate() - i);
        const weekend = d.getDay() === 0 || d.getDay() === 6;
        const trend = 1 + (371 - i) / 371;
        const spike = [12, 96, 180, 250, 301].some((s) => Math.abs(i - s) < 3) ? 2.6 : 1;
        const base = (weekend ? 6 : 22) * trend * spike;
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        out[key] = r3() < 0.06 ? 0 : Math.round(base * (0.55 + r3() * 0.9));
    }
    return out;
})();
