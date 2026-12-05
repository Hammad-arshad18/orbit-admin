// Demo data for the e-commerce, user-management and blocks pages.
import { products } from '@/data/mock';

export const featured = {
    ...products[1],
    description:
        'Closed-back wireless headphones tuned for long listening sessions. Adaptive noise cancelling, a 40-hour battery and memory-foam cushions that stay comfortable all day.',
    colors: [
        { name: 'Graphite', value: '#334155' },
        { name: 'Sand', value: '#d6c7a1' },
        { name: 'Ocean', value: '#0ea5e9' },
        { name: 'Rose', value: '#f43f5e' }
    ],
    sizes: ['Standard', 'Compact'],
    highlights: ['40-hour battery life', 'Adaptive noise cancelling', 'Multipoint Bluetooth 5.4', 'USB-C fast charge: 10 min = 5 h'],
    specs: [
        ['Driver', '40 mm dynamic'],
        ['Frequency response', '5 Hz – 40 kHz'],
        ['Weight', '254 g'],
        ['Connectivity', 'Bluetooth 5.4, USB-C audio'],
        ['Battery', '40 h (ANC on), 55 h (ANC off)'],
        ['Warranty', '2 years']
    ],
    reviewList: [
        { name: 'Hana Tanaka', rating: 5, date: 'Nov 28, 2026', title: 'Best purchase this year', text: 'The noise cancelling is excellent on flights and the battery really does last for days.' },
        { name: 'Diego Reyes', rating: 4, date: 'Nov 19, 2026', title: 'Great sound, snug fit', text: 'Rich bass without being muddy. A little tight for the first week, then perfect.' },
        { name: 'Mila Larsen', rating: 5, date: 'Nov 02, 2026', title: 'Switches devices instantly', text: 'I jump between laptop and phone all day and it just works.' }
    ]
};

export const cartSeed = [
    { id: products[1].id, name: products[1].name, icon: products[1].icon, hue: products[1].hue, variant: 'Graphite · Standard', price: products[1].price, qty: 1 },
    { id: products[2].id, name: products[2].name, icon: products[2].icon, hue: products[2].hue, variant: 'Midnight strap', price: products[2].price, qty: 2 },
    { id: products[7].id, name: products[7].name, icon: products[7].icon, hue: products[7].hue, variant: 'Silent switches', price: products[7].price, qty: 1 }
];

export const promoCodes = { ORBIT10: 0.1, WELCOME20: 0.2 };

export const deliveryOptions = [
    { id: 'standard', label: 'Standard', eta: '4–6 business days', days: 6, price: 0, icon: 'pi pi-truck', carrier: 'UPS Ground' },
    { id: 'express', label: 'Express', eta: '1–2 business days', days: 2, price: 14, icon: 'pi pi-bolt', carrier: 'UPS Next Day Air' },
    { id: 'pickup', label: 'Store pickup', eta: 'Ready tomorrow', days: 1, price: 0, icon: 'pi pi-shop', carrier: 'Orbit Store, 5th Ave' }
];

/** Orders over this subtotal ship express for free. */
export const freeExpressOver = 750;

export const savedAddresses = [
    { id: 'home', label: 'Home', name: 'Alex Morgan', line1: '214 Harbor Street', line2: 'Apt 5C', city: 'Brooklyn', region: 'NY', postal: '11201', country: 'United States', phone: '+1 (718) 555-0142' },
    { id: 'office', label: 'Office', name: 'Alex Morgan', line1: '88 Market Street', line2: 'Floor 12', city: 'San Francisco', region: 'CA', postal: '94105', country: 'United States', phone: '+1 (415) 555-0199' }
];

/** Suggestions for the address field; a real store would call an address lookup service. */
export const addressBook = [
    { line1: '1 Infinite Loop', city: 'Cupertino', region: 'CA', postal: '95014' },
    { line1: '100 Pine Street', city: 'San Francisco', region: 'CA', postal: '94111' },
    { line1: '120 Park Avenue', city: 'New York', region: 'NY', postal: '10017' },
    { line1: '1200 Pennsylvania Avenue', city: 'Washington', region: 'DC', postal: '20004' },
    { line1: '233 South Wacker Drive', city: 'Chicago', region: 'IL', postal: '60606' },
    { line1: '400 Broad Street', city: 'Seattle', region: 'WA', postal: '98109' },
    { line1: '600 Congress Avenue', city: 'Austin', region: 'TX', postal: '78701' }
];

