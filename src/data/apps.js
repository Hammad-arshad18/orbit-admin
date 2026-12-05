import { reactive } from 'vue';

/* ---------------- CMS ---------------- */

export const articles = [
    {
        id: 1,
        title: 'Designing calm dashboards: less chrome, more signal',
        excerpt: 'How we trimmed our analytics screens down to the numbers teams actually act on, and what we learned removing 40% of our widgets.',
        category: 'Design',
        author: 'Priya Mehta',
        date: 'Dec 2, 2026',
        read: 7,
        status: 'Published',
        views: 12840,
        hue: 262,
        tags: ['dashboards', 'ux', 'data']
    },
    {
        id: 2,
        title: 'Shipping weekly without breaking the build',
        excerpt: 'A practical release checklist for small teams: feature flags, preview deploys and the two tests we never skip.',
        category: 'Engineering',
        author: 'Kenji Tanaka',
        date: 'Nov 28, 2026',
        read: 9,
        status: 'Published',
        views: 9310,
        hue: 190,
        tags: ['release', 'ci', 'testing']
    },
    {
        id: 3,
        title: 'What our support inbox taught us about onboarding',
        excerpt: 'We tagged 3,000 tickets by first-week confusion. Three fixes cut “how do I…” questions in half.',
        category: 'Product',
        author: 'Leila Haddad',
        date: 'Nov 21, 2026',
        read: 6,
        status: 'Published',
        views: 7022,
        hue: 152,
        tags: ['onboarding', 'support']
    },
    {
        id: 4,
        title: 'A field guide to pricing pages that convert',
        excerpt: 'Anchors, defaults and honest comparison tables: the experiments behind our latest pricing refresh.',
        category: 'Growth',
        author: 'Diego Reyes',
        date: 'Nov 14, 2026',
        read: 8,
        status: 'Draft',
        views: 0,
        hue: 28,
        tags: ['pricing', 'growth']
    },
    {
        id: 5,
        title: 'Remote rituals that actually stick',
        excerpt: 'Async standups, demo Fridays and the one meeting we refuse to cancel.',
        category: 'Culture',
        author: 'Freya Larsen',
        date: 'Nov 7, 2026',
        read: 5,
        status: 'Scheduled',
        views: 0,
        hue: 330,
        tags: ['remote', 'team']
    },
    {
        id: 6,
        title: 'Color systems that survive dark mode',
        excerpt: 'Token naming, contrast checks and why every color needs a job description before it gets a hex code.',
        category: 'Design',
        author: 'Priya Mehta',
        date: 'Oct 30, 2026',
        read: 11,
        status: 'Published',
        views: 15420,
        hue: 230,
        tags: ['design-systems', 'color', 'accessibility']
    }
];

export const comments = [
    { name: 'Omar Ali', time: '2 h ago', text: 'The section on removing vanity metrics hit home. We did the same last quarter and nobody missed them.' },
    { name: 'Chloe Moreau', time: '5 h ago', text: 'Would love a follow-up on how you decided which charts stay. Did you use usage data or interviews?' },
    { name: 'Hugo Fischer', time: 'Yesterday', text: 'Sharing this with our whole design team. Great read.' }
];

/* ---------------- Chat ---------------- */

export const chatContacts = [
    { id: 1, name: 'Priya Mehta', role: 'Head of Operations', online: true, unread: 2 },
    { id: 2, name: 'Kenji Tanaka', role: 'Engineering lead', online: true, unread: 0 },
    { id: 3, name: 'Design team', role: '6 members', online: false, unread: 5, group: true },
    { id: 4, name: 'Leila Haddad', role: 'Customer success', online: false, unread: 0 },
    { id: 5, name: 'Diego Reyes', role: 'Growth', online: true, unread: 0 },
    { id: 6, name: 'Freya Larsen', role: 'People ops', online: false, unread: 0 },
    { id: 7, name: 'Arjun Patel', role: 'Finance', online: false, unread: 0 }
];

