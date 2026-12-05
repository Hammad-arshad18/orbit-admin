<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Slider from 'primevue/slider';
import {
    OActivityFeed,
    OAvatar,
    OAvatarGroup,
    OBarList,
    OCalendarHeatmap,
    OCard,
    OCodeBlock,
    OCohortTable,
    OCreditCard,
    ODeltaBadge,
    OEmptyState,
    OFileDrop,
    OFunnel,
    OGauge,
    OKanban,
    OOrderTracker,
    OPageHeader,
    OProgressRing,
    ORoadmap,
    OSparkline,
    OStatCard,
    OStatusBadge,
    OStepper,
    OTreemap,
    OUserCell
} from '@/components/orbit';
import { activities, customers, products } from '@/data/mock';
import { cohorts, funnel, revenueByPlan, signupsByDay, TODAY } from '@/data/analytics';
import { roadmap, roadmapGroups } from '@/data/projects';

const team = customers.slice(0, 7).map((c) => c.name);
const bestSellers = [...products]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4)
    .map((p) => ({ label: p.name, value: p.sold, icon: p.icon }));

const ringValue = ref(64);
const searched = ref(false);

// Demo data for the advanced components
const gaugeValue = ref(72);
const demoColumns = [
    { key: 'todo', label: 'To do', color: '#94a3b8' },
    { key: 'doing', label: 'Doing', color: 'var(--p-primary-color)', limit: 2 },
    { key: 'done', label: 'Done', color: '#10b981' }
];
const demoCards = ref([
    { id: 1, status: 'todo', title: 'Write the release notes', tags: ['Docs'], priority: 'low', assignee: 'Amara Okafor', comments: 2 },
    { id: 2, status: 'todo', title: 'Record the product tour', tags: ['Marketing'], priority: 'medium', assignee: 'Lena Fischer', due: '2026-12-12' },
    { id: 3, status: 'doing', title: 'Billing settings redesign', tags: ['Design'], priority: 'high', assignee: 'Kenji Tanaka', progress: 60, attachments: 3 },
    { id: 4, status: 'doing', title: 'Rate limits for the public API', tags: ['Platform'], priority: 'high', assignee: 'Diego Mehta', due: '2026-12-04', progress: 35 },
    { id: 5, status: 'done', title: 'Customer interviews', tags: ['Research'], priority: 'medium', assignee: 'Priya Rossi', comments: 6 }
]);
let demoId = 100;
const addDemoCard = ({ column, title }) => demoCards.value.push({ id: demoId++, status: column, title, priority: 'medium' });
const demoRoadmap = roadmap.filter((r) => r.group !== 'launch' || r.milestone);
const money = (v) => '$' + (v / 1000).toFixed(1) + 'k';
const stepperStep = ref(1);
const stepperReached = ref(2);
const cardDemo = ref({ number: '4242 4242 4242 4242', name: 'Amara Okafor', expiry: '09 / 29', cvc: '314', flipped: false });
const trackerStage = ref(3);

