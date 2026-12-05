// Demo project: the board's cards and the roadmap for one launch.

export const columns = [
    { key: 'backlog', label: 'Backlog', color: '#94a3b8' },
    { key: 'next', label: 'Up next', color: '#0ea5e9' },
    { key: 'progress', label: 'In progress', color: 'var(--p-primary-color)', limit: 4 },
    { key: 'review', label: 'In review', color: '#f59e0b', limit: 3 },
    { key: 'done', label: 'Done', color: '#10b981' }
];

let id = 1;
const card = (status, title, extra) => ({ id: id++, status, title, ...extra });

export const cards = [
    card('backlog', 'Usage-based billing research', { tags: ['Billing'], priority: 'low', assignee: 'Diego Reyes', comments: 2 }),
    card('backlog', 'Dark mode for exported PDFs', { tags: ['Reports'], priority: 'low', assignee: 'Priya Mehta' }),
    card('backlog', 'Audit log retention settings', { tags: ['Security'], priority: 'medium', assignee: 'Kenji Tanaka', attachments: 1 }),
    card('next', 'Onboarding checklist for new workspaces', { tags: ['Growth'], priority: 'high', assignee: 'Leila Haddad', due: '2026-12-11', comments: 5 }),
    card('next', 'Migrate alerts to the new queue', { tags: ['Platform'], priority: 'medium', assignee: 'Kenji Tanaka', due: '2026-12-16' }),
    card('progress', 'Template gallery', { tags: ['Growth', 'Design'], priority: 'high', assignee: 'Priya Mehta', due: '2026-12-09', progress: 70, comments: 12, attachments: 4 }),
    card('progress', 'Shared dashboards permissions', { tags: ['Platform'], priority: 'high', assignee: 'Alex Morgan', due: '2026-12-03', progress: 45, comments: 7 }),
    card('progress', 'Launch landing page copy', { tags: ['Marketing'], priority: 'medium', assignee: 'Leila Haddad', due: '2026-12-12', progress: 30, attachments: 2 }),
    card('review', 'SSO with Okta and Entra ID', { tags: ['Security'], priority: 'high', assignee: 'Kenji Tanaka', due: '2026-12-06', progress: 95, comments: 9 }),
    card('review', 'New chart color palette', { tags: ['Design'], priority: 'low', assignee: 'Priya Mehta', due: '2026-12-08', progress: 90, attachments: 6 }),
    card('done', 'Pricing page experiment', { tags: ['Growth'], priority: 'medium', assignee: 'Diego Reyes', due: '2026-11-28', comments: 4 }),
    card('done', 'Warehouse migration', { tags: ['Platform'], priority: 'high', assignee: 'Kenji Tanaka', due: '2026-11-21', attachments: 3 }),
    card('done', 'Customer advisory board invites', { tags: ['Research'], priority: 'low', assignee: 'Alex Morgan', due: '2026-11-19' })
];

export const roadmapGroups = [
    { key: 'design', label: 'Design', color: 'var(--p-primary-color)' },
    { key: 'build', label: 'Engineering', color: '#0ea5e9' },
    { key: 'launch', label: 'Go to market', color: '#10b981' }
];

export const roadmap = [
    { id: 'r1', group: 'design', label: 'Research and interviews', start: '2026-10-19', end: '2026-11-06', progress: 100, owner: 'Diego Reyes' },
    { id: 'r2', group: 'design', label: 'Template gallery design', start: '2026-11-02', end: '2026-12-04', progress: 100, owner: 'Priya Mehta' },
    { id: 'r3', group: 'design', label: 'Chart palette and icons', start: '2026-11-23', end: '2026-12-18', progress: 80, owner: 'Priya Mehta' },
    { id: 'r4', group: 'build', label: 'Warehouse migration', start: '2026-10-26', end: '2026-11-20', progress: 100, owner: 'Kenji Tanaka' },
    { id: 'r5', group: 'build', label: 'Shared dashboards permissions', start: '2026-11-16', end: '2026-12-03', progress: 45, owner: 'Alex Morgan' },
    { id: 'r6', group: 'build', label: 'SSO with Okta and Entra ID', start: '2026-11-09', end: '2026-12-11', progress: 92, owner: 'Kenji Tanaka' },
    { id: 'r7', group: 'build', label: 'Template gallery build', start: '2026-11-30', end: '2026-12-23', progress: 55, owner: 'Priya Mehta' },
    { id: 'r8', group: 'build', label: 'Code freeze', start: '2027-01-11', milestone: true },
    { id: 'r9', group: 'launch', label: 'Beta with design partners', start: '2026-12-14', end: '2027-01-08', progress: 0, owner: 'Leila Haddad' },
    { id: 'r10', group: 'launch', label: 'Launch campaign', start: '2027-01-04', end: '2027-01-27', progress: 0, owner: 'Leila Haddad' },
    { id: 'r11', group: 'launch', label: 'Orbit 4.0 launch', start: '2027-01-27', milestone: true }
];