export const chatThreads = reactive({
    1: [
        { from: 'them', text: 'Morning! Did you get a chance to look at the Q4 numbers?', time: '09:02' },
        { from: 'me', text: 'Yes, revenue is tracking 8% above plan. Retention is the one to watch.', time: '09:05' },
        { from: 'them', text: 'Agreed. Can we review the churn cohort before Thursday’s review?', time: '09:06' },
        { from: 'me', text: 'Sure, I’ll put together a short summary today.', time: '09:08' },
        { from: 'them', text: 'Perfect 🙌', time: '09:09' },
        { from: 'them', text: 'Also, the new dashboard looks great. The team loves dark mode.', time: '09:10' }
    ],
    2: [
        { from: 'them', text: 'Release 4.2 is on staging.', time: 'Yesterday' },
        { from: 'me', text: 'Nice, I’ll run through the checkout flow this afternoon.', time: 'Yesterday' }
    ],
    3: [
        { from: 'them', author: 'Chloe', text: 'Uploaded the new icon set to the shared drive.', time: '08:41' },
        { from: 'them', author: 'Hugo', text: 'Looks sharp. Can we get a 16px variant for the sidebar?', time: '08:47' },
        { from: 'me', text: '+1, the 20px ones feel heavy in the slim menu.', time: '08:50' }
    ],
    4: [{ from: 'them', text: 'Three new enterprise trials this week!', time: 'Mon' }],
    5: [{ from: 'me', text: 'Pricing test results look promising.', time: 'Sun' }],
    6: [{ from: 'them', text: 'Reminder: team offsite RSVP closes Friday.', time: 'Nov 28' }],
    7: [{ from: 'them', text: 'November invoices are reconciled.', time: 'Nov 27' }]
});

/* ---------------- Files ---------------- */

export const storage = { used: 68.4, total: 100 };

export const storageByType = [
    { label: 'Documents', size: 21.6, icon: 'pi pi-file', tone: 'tone-primary' },
    { label: 'Images', size: 18.2, icon: 'pi pi-image', tone: 'tone-green' },
    { label: 'Videos', size: 22.9, icon: 'pi pi-video', tone: 'tone-rose' },
    { label: 'Other', size: 5.7, icon: 'pi pi-box', tone: 'tone-amber' }
];

export const folders = [
    { name: 'Brand assets', files: 128, size: '4.2 GB', shared: 4 },
    { name: 'Product specs', files: 64, size: '820 MB', shared: 7 },
    { name: 'Marketing', files: 212, size: '12.6 GB', shared: 3 },
    { name: 'Finance', files: 38, size: '96 MB', shared: 2 },
    { name: 'Hiring', files: 51, size: '340 MB', shared: 5 },
    { name: 'Archive', files: 940, size: '24.1 GB', shared: 1 }
];

export const files = [
    { name: 'Q4-board-deck.pdf', type: 'pdf', size: '8.4 MB', owner: 'Alex Morgan', modified: 'Today, 09:14' },
    { name: 'Revenue-model-2027.xlsx', type: 'sheet', size: '1.2 MB', owner: 'Arjun Patel', modified: 'Today, 08:02' },
    { name: 'Homepage-hero.png', type: 'image', size: '3.6 MB', owner: 'Chloe Moreau', modified: 'Yesterday' },
    { name: 'Onboarding-walkthrough.mp4', type: 'video', size: '214 MB', owner: 'Leila Haddad', modified: 'Dec 1' },
    { name: 'Brand-guidelines.docx', type: 'doc', size: '5.1 MB', owner: 'Priya Mehta', modified: 'Nov 29' },
    { name: 'Customer-research.zip', type: 'other', size: '96 MB', owner: 'Diego Reyes', modified: 'Nov 26' }
];

export const fileIcon = (type) =>
    ({
        pdf: { icon: 'pi pi-file-pdf', tone: 'tone-rose' },
        sheet: { icon: 'pi pi-file-excel', tone: 'tone-green' },
        image: { icon: 'pi pi-image', tone: 'tone-sky' },
        video: { icon: 'pi pi-video', tone: 'tone-amber' },
        doc: { icon: 'pi pi-file-word', tone: 'tone-primary' },
        other: { icon: 'pi pi-box', tone: 'tone-amber' }
    })[type] || { icon: 'pi pi-file', tone: 'tone-primary' };

/* ---------------- Tasks ---------------- */

export const team = ['Alex Morgan', 'Priya Mehta', 'Kenji Tanaka', 'Leila Haddad', 'Diego Reyes'];