/** One entry per component: what it is for, its props, and a usage sample. */
const docs = {
    OKanban: {
        group: 'Workflow',
        about: 'Board of cards in columns. Drag with a mouse or finger (hold briefly on touch), or with the keyboard: Space picks a card up, arrow keys move it, Space drops it, Esc cancels. Moves are announced to screen readers. Cards slide aside as you move, and a column over its limit turns amber. Try it here.',
        props: [
            ['v-model', 'Object[]', '—', 'Every card; a card’s column is its group-by field.'],
            ['columns', '{ key, label, color?, limit? }[]', '—', 'Columns in order. The last one counts as done.'],
            ['groupBy', 'String', "'status'", 'Card field that holds the column key.'],
            ['itemKey', 'String', "'id'", 'Card field with a unique id.'],
            ['addable', 'Boolean', 'false', 'A + button on each column for quick add.']
        ],
        slots: 'card (receives { item }; OKanbanCard is the default), column-actions, column-footer (receive { column }). Events: move { item, from, to, index }, open (click or Enter), add { column, title }',
        code: `<OKanban
    v-model="tasks"
    :columns="[
        { key: 'todo', label: 'To do' },
        { key: 'doing', label: 'Doing', limit: 3 },
        { key: 'done', label: 'Done', color: '#10b981' }
    ]"
    addable
    @add="({ column, title }) => tasks.push({ id: nextId++, status: column, title })"
    @open="openTask"
/>

<!-- Your own card, built on the default one -->
<OKanban v-model="tasks" :columns="columns">
    <template #card="{ item }">
        <OKanbanCard :item="item" />
        <small>{{ item.estimate }} pts</small>
    </template>
</OKanban>`
    },
    ORoadmap: {
        group: 'Workflow',
        about: 'Timeline of work grouped under headings. Bars run from start to end date and fill to their progress; diamonds mark milestones; a line marks today. A bar past its end date and not finished is striped. Names stay pinned while the timeline scrolls sideways.',
        props: [
            ['items', '{ id, label, start, end?, group?, progress?, owner?, color?, milestone? }[]', '—', 'Work items; dates as YYYY-MM-DD.'],
            ['groups', '{ key, label, color? }[]', 'from items', 'Order and color of the headings.'],
            ['from / to', 'String | Date', 'fits the items', 'Visible range.'],
            ['today', 'String | Date', 'now', 'Where the today line goes.'],
            ['dayWidth', 'Number', '11', 'Pixels per day before it scrolls.']
        ],
        slots: 'Events: select (item)',
        code: `<ORoadmap
    :items="[
        { id: 1, group: 'design', label: 'Research', start: '2026-10-19', end: '2026-11-06', progress: 100, owner: 'Diego Reyes' },
        { id: 2, group: 'build', label: 'SSO', start: '2026-11-09', end: '2026-12-11', progress: 92 },
        { id: 3, group: 'build', label: 'Code freeze', start: '2027-01-11', milestone: true }
    ]"
    :groups="[{ key: 'design', label: 'Design' }, { key: 'build', label: 'Engineering', color: '#0ea5e9' }]"
    today="2026-12-05"
/>`
    },
    OFileDrop: {
        group: 'Workflow',
        about: 'Upload area for dropping or browsing files, with progress for each one. Files of the wrong type or over the size limit are listed with the reason. Pass an upload function to send files to your server; without one, progress is simulated for demos.',
        props: [
            ['accept', 'String', "''", 'Same as the input attribute: "image/*,.pdf".'],
            ['multiple', 'Boolean', 'true', 'Allow several files at once.'],
            ['maxSize', 'Number', '25', 'Largest file, in MB.'],
            ['upload', '(file, onProgress) => Promise', 'null', 'Sends one file; call onProgress(0–100) as it goes.'],
            ['hint', 'String', "''", 'Replaces the list of accepted types.'],
            ['compact', 'Boolean', 'false', 'One row instead of a tall box.']
        ],
        slots: 'Events: uploaded (file), remove (file). Exposes browse() and clearDone().',
        code: `<OFileDrop
    accept="image/*,.pdf"
    :max-size="10"
    :upload="(file, onProgress) => api.upload(file, { onUploadProgress: (e) => onProgress((e.loaded / e.total) * 100) })"
    @uploaded="refreshFiles"
/>`
    },
    OStepper: {
        group: 'Workflow',
        about: 'Progress through a multi-step flow such as checkout or onboarding. Done steps show a check and can be clicked to go back to; steps already reached can be jumped to. In a narrow container it shows just the dots and names the current step underneath.',
        props: [
            ['v-model', 'Number', '0', 'Index of the current step.'],
            ['steps', '(String | { label, description? })[]', '—', 'Steps in order.'],
            ['reached', 'Number', 'current', 'Furthest step unlocked; lets people jump forward again after going back.'],
            ['readonly', 'Boolean', 'false', 'Show progress only, no clicking.']
        ],
        code: `<OStepper
    v-model="step"
    :reached="furthest"
    :steps="[
        { label: 'Information', description: 'Contact and address' },
        { label: 'Delivery' },
        { label: 'Payment' },
        { label: 'Review' }
    ]"
/>`
    },
    OOrderTracker: {
        group: 'Workflow',
        about: 'Shipment progress for an order: stages with dates, the carrier and a copyable tracking number, and the scan history with the latest update highlighted. Turns green when delivered and red, stopped where it was, when cancelled.',
        props: [
            ['current', 'Number', '0', 'Index of the latest stage reached.'],
            ['stages', '(String | { label, icon })[]', 'Placed → Delivered', 'The stages, in order.'],
            ['dates', 'String[]', '[]', 'A date under each stage, done or expected.'],
            ['eta', 'String', "''", 'Shown as “Arrives …” until delivered.'],
            ['carrier / tracking', 'String', "''", 'Courier name and tracking number.'],
            ['events', '{ title, place?, time }[]', '[]', 'Scan history, newest first.'],
            ['eventsShown', 'Number', '3', 'Updates shown before “Show all”.'],
            ['cancelled', 'Boolean', 'false', 'Mark the order as stopped.']
        ],
        slots: 'actions (top right)',
        code: `<OOrderTracker
    :current="3"
    eta="today by 8 pm"
    carrier="UPS Next Day Air"
    tracking="1Z999AA10123456784"
    :dates="['Nov 27', 'Nov 28', 'Nov 29', 'Dec 5', 'Dec 5']"
    :events="[
        { title: 'Out for delivery', place: 'San Francisco, CA', time: 'Dec 5, 07:02' },
        { title: 'Arrived at local facility', place: 'South San Francisco, CA', time: 'Dec 5, 03:48' }
    ]"
/>`
    },
    OCreditCard: {
        group: 'Workflow',
        about: 'Payment card preview that fills in as people type. It reads the network from the number, groups digits the way that network prints them, masks the middle, tilts toward the pointer and flips to show the security code. Formatting and checks live in src/utils/card.js (formatCardNumber, formatExpiry, luhn, validExpiry). It stores nothing.',
        props: [
            ['number', 'String', "''", 'Card number, formatted or not.'],
            ['name', 'String', "''", 'Name on the card.'],
            ['expiry', 'String', "''", 'MM / YY.'],
            ['cvc', 'String', "''", 'Security code, shown on the back.'],
            ['flipped', 'Boolean', 'false', 'Show the back, e.g. while the code field has focus.'],
            ['tilt', 'Boolean', 'true', 'Tilt toward the pointer (off with reduced motion).']
        ],
        code: `<OCreditCard
    :number="form.number"
    :name="form.name"
    :expiry="form.expiry"
    :cvc="form.cvc"
    :flipped="cvcFocused"
/>

import { formatCardNumber, luhn } from '@/utils/card';
form.number = formatCardNumber(input); // "4242 4242 4242 4242"
luhn(form.number); // true`
    },
    OFunnel: {
        group: 'Data and charts',
        about: 'Conversion funnel. Each step shows its count and its share of the first step; the band between bars is what dropped off, with the step-to-step rate on top. Hover a step to focus it. Screen readers get the same numbers as a table.',
        props: [
            ['stages', '{ label, value, hint? }[]', '—', 'Steps in order.'],
            ['format', 'Function', 'toLocaleString', 'Formats counts.'],
            ['height', 'Number', '220', 'Chart height in pixels.'],
            ['color', 'String', "''", 'Any CSS color; primary by default.']
        ],
        code: `<OFunnel :stages="[
    { label: 'Visited the site', value: 48210 },
    { label: 'Started signup', value: 12940 },
    { label: 'Created a workspace', value: 8120 },
    { label: 'Upgraded to paid', value: 1184 }
]" />`
    },
    OGauge: {
        group: 'Data and charts',
        about: 'One figure on an arc against its scale, with optional colored zones and a target marker. The value takes the color of the zone it falls in. Drag the slider to try it.',
        props: [
            ['value', 'Number', '—', 'The figure.'],
            ['min / max', 'Number', '0 / 100', 'Ends of the scale.'],
            ['target', 'Number', 'null', 'Draws a marker and a key under the gauge.'],
            ['zones', '{ to, color }[]', '[]', 'Colored bands, lowest first.'],
            ['prefix / suffix / precision', 'String / String / Number', "'' / '' / 0", 'How the figure is written.'],
            ['label', 'String', "''", 'Line under the figure.'],
            ['caption', 'String', "''", 'Note under the gauge.'],
            ['sweep', 'Number', '240', 'Arc length in degrees (180 for a half circle).'],
            ['color', 'String', "''", 'Fixed color instead of the zone color.']
        ],
        slots: 'default (replaces the caption row)',
        code: `<OGauge
    :value="64.8" :precision="1" suffix="%"
    :target="70" label="activated"
    :zones="[{ to: 50, color: '#f43f5e' }, { to: 70, color: '#f59e0b' }, { to: 100, color: '#10b981' }]"
/>
<OGauge :value="4.2" :max="5" :precision="1" :sweep="180" label="CSAT" />`
    },
    OCohortTable: {
        group: 'Data and charts',
        about: 'Retention matrix: one row per signup cohort, one column per period after it, shaded by how many stayed. Hovering a cell lights up its row and column. The first row is the size-weighted average of all cohorts.',
        props: [
            ['cohorts', '{ label, size, values: number[] }[]', '—', 'Percent retained per period, period 0 first.'],
            ['period', 'String', "'Month'", 'Column heading word.'],
            ['sizeLabel', 'String', "'Users'", 'Heading for the cohort size.'],
            ['average', 'Boolean', 'true', 'Show the average row.'],
            ['color', 'String', "''", 'Shade color; primary by default.']
        ],
        code: `<OCohortTable period="Week" :cohorts="[
    { label: 'Nov 3', size: 920, values: [100, 66.2, 54.8, 49.1] },
    { label: 'Nov 10', size: 1012, values: [100, 68.4, 56.0] },
    { label: 'Nov 17', size: 988, values: [100, 70.1] }
]" />`
    },
    OCalendarHeatmap: {
        group: 'Data and charts',
        about: 'A year of daily counts as a grid of days, one column per week, in five shades. Hover a day for its count. The grid stretches to fill its width.',
        props: [
            ['values', "{ 'YYYY-MM-DD': number }", '—', 'Count per day; missing days count as 0.'],
            ['end', 'String | Date', 'today', 'Last day shown.'],
            ['weeks', 'Number', '53', 'How many weeks back.'],
            ['unit', 'String', "'events'", 'Word after the number in tooltips.'],
            ['weekStart', 'Number', '1', '0 for Sunday, 1 for Monday.'],
            ['color', 'String', "''", 'Shade color; primary by default.']
        ],
        slots: 'summary (receives { total, busiest })',
        code: `<OCalendarHeatmap :values="signupsByDay" unit="signups" end="2026-12-05" />`
    },
    OTreemap: {
        group: 'Data and charts',
        about: 'Parts of a whole as tiles sized by value, laid out so tiles stay close to square. Bigger tiles show their value and share; small ones show the name, with the rest in the tooltip. Tiles are buttons.',
        props: [
            ['items', '{ label, value, color?, hint? }[]', '—', 'Parts; order doesn’t matter.'],
            ['height', 'Number', '280', 'Height in pixels; width fills the container.'],
            ['format', 'Function', 'toLocaleString', 'Formats values.'],
            ['gap', 'Number', '4', 'Space between tiles in pixels.']
        ],
        slots: 'Events: select (item)',
        code: `<OTreemap
    :items="[
        { label: 'Enterprise', value: 61200, hint: '38 accounts' },
        { label: 'Business', value: 42100 },
        { label: 'Pro', value: 28400 },
        { label: 'Starter', value: 6300 }
    ]"
    :format="money"
    :height="260"
    @select="openPlan"
/>`
    },
    OStatCard: {
        about: 'Headline figure with its label, a trend line and the change against the previous period. The figure counts up when it first appears. In a narrow column (under 15rem, such as two-up on a phone with the xs-6 grid class) it drops the icon and trend line and shrinks the figure.',
        props: [
            ['label', 'String', '—', 'What the figure measures.'],
            ['value', 'String | Number', '—', 'The figure, already formatted ("$98,420", "3.86%").'],
            ['icon', 'String', "''", 'PrimeIcons class shown beside the label.'],
            ['delta', 'Number', 'null', 'Change in percent; hides the footer when left out.'],
            ['compare', 'String', "''", 'What the change is measured against.'],
            ['trend', 'Number[]', 'null', 'Values for the trend line.'],
            ['invert', 'Boolean', 'false', 'A rise is bad (costs, churn): shows it in red.'],
            ['countUp', 'Boolean', 'true', 'Count the figure up on first view.']
        ],
        slots: 'badge, footer',
        code: `<OStatCard
    label="Revenue"
    value="$98,420"
    icon="pi pi-wallet"
    :delta="12.4"
    compare="vs previous 30 days"
    :trend="[12, 18, 14, 22, 19, 27, 31]"
/>`
    },
    OCard: {
        about: 'Section card with a header (title, subtitle, actions), a body and an optional footer. Use flush for tables and lists that run edge to edge.',
        props: [
            ['title', 'String', "''", 'Card heading.'],
            ['subtitle', 'String', "''", 'Line under the heading.'],
            ['flush', 'Boolean', 'false', 'No body padding.'],
            ['as', 'String', "'section'", 'Element to render.']
        ],
        slots: 'default, actions, footer, title, subtitle',
        code: `<OCard title="Team" subtitle="Who can edit this workspace">
    <template #actions>
        <Button label="Invite" icon="pi pi-user-plus" size="small" />
    </template>
    …
    <template #footer>7 members · 2 pending invites</template>
</OCard>`
    },
    OPageHeader: {
        about: 'Page title row: a heading, a line under it and actions on the right. It wraps under the title on narrow screens.',
        props: [
            ['title', 'String', '—', 'Page heading (h1).'],
            ['description', 'String', "''", 'Line under the heading.']
        ],
        slots: 'actions, title, description',
        code: `<OPageHeader title="Customers" description="Everyone who bought in the last 12 months.">
    <template #actions>
        <Button label="Add customer" icon="pi pi-plus" />
    </template>
</OPageHeader>`
    },
    ODeltaBadge: {
        about: 'Change against a previous period. Green means good, so set invert where a rise is bad.',
        props: [
            ['value', 'Number', '—', 'The change; its sign sets the arrow.'],
            ['suffix', 'String', "'%'", 'Unit after the number.'],
            ['precision', 'Number', 'null', 'Fixed decimals.'],
            ['invert', 'Boolean', 'false', 'Treat a rise as bad.']
        ],
        code: `<ODeltaBadge :value="12.4" />
<ODeltaBadge :value="-3.2" />
<ODeltaBadge :value="8" invert />   <!-- costs went up: red -->
<ODeltaBadge :value="0" />`
    },
    OSparkline: {
        about: 'Small trend line drawn in plain SVG, with no chart library. It takes the primary color unless you pass one.',
        props: [
            ['values', 'Number[]', '—', 'Points, oldest first.'],
            ['color', 'String', "''", 'Any CSS color; primary by default.'],
            ['fill', 'Boolean', 'true', 'Soft gradient under the line.'],
            ['width / height', 'Number', '120 / 40', 'Size in pixels.'],
            ['label', 'String', "''", 'Description for screen readers.']
        ],
        code: `<OSparkline :values="[4, 6, 5, 8, 7, 11, 10, 14]" label="Signups rising" />
<OSparkline :values="[9, 8, 8, 6, 7, 5, 4]" color="#f43f5e" :fill="false" />`
    },
    OProgressRing: {
        about: 'Circular progress toward a goal. Shows the percentage inside unless you put something else in the slot.',
        props: [
            ['value', 'Number', '—', 'Progress so far.'],
            ['max', 'Number', '100', 'The goal.'],
            ['size', 'Number', '64', 'Diameter in pixels.'],
            ['stroke', 'Number', '5', 'Ring thickness in pixels.'],
            ['color', 'String', "''", 'Any CSS color; primary by default.'],
            ['label', 'String', "''", 'Description for screen readers.']
        ],
        slots: 'default (centre label)',
        code: `<OProgressRing :value="78" label="Revenue goal" />
<OProgressRing :value="958" :max="1500" :size="88" :stroke="8">
    <strong>958</strong>
</OProgressRing>`
    },
    OAvatar: {
        about: "A person's photo, or their initials on a color that stays the same for the same name. Falls back to initials if the photo fails to load.",
        props: [
            ['name', 'String', '—', 'Full name; gives initials, color and tooltip.'],
            ['src', 'String', "''", 'Photo URL.'],
            ['size', "'sm' | 'md' | 'lg' | 'xl'", "'md'", 'Size.'],
            ['square', 'Boolean', 'false', 'Rounded square instead of a circle.'],
            ['status', "'online' | 'away' | 'busy' | 'offline'", "''", 'Presence dot.']
        ],
        code: `<OAvatar name="Amara Okafor" size="lg" status="online" />
<OAvatarGroup :names="team" :max="4" />
<OUserCell name="Kenji Tanaka" subtitle="kenji@northwind.co" />`
    },
    OStatusBadge: {
        about: 'Status with a colored dot. Common statuses (Active, Shipped, Pending, Cancelled…) pick their color on their own; pass severity for anything else.',
        props: [
            ['status', 'String', '—', 'Text to show.'],
            ['severity', "'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'primary'", "''", 'Overrides the automatic color.'],
            ['pulse', 'Boolean', 'false', 'Pulsing dot for live states.']
        ],
        code: `<OStatusBadge status="Delivered" />
<OStatusBadge status="Processing" />
<OStatusBadge status="Live" severity="success" pulse />`
    },
    OBarList: {
        about: 'Ranked list with a bar under each row, scaled to the largest value: top products, pages, countries.',
        props: [
            ['items', '{ label, value, icon?, hint? }[]', '—', 'Rows, in the order to show.'],
            ['format', 'Function', 'toLocaleString', 'Formats each value.'],
            ['max', 'Number', 'largest value', 'Value that fills a bar.'],
            ['limit', 'Number', 'null', 'Show only the first rows.']
        ],
        code: `<OBarList :items="[
    { label: 'Ember Mug', value: 1907, icon: 'pi pi-heart' },
    { label: 'Nimbus Headphones', value: 1856, icon: 'pi pi-headphones' }
]" />`
    },
    OActivityFeed: {
        about: 'Recent events joined by a thin line. Tones: primary, green, amber, rose, sky, neutral.',
        props: [
            ['items', '{ icon, title, text?, time?, tone? }[]', '—', 'Events, newest first.'],
            ['connected', 'Boolean', 'true', 'Line between events.']
        ],
        slots: 'item (custom row body, receives { item })',
        code: `<OActivityFeed :items="[
    { icon: 'pi pi-shopping-cart', tone: 'primary', title: 'New order #ORB-48210', text: 'Amara bought 2 items', time: '4 min ago' },
    { icon: 'pi pi-user-plus', tone: 'green', title: 'New customer', time: '32 min ago' }
]" />`
    },
    OEmptyState: {
        about: 'Shown when there is nothing yet or a search found nothing. Say what is missing and offer the next step.',
        props: [
            ['title', 'String', '—', 'What is missing.'],
            ['description', 'String', "''", 'Why, and what will fill it.'],
            ['icon', 'String', "'pi pi-inbox'", 'PrimeIcons class.'],
            ['compact', 'Boolean', 'false', 'Less padding, for cards and panels.']
        ],
        slots: 'default (actions)',
        code: `<OEmptyState
    icon="pi pi-search"
    title="No customers match “zeta”"
    description="Check the spelling or search by email instead."
>
    <Button label="Clear search" outlined />
</OEmptyState>`
    },
    OCodeBlock: {
        about: 'Code sample with a copy button and an optional file name.',
        props: [
            ['code', 'String', '—', 'The code; leading and trailing blank lines are trimmed.'],
            ['label', 'String', "''", 'File name or language shown in the bar.'],
            ['copyable', 'Boolean', 'true', 'Show the copy button.']
        ],
        code: `<OCodeBlock :code="snippet" label="main.js" />`
    }
};

