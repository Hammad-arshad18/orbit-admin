export const accounts = [
    { id: 'checking', label: 'Checking', number: '•••• 4821', balance: 24830.52, delta: 4.2, icon: 'pi pi-wallet', tone: 'tone-primary' },
    { id: 'savings', label: 'Savings', number: '•••• 9013', balance: 68210.0, delta: 1.8, icon: 'pi pi-database', tone: 'tone-green' },
    { id: 'invest', label: 'Investments', number: '•••• 3377', balance: 41906.77, delta: -2.1, icon: 'pi pi-chart-line', tone: 'tone-sky' },
    { id: 'credit', label: 'Credit used', number: '•••• 7740', balance: 3120.4, delta: 0.9, icon: 'pi pi-credit-card', tone: 'tone-amber' }
];

export const card = {
    holder: 'Alex Morgan',
    number: '5412 7534 0981 4821',
    expiry: '08/29',
    limit: 12000,
    spent: 3120.4
};

export const cashflow = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    income: [8200, 9100, 8700, 9800, 10400, 11250],
    expense: [5400, 6100, 5900, 6300, 7200, 6850]
};

export const spending = [
    { label: 'Housing', value: 2100, icon: 'pi pi-home' },
    { label: 'Food & dining', value: 940, icon: 'pi pi-shopping-cart' },
    { label: 'Transport', value: 520, icon: 'pi pi-car' },
    { label: 'Subscriptions', value: 210, icon: 'pi pi-play-circle' },
    { label: 'Other', value: 680, icon: 'pi pi-ellipsis-h' }
];

const d = (s) => new Date(s);
export const transactions = [
    { id: 'TX-90812', name: 'Northwind Labs', category: 'Salary', date: d('2026-12-03T09:12'), amount: 7450.0, status: 'Completed', icon: 'pi pi-briefcase' },
    { id: 'TX-90811', name: 'Verde Foods Market', category: 'Groceries', date: d('2026-12-02T18:40'), amount: -132.86, status: 'Completed', icon: 'pi pi-shopping-cart' },
    { id: 'TX-90810', name: 'Metro Transit', category: 'Transport', date: d('2026-12-02T08:05'), amount: -42.0, status: 'Completed', icon: 'pi pi-car' },
    { id: 'TX-90809', name: 'Cobalt Media', category: 'Subscription', date: d('2026-12-01T00:00'), amount: -15.99, status: 'Pending', icon: 'pi pi-play-circle' },
    { id: 'TX-90808', name: 'Priya Mehta', category: 'Transfer', date: d('2026-11-30T14:22'), amount: 260.0, status: 'Completed', icon: 'pi pi-arrow-right-arrow-left' },
    { id: 'TX-90807', name: 'Harbor Rentals', category: 'Housing', date: d('2026-11-30T10:00'), amount: -2100.0, status: 'Completed', icon: 'pi pi-home' },
    { id: 'TX-90806', name: 'Quill Studio', category: 'Freelance', date: d('2026-11-28T16:31'), amount: 1250.0, status: 'Completed', icon: 'pi pi-pencil' },
    { id: 'TX-90805', name: 'Ember Café', category: 'Dining', date: d('2026-11-28T12:47'), amount: -24.5, status: 'Failed', icon: 'pi pi-heart' }
];

export const payees = [
    { name: 'Priya Mehta', handle: '@priya' },
    { name: 'Kenji Tanaka', handle: '@kenji' },
    { name: 'Leila Haddad', handle: '@leila' },
    { name: 'Diego Reyes', handle: '@diego' },
    { name: 'Freya Larsen', handle: '@freya' }
];

export const goals = [
    { label: 'Emergency fund', saved: 14500, target: 20000, icon: 'pi pi-shield' },
    { label: 'New laptop', saved: 1850, target: 2400, icon: 'pi pi-desktop' },
    { label: 'Summer trip', saved: 2300, target: 6000, icon: 'pi pi-send' }
];

export const bills = [
    { name: 'Electricity', due: 'Dec 8', amount: 86.4, icon: 'pi pi-bolt' },
    { name: 'Internet', due: 'Dec 11', amount: 49.0, icon: 'pi pi-wifi' },
    { name: 'Phone plan', due: 'Dec 15', amount: 32.0, icon: 'pi pi-mobile' }
];
