import { reactive } from 'vue';

export const folders = [
    { key: 'inbox', label: 'Inbox', icon: 'pi pi-inbox' },
    { key: 'starred', label: 'Starred', icon: 'pi pi-star' },
    { key: 'sent', label: 'Sent', icon: 'pi pi-send' },
    { key: 'drafts', label: 'Drafts', icon: 'pi pi-file-edit' },
    { key: 'spam', label: 'Spam', icon: 'pi pi-ban' },
    { key: 'trash', label: 'Trash', icon: 'pi pi-trash' },
    { key: 'archive', label: 'Archive', icon: 'pi pi-box' }
];

export const labels = [
    { key: 'work', label: 'Work', color: '#6366f1' },
    { key: 'billing', label: 'Billing', color: '#f59e0b' },
    { key: 'team', label: 'Team', color: '#10b981' },
    { key: 'personal', label: 'Personal', color: '#ec4899' }
];

const base = new Date('2026-12-04T10:00:00');
const ago = (min) => new Date(base.getTime() - min * 60000);

const seed = [
    ['Priya Mehta', 'priya@lumen.example', 'Q4 operations review — agenda', 'Hi Alex, sharing the agenda for Thursday. We’ll start with the churn cohort, then pricing, then hiring. Let me know if anything is missing.', 'inbox', 12, false, true, 'work'],
    ['Stripe', 'receipts@billing.example', 'Your November invoice is ready', 'Your invoice for November is now available. The total of $1,284.00 will be charged to the card ending in 4821.', 'inbox', 54, false, false, 'billing'],
    ['Kenji Tanaka', 'kenji@northwind.example', 'Release 4.2 is on staging', 'Release 4.2 is live on staging. Main changes: new checkout flow, faster product search and the dark mode fixes. Please test before Friday.', 'inbox', 130, true, true, 'work'],
    ['Design team', 'design@orbit.example', 'New icon set uploaded', 'We uploaded the new icon set to Brand assets. 16px and 20px variants are both there. Feedback welcome!', 'inbox', 220, false, true, 'team'],
    ['Leila Haddad', 'leila@sable.example', 'Three new enterprise trials', 'Great week: Kestrel Systems, Harbor Analytics and Ferro Works all started enterprise trials. Onboarding calls are booked.', 'inbox', 380, true, false, 'work'],
    ['Freya Larsen', 'freya@orbit.example', 'Team offsite RSVP closes Friday', 'Friendly reminder to RSVP for the team offsite in Lisbon. Travel stipends are approved for everyone.', 'inbox', 900, false, false, 'team'],
    ['Diego Reyes', 'diego@cobalt.example', 'Pricing test results', 'The annual-plan default lifted conversions by 9% with no change in refunds. Full write-up attached.', 'inbox', 1500, false, false, 'work'],
    ['Mila Costa', 'mila@example.com', 'Dinner on Saturday?', 'Are you free on Saturday? There’s a new place near the harbour we should try.', 'inbox', 2600, false, false, 'personal'],
    ['Arjun Patel', 'arjun@orbit.example', 'November close is done', 'All November invoices are reconciled. Revenue came in at $98.4k, 12% over plan.', 'inbox', 3900, true, false, 'billing'],
    ['Omar Ali', 'omar@quill.example', 'Quick question about the API', 'Is there a rate limit on the orders endpoint? We’re planning a nightly sync of about 20k records.', 'inbox', 5200, false, false, 'work'],
    ['Alex Morgan', 'alex@orbit.example', 'Re: Q4 operations review — agenda', 'Looks good. Can we add 10 minutes for the support backlog?', 'sent', 8, false, false, 'work'],
    ['Alex Morgan', 'alex@orbit.example', 'Contract renewal', 'Hi Hugo, attached is the renewed contract for 2027. Let me know if your legal team has comments.', 'sent', 2000, false, false, 'billing'],
    ['Alex Morgan', 'alex@orbit.example', 'Hiring plan draft', 'Draft of the H1 hiring plan: two engineers, one designer, one support lead…', 'drafts', 300, false, false, 'team'],
    ['Lucky Winner Dept.', 'win@prize.example', 'You have WON a free cruise!!!', 'Click now to claim your prize before it expires.', 'spam', 600, false, false, null],
    ['Old Newsletter', 'news@old.example', 'Weekly digest #212', 'Top stories this week…', 'trash', 9000, false, false, null],
    ['Ravi Nguyen', 'ravi@tandem.example', 'Shipment delivered', 'All 140 units arrived at the Berlin warehouse.', 'archive', 12000, false, false, 'work']
];

export const mailStore = reactive({
    mails: seed.map(([name, email, subject, body, folder, min, starred, unread, label], i) => ({
        id: i + 1,
        name,
        email,
        subject,
        body,
        folder,
        date: ago(min),
        starred,
        unread,
        label,
        attachments: i === 6 ? [{ name: 'pricing-test.pdf', size: '1.4 MB' }] : i === 3 ? [{ name: 'icons-v3.zip', size: '12 MB' }] : []
    }))
});

export function mailsIn(folder) {
    if (folder === 'starred') return mailStore.mails.filter((m) => m.starred && m.folder !== 'trash' && m.folder !== 'spam');
    return mailStore.mails.filter((m) => m.folder === folder);
}

export function folderCount(folder) {
    if (folder === 'inbox') return mailStore.mails.filter((m) => m.folder === 'inbox' && m.unread).length;
    if (folder === 'drafts') return mailsIn('drafts').length;
    return 0;
}

export function findMail(id) {
    return mailStore.mails.find((m) => m.id === Number(id));
}

export function moveMail(ids, folder) {
    for (const m of mailStore.mails) if (ids.includes(m.id)) m.folder = folder;
}

export function sendMail({ to, subject, body }) {
    const id = Math.max(...mailStore.mails.map((m) => m.id)) + 1;
    mailStore.mails.unshift({ id, name: 'Alex Morgan', email: 'alex@orbit.example', to, subject: subject || '(no subject)', body, folder: 'sent', date: new Date(), starred: false, unread: false, label: null, attachments: [] });
    return id;
}

export function mailTime(d) {
    const diff = base.getTime() - d.getTime();
    if (diff < 0 || diff < 24 * 3600000) return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