const sections = Object.keys(docs);
const groupOf = (name) => docs[name].group || 'Basics';
const navGroups = computed(() =>
    ['Workflow', 'Data and charts', 'Basics'].map((g) => ({ label: g, items: navItems.value.filter((n) => groupOf(n.name) === g) }))
);
const view = ref('Preview');

const install = `// Already set up in src/main.js: every component works in any template
import OrbitComponents from '@/components/orbit';
app.use(OrbitComponents);

// Or import only what a page needs
import { OStatCard, OCard } from '@/components/orbit';`;

const slug = (name) => name.replace(/^O/, '').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
const navItems = computed(() => sections.map((s) => ({ name: s, id: slug(s) })));
</script>

<template>
    <div class="ocomp">
        <OPageHeader title="Orbit components" description="Building blocks for admin screens. They follow every theme setting: color, surface, preset, dark mode, background and density.">
            <template #actions>
                <SelectButton v-model="view" :options="['Preview', 'Code']" :allow-empty="false" aria-label="Show preview or code" />
            </template>
        </OPageHeader>

        <div class="ocomp-layout">
            <nav class="ocomp-nav" aria-label="Components">
                <template v-for="g in navGroups" :key="g.label">
                    <span class="ocomp-nav-group">{{ g.label }}</span>
                    <a v-for="n in g.items" :key="n.id" :href="`#${n.id}`" class="ocomp-nav-link">{{ n.name }}</a>
                </template>
            </nav>

            <div class="ocomp-main">
                <OCard title="Using the components" subtitle="Registered app-wide, and importable one by one">
                    <OCodeBlock :code="install" label="src/main.js" />
                </OCard>

                <OCard v-for="name in sections" :id="slug(name)" :key="name" class="ocomp-section">
                    <template #title>
                        <h2 class="card-title ocomp-name">&lt;{{ name }}&gt;</h2>
                    </template>
                    <template #subtitle>{{ docs[name].about }}</template>

                    <div v-show="view === 'Preview'" class="ocomp-demo">
                        <!-- Kanban -->
                        <OKanban v-if="name === 'OKanban'" v-model="demoCards" :columns="demoColumns" addable @add="addDemoCard" />

                        <!-- Roadmap -->
                        <ORoadmap v-else-if="name === 'ORoadmap'" :items="demoRoadmap" :groups="roadmapGroups" :today="TODAY" :day-width="8" />

                        <!-- File drop -->
                        <div v-else-if="name === 'OFileDrop'" class="demo-grid demo-2">
                            <OFileDrop accept="image/*,.pdf" :max-size="10" />
                            <OFileDrop compact :max-size="50" />
                        </div>

                        <!-- Stepper -->
                        <div v-else-if="name === 'OStepper'" class="demo-stack">
                            <OStepper v-model="stepperStep" :reached="stepperReached" :steps="[{ label: 'Information', description: 'Contact and address' }, { label: 'Delivery', description: 'Speed and gifting' }, { label: 'Payment', description: 'Card or wallet' }, { label: 'Review', description: 'Check and pay' }]" />
                            <div class="demo-row">
                                <Button label="Back" icon="pi pi-arrow-left" outlined size="small" :disabled="stepperStep === 0" @click="stepperStep--" />
                                <Button label="Next" icon="pi pi-arrow-right" icon-pos="right" size="small" :disabled="stepperStep === 3" @click="(stepperStep++, (stepperReached = Math.max(stepperReached, stepperStep)))" />
                            </div>
                        </div>

                        <!-- Order tracker -->
                        <div v-else-if="name === 'OOrderTracker'" class="demo-stack">
                            <OOrderTracker
                                :current="trackerStage"
                                eta="today by 8 pm"
                                carrier="UPS Next Day Air"
                                tracking="1Z999AA10123456784"
                                :dates="['Nov 27', 'Nov 28', 'Nov 29', 'Dec 5', 'Dec 5']"
                                :events="[
                                    { title: 'Out for delivery', place: 'San Francisco, CA', time: 'Dec 5, 07:02' },
                                    { title: 'Arrived at local facility', place: 'South San Francisco, CA', time: 'Dec 5, 03:48' },
                                    { title: 'Departed facility', place: 'Louisville, KY', time: 'Dec 4, 22:15' },
                                    { title: 'Shipped', place: 'Newark, NJ', time: 'Nov 29, 18:20' }
                                ]"
                            />
                            <div class="demo-row">
                                <span class="muted">Stage</span>
                                <Slider v-model="trackerStage" :min="0" :max="4" class="demo-slider" aria-label="Stage" />
                            </div>
                        </div>

                        <!-- Credit card -->
                        <div v-else-if="name === 'OCreditCard'" class="demo-card">
                            <OCreditCard v-bind="cardDemo" />
                            <div class="demo-stack">
                                <Button :label="cardDemo.flipped ? 'Show the front' : 'Show the back'" icon="pi pi-sync" outlined size="small" @click="cardDemo.flipped = !cardDemo.flipped" />
                                <Button label="Try an Amex number" text size="small" @click="cardDemo.number = '3782 822463 10005'" />
                                <span class="muted">Move the pointer over the card.</span>
                            </div>
                        </div>

                        <!-- Funnel -->
                        <OFunnel v-else-if="name === 'OFunnel'" :stages="funnel" :height="180" />

                        <!-- Gauge -->
                        <div v-else-if="name === 'OGauge'" class="demo-gauges">
                            <div class="demo-gauge">
                                <OGauge
                                    :value="gaugeValue"
                                    suffix="%"
                                    :target="80"
                                    label="quota reached"
                                    :zones="[
                                        { to: 50, color: '#f43f5e' },
                                        { to: 80, color: '#f59e0b' },
                                        { to: 100, color: '#10b981' }
                                    ]"
                                />
                                <Slider v-model="gaugeValue" class="demo-slider" aria-label="Gauge value" />
                            </div>
                            <OGauge :value="4.2" :max="5" :precision="1" :sweep="180" label="Customer satisfaction" caption="From 1,482 ratings" />
                            <OGauge :value="99.94" :min="99" :max="100" :precision="2" suffix="%" color="#0ea5e9" label="Uptime, 30 days" caption="Goal 99.9%" />
                        </div>

                        <!-- Cohorts -->
                        <OCohortTable v-else-if="name === 'OCohortTable'" :cohorts="cohorts" />

                        <!-- Heatmap -->
                        <OCalendarHeatmap v-else-if="name === 'OCalendarHeatmap'" :values="signupsByDay" :end="TODAY" unit="signups" />

                        <!-- Treemap -->
                        <OTreemap v-else-if="name === 'OTreemap'" :items="revenueByPlan" :format="money" :height="260" />

                        <!-- Stat card -->
                        <div v-else-if="name === 'OStatCard'" class="demo-grid demo-3">
                            <OStatCard label="Revenue" value="$98,420" icon="pi pi-wallet" :delta="12.4" compare="vs previous 30 days" :trend="[12, 18, 14, 22, 19, 27, 31]" />
                            <OStatCard label="Refund rate" value="1.8%" icon="pi pi-replay" :delta="0.4" invert compare="vs previous 30 days" :trend="[1.2, 1.3, 1.5, 1.4, 1.6, 1.8]" />
                            <OStatCard label="Open tickets" value="23" icon="pi pi-inbox" :delta="-18" invert compare="vs last week" :trend="[40, 36, 33, 30, 28, 23]">
                                <template #badge><OStatusBadge status="On track" severity="success" /></template>
                            </OStatCard>
                        </div>

                        <!-- Card -->
                        <div v-else-if="name === 'OCard'" class="demo-grid demo-2">
                            <OCard title="Team" subtitle="Who can edit this workspace">
                                <template #actions><Button label="Invite" icon="pi pi-user-plus" size="small" /></template>
                                <div class="demo-stack">
                                    <OUserCell v-for="p in team.slice(0, 3)" :key="p" :name="p" :subtitle="`${p.split(' ')[0].toLowerCase()}@northwind.co`" />
                                </div>
                                <template #footer>
                                    <span>7 members, 2 invites pending</span>
                                    <Button label="Manage" text size="small" />
                                </template>
                            </OCard>
                            <OCard title="Storage" subtitle="18.4 GB of 25 GB used">
                                <div class="demo-center"><OProgressRing :value="74" :size="96" :stroke="8" label="Storage used" /></div>
                            </OCard>
                        </div>

                        <!-- Page header -->
                        <div v-else-if="name === 'OPageHeader'" class="demo-surface">
                            <OPageHeader title="Customers" description="Everyone who bought in the last 12 months.">
                                <template #actions>
                                    <Button label="Export" icon="pi pi-download" outlined />
                                    <Button label="Add customer" icon="pi pi-plus" />
                                </template>
                            </OPageHeader>
                        </div>

                        <!-- Delta -->
                        <div v-else-if="name === 'ODeltaBadge'" class="demo-row">
                            <ODeltaBadge :value="12.4" />
                            <ODeltaBadge :value="-3.2" />
                            <ODeltaBadge :value="8" invert />
                            <ODeltaBadge :value="0" />
                            <ODeltaBadge :value="1240" suffix=" pts" />
                        </div>

                        <!-- Sparkline -->
                        <div v-else-if="name === 'OSparkline'" class="demo-row demo-spread">
                            <div class="demo-labelled"><OSparkline :values="[4, 6, 5, 8, 7, 11, 10, 14]" label="Signups rising" /><span class="muted">Signups</span></div>
                            <div class="demo-labelled"><OSparkline :values="[9, 8, 8, 6, 7, 5, 4]" color="#f43f5e" :fill="false" label="Churn falling" /><span class="muted">Churn</span></div>
                            <div class="demo-labelled"><OSparkline :values="[3, 5, 4, 6, 5, 7, 6, 8, 7, 9]" color="#0ea5e9" :width="180" :height="48" /><span class="muted">Sessions</span></div>
                        </div>

                        <!-- Ring -->
                        <div v-else-if="name === 'OProgressRing'" class="demo-row demo-spread">
                            <OProgressRing :value="ringValue" label="Goal progress" />
                            <OProgressRing :value="958" :max="1500" :size="88" :stroke="8" label="New customers"><strong>958</strong></OProgressRing>
                            <OProgressRing :value="91" :size="56" :stroke="4" color="#10b981" />
                            <div class="demo-row">
                                <Button icon="pi pi-minus" outlined rounded size="small" aria-label="Decrease" @click="ringValue = Math.max(0, ringValue - 12)" />
                                <Button icon="pi pi-plus" outlined rounded size="small" aria-label="Increase" @click="ringValue = Math.min(100, ringValue + 12)" />
                            </div>
                        </div>

                        <!-- Avatars -->
                        <div v-else-if="name === 'OAvatar'" class="demo-stack">
                            <div class="demo-row">
                                <OAvatar name="Amara Okafor" size="sm" />
                                <OAvatar name="Kenji Tanaka" />
                                <OAvatar name="Lena Fischer" size="lg" status="online" />
                                <OAvatar name="Diego Mehta" size="xl" status="away" />
                                <OAvatar name="Priya Rossi" size="lg" square status="busy" />
                            </div>
                            <div class="demo-row demo-spread">
                                <OAvatarGroup :names="team" :max="4" />
                                <OUserCell name="Kenji Tanaka" subtitle="kenji@northwind.co" status="online" />
                            </div>
                        </div>

                        <!-- Status -->
                        <div v-else-if="name === 'OStatusBadge'" class="demo-row">
                            <OStatusBadge status="Delivered" />
                            <OStatusBadge status="Shipped" />
                            <OStatusBadge status="Processing" />
                            <OStatusBadge status="Cancelled" />
                            <OStatusBadge status="Inactive" />
                            <OStatusBadge status="Live" severity="success" pulse />
                        </div>

                        <!-- Bar list -->
                        <div v-else-if="name === 'OBarList'" class="demo-narrow">
                            <OBarList :items="bestSellers" />
                        </div>

                        <!-- Activity -->
                        <div v-else-if="name === 'OActivityFeed'" class="demo-narrow">
                            <OActivityFeed :items="activities.slice(0, 4)" />
                        </div>

                        <!-- Empty state -->
                        <div v-else-if="name === 'OEmptyState'" class="demo-surface">
                            <OEmptyState v-if="!searched" icon="pi pi-search" title="No customers match “zeta”" description="Check the spelling or search by email instead.">
                                <Button label="Clear search" outlined @click="searched = true" />
                            </OEmptyState>
                            <OEmptyState v-else icon="pi pi-users" title="No customers yet" description="Customers appear here after their first order.">
                                <Button label="Add customer" icon="pi pi-plus" @click="searched = false" />
                            </OEmptyState>
                        </div>

                        <!-- Code -->
                        <div v-else-if="name === 'OCodeBlock'">
                            <OCodeBlock :code="docs.OCodeBlock.code" label="Example.vue" />
                        </div>
                    </div>

                    <div v-show="view === 'Code'">
                        <OCodeBlock :code="docs[name].code" label="Usage" />
                    </div>

                    <details class="ocomp-props">
                        <summary>Props<template v-if="docs[name].slots"> and slots</template></summary>
                        <div class="props-table" role="table" :aria-label="`${name} props`">
                            <div class="props-row props-head" role="row">
                                <span role="columnheader">Prop</span>
                                <span role="columnheader">Type</span>
                                <span role="columnheader">Default</span>
                                <span role="columnheader">Description</span>
                            </div>
                            <div v-for="[prop, type, def, desc] in docs[name].props" :key="prop" class="props-row" role="row">
                                <code role="cell">{{ prop }}</code>
                                <span role="cell" class="props-type">{{ type }}</span>
                                <code role="cell" class="props-default">{{ def }}</code>
                                <span role="cell" class="muted">{{ desc }}</span>
                            </div>
                        </div>
                        <p v-if="docs[name].slots" class="props-slots"><strong>Slots:</strong> {{ docs[name].slots }}</p>
                    </details>
                </OCard>
            </div>
        </div>
    </div>