export const savedCards = [
    { id: 'visa', brand: 'Visa', last4: '4242', expiry: '08 / 28', name: 'Alex Morgan' },
    { id: 'mc', brand: 'Mastercard', last4: '5454', expiry: '02 / 27', name: 'Alex Morgan' }
];

const p = (i, qty = 1) => ({ name: products[i].name, icon: products[i].icon, hue: products[i].hue, price: products[i].price, qty });

export const orderHistory = [
    {
        id: 'ORB-48210',
        date: 'Dec 3, 2026',
        status: 'Processing',
        items: [p(1), p(11, 2)],
        stage: 1,
        dates: ['Dec 3', 'Dec 4', 'Dec 6', 'Dec 9', 'Dec 9'],
        eta: 'Wed, Dec 9',
        carrier: 'UPS Ground',
        tracking: '',
        shipTo: 'Home',
        payment: 'Visa •••• 4242',
        events: [
            { title: 'Packed and waiting for pickup', place: 'Orbit warehouse, Newark NJ', time: 'Dec 4, 15:40' },
            { title: 'Payment confirmed', time: 'Dec 3, 10:14' },
            { title: 'Order placed', time: 'Dec 3, 10:12' }
        ]
    },
    {
        id: 'ORB-48132',
        date: 'Nov 27, 2026',
        status: 'Shipped',
        items: [p(2), p(12)],
        stage: 3,
        dates: ['Nov 27', 'Nov 28', 'Nov 29', 'Dec 5', 'Dec 5'],
        eta: 'today by 8 pm',
        carrier: 'UPS Next Day Air',
        tracking: '1Z999AA10123456784',
        shipTo: 'Office',
        payment: 'Mastercard •••• 5454',
        events: [
            { title: 'Out for delivery', place: 'San Francisco, CA', time: 'Dec 5, 07:02' },
            { title: 'Arrived at local facility', place: 'South San Francisco, CA', time: 'Dec 5, 03:48' },
            { title: 'Departed facility', place: 'Louisville, KY', time: 'Dec 4, 22:15' },
            { title: 'Held for weather, back on schedule', place: 'Louisville, KY', time: 'Dec 2, 09:30' },
            { title: 'Shipped', place: 'Newark, NJ', time: 'Nov 29, 18:20' },
            { title: 'Packed', place: 'Orbit warehouse, Newark NJ', time: 'Nov 28, 11:05' },
            { title: 'Order placed', time: 'Nov 27, 16:41' }
        ]
    },
    {
        id: 'ORB-47990',
        date: 'Nov 14, 2026',
        status: 'Delivered',
        items: [p(7), p(9), p(13)],
        stage: 4,
        dates: ['Nov 14', 'Nov 14', 'Nov 15', 'Nov 18', 'Nov 18'],
        carrier: 'UPS Ground',
        tracking: '1Z999AA10123450021',
        shipTo: 'Home',
        payment: 'Visa •••• 4242',
        events: [
            { title: 'Delivered, left at front door', place: 'Brooklyn, NY', time: 'Nov 18, 14:22' },
            { title: 'Out for delivery', place: 'Brooklyn, NY', time: 'Nov 18, 08:10' },
            { title: 'Shipped', place: 'Newark, NJ', time: 'Nov 15, 17:45' },
            { title: 'Order placed', time: 'Nov 14, 09:03' }
        ]
    },
    {
        id: 'ORB-47811',
        date: 'Oct 30, 2026',
        status: 'Delivered',
        items: [p(0)],
        stage: 4,
        dates: ['Oct 30', 'Oct 31', 'Nov 1', 'Nov 3', 'Nov 3'],
        carrier: 'UPS Ground',
        tracking: '1Z999AA10123449870',
        shipTo: 'Home',
        payment: 'Visa •••• 4242',
        events: [
            { title: 'Delivered, signed by A. Morgan', place: 'Brooklyn, NY', time: 'Nov 3, 11:47' },
            { title: 'Shipped', place: 'Newark, NJ', time: 'Nov 1, 16:30' },
            { title: 'Order placed', time: 'Oct 30, 20:15' }
        ]
    },
    {
        id: 'ORB-47655',
        date: 'Oct 12, 2026',
        status: 'Cancelled',
        items: [p(6), p(8)],
        stage: 1,
        dates: ['Oct 12', 'Oct 13'],
        carrier: '',
        tracking: '',
        shipTo: 'Office',
        payment: 'Mastercard •••• 5454',
        events: [
            { title: 'Refunded $' + '—', time: 'Oct 14, 09:00' },
            { title: 'Cancelled at your request', time: 'Oct 13, 08:31' },
            { title: 'Order placed', time: 'Oct 12, 13:12' }
        ]
    },
    {
        id: 'ORB-47402',
        date: 'Sep 21, 2026',
        status: 'Delivered',
        items: [p(4, 3)],
        stage: 4,
        dates: ['Sep 21', 'Sep 22', 'Sep 22', 'Sep 25', 'Sep 25'],
        carrier: 'UPS Ground',
        tracking: '1Z999AA10123441102',
        shipTo: 'Home',
        payment: 'Visa •••• 4242',
        events: [
            { title: 'Delivered, left with doorman', place: 'Brooklyn, NY', time: 'Sep 25, 13:05' },
            { title: 'Shipped', place: 'Newark, NJ', time: 'Sep 22, 18:00' },
            { title: 'Order placed', time: 'Sep 21, 10:44' }
        ]
    }
].map((o) => {
    const total = o.items.reduce((a, it) => a + it.price * it.qty, 0);
    const events = o.events.map((e) => (e.title.startsWith('Refunded') ? { ...e, title: `Refunded $${total.toFixed(2)} to ${o.payment}` } : e));
    return { ...o, total, events };
});

