// Deterministic demo data so the UI looks the same on every load.
let seed = 20261204;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const between = (min, max) => Math.round(min + rnd() * (max - min));

const firstNames = ['Amara', 'Liam', 'Sofia', 'Noah', 'Yara', 'Mateo', 'Hana', 'Ethan', 'Zara', 'Lucas', 'Maya', 'Omar', 'Isla', 'Kenji', 'Leila', 'Arjun', 'Chloe', 'Diego', 'Freya', 'Idris', 'Nina', 'Ravi', 'Elena', 'Tariq', 'Mila', 'Jonas', 'Aisha', 'Felix', 'Priya', 'Hugo'];
const lastNames = ['Okafor', 'Bennett', 'Rossi', 'Kim', 'Haddad', 'Silva', 'Tanaka', 'Novak', 'Ali', 'Fischer', 'Patel', 'Lindqvist', 'Moreau', 'Reyes', 'Costa', 'Ward', 'Nguyen', 'Ibrahim', 'Larsen', 'Mehta'];
const companies = ['Northwind Labs', 'Bluepeak', 'Lumen & Co', 'Kestrel Systems', 'Harbor Analytics', 'Quill Studio', 'Ferro Works', 'Sable Health', 'Tandem Logistics', 'Verde Foods', 'Atlas Retail', 'Cobalt Media'];
const countries = [
    { name: 'United States', flag: '🇺🇸' },
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'Japan', flag: '🇯🇵' },
    { name: 'Brazil', flag: '🇧🇷' },
    { name: 'India', flag: '🇮🇳' },
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'United Arab Emirates', flag: '🇦🇪' },
    { name: 'Pakistan', flag: '🇵🇰' },
    { name: 'France', flag: '🇫🇷' }
];
const statuses = ['Active', 'Active', 'Active', 'Pending', 'Inactive', 'Churned'];

const TODAY = new Date('2026-12-04T10:00:00');
const daysAgo = (n) => new Date(TODAY.getTime() - n * 86400000);

export const customers = Array.from({ length: 48 }, (_, i) => {
    const first = pick(firstNames);
    const last = pick(lastNames);
    return {
        id: 1000 + i,
        name: `${first} ${last}`,
        email: `${first}.${last}@example.com`.toLowerCase(),
        company: pick(companies),
        country: pick(countries),
        status: pick(statuses),
        spent: between(120, 18000),
        orders: between(1, 60),
        lastOrder: daysAgo(between(0, 120))
    };
});

const productNames = [
    ['Aurora Desk Lamp', 'Home', 'pi pi-lightbulb'],
    ['Nimbus Headphones', 'Audio', 'pi pi-headphones'],
    ['Pulse Smartwatch', 'Wearables', 'pi pi-clock'],
    ['Drift Backpack', 'Travel', 'pi pi-briefcase'],
    ['Echo Speaker Mini', 'Audio', 'pi pi-volume-up'],
    ['Terra Water Bottle', 'Travel', 'pi pi-filter'],
    ['Lumen Camera X2', 'Photo', 'pi pi-camera'],
    ['Strata Keyboard', 'Workspace', 'pi pi-desktop'],
    ['Halo Ring Light', 'Photo', 'pi pi-sun'],
    ['Vista Monitor 27"', 'Workspace', 'pi pi-desktop'],
    ['Comet Earbuds', 'Audio', 'pi pi-headphones'],
    ['Ember Mug', 'Home', 'pi pi-heart'],
    ['Glide Mouse', 'Workspace', 'pi pi-arrows-alt'],
    ['Trail Fitness Band', 'Wearables', 'pi pi-bolt'],
    ['Nest Plant Pot', 'Home', 'pi pi-sparkles'],
    ['Orbit Travel Adapter', 'Travel', 'pi pi-globe']
];

export const products = productNames.map(([name, category, icon], i) => {
    const stock = between(0, 140);
    return {
        id: `P-${2400 + i}`,
        name,
        category,
        icon,
        price: between(19, 420) + 0.99 - 1,
        rating: between(3, 5),
        reviews: between(12, 940),
        stock,
        sold: between(80, 2400),
        hue: between(0, 360)
    };
});

const orderStatuses = ['Delivered', 'Delivered', 'Shipped', 'Processing', 'Cancelled'];
export const orders = Array.from({ length: 8 }, (_, i) => {
    const c = customers[i * 3];
    const p = products[between(0, products.length - 1)];
    return {
        id: `#ORB-${48210 - i * 7}`,
        customer: c.name,
        email: c.email,
        product: p.name,
        amount: p.price * between(1, 3),
        status: pick(orderStatuses),
        date: daysAgo(i === 0 ? 0 : between(0, 6))
    };
});

export const activities = [
    { icon: 'pi pi-shopping-cart', tone: 'tone-primary', title: 'New order #ORB-48210', text: 'Amara Okafor bought 2 × Nimbus Headphones', time: '4 min ago' },
    { icon: 'pi pi-user-plus', tone: 'tone-green', title: 'New customer', text: 'Kenji Tanaka signed up from Japan', time: '32 min ago' },
    { icon: 'pi pi-replay', tone: 'tone-amber', title: 'Refund requested', text: 'Order #ORB-48168 — damaged packaging', time: '1 h ago' },
    { icon: 'pi pi-star', tone: 'tone-sky', title: 'New 5-star review', text: '“Best desk lamp I have owned.”', time: '3 h ago' },
    { icon: 'pi pi-exclamation-triangle', tone: 'tone-rose', title: 'Low stock alert', text: 'Pulse Smartwatch has 4 units left', time: 'Yesterday' }
];

export { notifications } from './notifications';

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const revenueThisYear = [42, 48, 45, 58, 62, 59, 71, 76, 70, 84, 92, 98].map((v) => v * 1000);
export const revenueLastYear = [36, 39, 41, 44, 47, 50, 52, 55, 57, 61, 66, 72].map((v) => v * 1000);

export const channels = [
    { label: 'Direct', value: 38 },
    { label: 'Organic search', value: 27 },
    { label: 'Social', value: 21 },
    { label: 'Email', value: 14 }
];