</template>

<style scoped>
.ocomp-layout {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 1.5rem;
    align-items: start;
}

.ocomp-nav {
    position: sticky;
    top: calc(var(--topbar-h) + var(--inset) * 2 + 1rem);
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    font-size: 0.875rem;
}

.ocomp-nav-group {
    padding: 0.9rem 0.75rem 0.3rem;
    font-size: 0.72rem;
    font-weight: 650;
    color: var(--app-muted);
}

.ocomp-nav-group:first-child {
    padding-top: 0;
}

.ocomp-nav-link {
    padding: 0.4rem 0.75rem;
    border-radius: var(--radius-sm);
    color: var(--app-muted);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.82rem;
}

.ocomp-nav-link:hover {
    color: var(--app-text);
    background: var(--app-hover);
}

.ocomp-main {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
}

.ocomp-section {
    scroll-margin-top: calc(var(--topbar-h) + var(--inset) * 2 + 1rem);
}

.ocomp-name {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-stretch: normal;
    letter-spacing: 0;
    font-size: 1rem;
}

.ocomp-section :deep(.card-subtitle) {
    max-width: 70ch;
}

/* The demo sits in a well so cards inside it read as cards */
.ocomp-demo {
    padding: 1.5rem;
    border-radius: var(--radius-sm);
    background: var(--app-bg);
    border: 1px solid var(--app-border);
}