export const roles = ['Owner', 'Admin', 'Editor', 'Analyst', 'Support', 'Viewer'];

export const team = [
    { name: 'Alex Morgan', email: 'alex@orbit.example', role: 'Owner', team: 'Leadership', status: 'Active', lastActive: 'Online now' },
    { name: 'Priya Mehta', email: 'priya@orbit.example', role: 'Admin', team: 'Operations', status: 'Active', lastActive: '5 min ago' },
    { name: 'Kenji Tanaka', email: 'kenji@orbit.example', role: 'Editor', team: 'Content', status: 'Active', lastActive: '1 h ago' },
    { name: 'Leila Haddad', email: 'leila@orbit.example', role: 'Editor', team: 'Marketing', status: 'Invited', lastActive: '—' },
    { name: 'Omar Ali', email: 'omar@orbit.example', role: 'Analyst', team: 'Finance', status: 'Active', lastActive: 'Yesterday' },
    { name: 'Freya Larsen', email: 'freya@orbit.example', role: 'Support', team: 'Customer care', status: 'Active', lastActive: '2 h ago' },
    { name: 'Diego Silva', email: 'diego@orbit.example', role: 'Support', team: 'Customer care', status: 'Suspended', lastActive: '3 weeks ago' },
    { name: 'Mila Novak', email: 'mila@orbit.example', role: 'Viewer', team: 'Partners', status: 'Active', lastActive: '4 days ago' },
    { name: 'Hugo Fischer', email: 'hugo@orbit.example', role: 'Analyst', team: 'Finance', status: 'Invited', lastActive: '—' },
    { name: 'Zara Costa', email: 'zara@orbit.example', role: 'Editor', team: 'Content', status: 'Active', lastActive: '30 min ago' }
];

export const permissionAreas = ['Orders', 'Products', 'Customers', 'Reports', 'Settings'];
export const permissionActions = ['View', 'Create', 'Edit', 'Delete'];

/** Default permissions per role: area → list of allowed actions. */
export const rolePresets = {
    Owner: Object.fromEntries(permissionAreas.map((a) => [a, [...permissionActions]])),
    Admin: Object.fromEntries(permissionAreas.map((a) => [a, a === 'Settings' ? ['View', 'Edit'] : [...permissionActions]])),
    Editor: { Orders: ['View'], Products: ['View', 'Create', 'Edit'], Customers: ['View'], Reports: ['View'], Settings: [] },
    Analyst: { Orders: ['View'], Products: ['View'], Customers: ['View'], Reports: ['View', 'Create'], Settings: [] },
    Support: { Orders: ['View', 'Edit'], Products: ['View'], Customers: ['View', 'Edit'], Reports: [], Settings: [] },
    Viewer: Object.fromEntries(permissionAreas.map((a) => [a, a === 'Settings' ? [] : ['View']]))
};