.demo-grid {
    display: grid;
    gap: 1rem;
}

.demo-3 {
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
}

.demo-2 {
    grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
}

.demo-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.demo-spread {
    gap: 2rem;
}

.demo-stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.demo-center {
    display: grid;
    place-items: center;
    padding: 0.5rem 0;
}

.demo-labelled {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    font-size: 0.82rem;
}

.demo-gauges {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
    gap: 2rem;
    align-items: start;
}

.demo-gauge {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

.demo-slider {
    width: min(14rem, 100%);
}

.demo-card {
    display: grid;
    grid-template-columns: minmax(0, 20rem) auto;
    gap: 2rem;
    align-items: center;
}

.demo-card .demo-stack {
    align-items: flex-start;
    gap: 0.5rem;
}

@media (max-width: 640px) {
    .demo-card {
        grid-template-columns: minmax(0, 1fr);
    }
}

.demo-narrow {
    max-width: 28rem;
}

.demo-surface :deep(.page-header) {
    margin-bottom: 0;
}

.ocomp-props {
    margin-top: 1rem;
}

.ocomp-props summary {
    cursor: pointer;
    font-weight: 600;
    font-size: 0.875rem;
    color: var(--app-primary-text);
    width: fit-content;
}

.props-table {
    margin-top: 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    overflow-x: auto;
    font-size: 0.85rem;
}

.props-row {
    display: grid;
    grid-template-columns: minmax(7rem, 1fr) minmax(8rem, 1.4fr) minmax(6rem, 0.9fr) minmax(12rem, 2.4fr);
    gap: 1rem;
    padding: 0.6rem 0.9rem;
    border-top: 1px solid var(--app-border);
    min-width: 40rem;
}

.props-head {
    border-top: 0;
    background: var(--app-bg);
    font-weight: 600;
    color: var(--app-muted);
}

.props-row code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.8rem;
    justify-self: start;
}

.props-row code:first-child {
    color: var(--app-primary-text);
}

.props-type {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.78rem;
    color: var(--app-muted);
}

.props-default {
    color: var(--app-muted);
}

.props-slots {
    margin-top: 0.75rem;
    font-size: 0.85rem;
    color: var(--app-muted);
}

@media (max-width: 1199px) {
    .ocomp-layout {
        grid-template-columns: minmax(0, 1fr);
    }

    .ocomp-nav {
        position: static;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 0.25rem;
    }

    .ocomp-nav-group {
        width: 100%;
        padding: 0.5rem 0.75rem 0;
    }
}
</style>
