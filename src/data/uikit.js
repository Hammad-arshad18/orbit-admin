import { asset } from '@/utils/asset';

// Demo data for the UI kit showcase pages.
import { products, customers } from '@/data/mock';

export const images = [
    { src: asset('images/uikit/aurora.svg'), title: 'Aurora', caption: 'Northern lights over the ridge' },
    { src: asset('images/uikit/lagoon.svg'), title: 'Lagoon', caption: 'Still water at blue hour' },
    { src: asset('images/uikit/forest.svg'), title: 'Forest', caption: 'Pine valley in early summer' },
    { src: asset('images/uikit/dunes.svg'), title: 'Dunes', caption: 'Desert crests at golden hour' },
    { src: asset('images/uikit/canyon.svg'), title: 'Canyon', caption: 'Red rock walls at dusk' },
    { src: asset('images/uikit/glacier.svg'), title: 'Glacier', caption: 'Ice fields under clear sky' }
];

export const tableProducts = products.map((p) => ({
    ...p,
    code: p.id,
    status: p.stock === 0 ? 'Out of stock' : p.stock < 15 ? 'Low stock' : 'In stock',
    orders: Array.from({ length: (p.reviews % 3) + 2 }, (_, i) => ({
        id: `${p.id}-O${i + 1}`,
        customer: customers[(p.reviews + i * 7) % customers.length].name,
        date: new Date(2026, 10, 3 + ((p.sold + i * 5) % 27)),
        amount: Math.round(p.price * (1 + (i % 3)) * 100) / 100,
        status: ['Delivered', 'Shipped', 'Processing'][i % 3]
    }))
}));

export const tableCustomers = customers.slice(0, 20).map((c) => ({ ...c, countryName: c.country.name }));

export const countries = [
    { name: 'Australia', code: 'AU' },
    { name: 'Brazil', code: 'BR' },
    { name: 'Canada', code: 'CA' },
    { name: 'China', code: 'CN' },
    { name: 'Egypt', code: 'EG' },
    { name: 'France', code: 'FR' },
    { name: 'Germany', code: 'DE' },
    { name: 'India', code: 'IN' },
    { name: 'Japan', code: 'JP' },
    { name: 'Pakistan', code: 'PK' },
    { name: 'Spain', code: 'ES' },
    { name: 'United Arab Emirates', code: 'AE' },
    { name: 'United Kingdom', code: 'GB' },
    { name: 'United States', code: 'US' }
];

export const cities = [
    { name: 'Amsterdam', code: 'AMS' },
    { name: 'Berlin', code: 'BER' },
    { name: 'Dubai', code: 'DXB' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Karachi', code: 'KHI' },
    { name: 'Lisbon', code: 'LIS' },
    { name: 'New York', code: 'NYC' },
    { name: 'Tokyo', code: 'TYO' }
];

export const groupedCities = [
    {
        name: 'Europe',
        code: 'EU',
        states: [
            { name: 'Germany', cities: [{ cname: 'Berlin', code: 'DE-BE' }, { cname: 'Munich', code: 'DE-MU' }] },
            { name: 'Portugal', cities: [{ cname: 'Lisbon', code: 'PT-LI' }, { cname: 'Porto', code: 'PT-PO' }] }
        ]
    },
    {
        name: 'Asia',
        code: 'AS',
        states: [
            { name: 'Japan', cities: [{ cname: 'Tokyo', code: 'JP-TO' }, { cname: 'Osaka', code: 'JP-OS' }] },
            { name: 'Pakistan', cities: [{ cname: 'Karachi', code: 'PK-KH' }, { cname: 'Lahore', code: 'PK-LH' }] }
        ]
    },
    {
        name: 'Americas',
        code: 'AM',
        states: [
            { name: 'United States', cities: [{ cname: 'New York', code: 'US-NY' }, { cname: 'Austin', code: 'US-AU' }] },
            { name: 'Brazil', cities: [{ cname: 'São Paulo', code: 'BR-SP' }, { cname: 'Rio de Janeiro', code: 'BR-RJ' }] }
        ]
    }
];

export const fileTree = [
    {
        key: '0',
        label: 'Documents',
        icon: 'pi pi-folder',
        data: { size: '—', type: 'Folder' },
        children: [
            {
                key: '0-0',
                label: 'Work',
                icon: 'pi pi-folder',
                data: { size: '—', type: 'Folder' },
                children: [
                    { key: '0-0-0', label: 'Q4 roadmap.pdf', icon: 'pi pi-file-pdf', data: { size: '2.4 MB', type: 'PDF' } },
                    { key: '0-0-1', label: 'Budget 2027.xlsx', icon: 'pi pi-file-excel', data: { size: '640 KB', type: 'Spreadsheet' } }
                ]
            },
            {
                key: '0-1',
                label: 'Personal',
                icon: 'pi pi-folder',
                data: { size: '—', type: 'Folder' },
                children: [{ key: '0-1-0', label: 'Travel plan.docx', icon: 'pi pi-file-word', data: { size: '88 KB', type: 'Document' } }]
            }
        ]
    },
    {
        key: '1',
        label: 'Images',
        icon: 'pi pi-images',
        data: { size: '—', type: 'Folder' },
        children: [
            { key: '1-0', label: 'aurora.svg', icon: 'pi pi-image', data: { size: '1.2 KB', type: 'Image' } },
            { key: '1-1', label: 'lagoon.svg', icon: 'pi pi-image', data: { size: '1.1 KB', type: 'Image' } }
        ]
    },
    {
        key: '2',
        label: 'Media',
        icon: 'pi pi-video',
        data: { size: '—', type: 'Folder' },
        children: [
            { key: '2-0', label: 'Launch teaser.mp4', icon: 'pi pi-video', data: { size: '48 MB', type: 'Video' } },
            { key: '2-1', label: 'Podcast ep 12.mp3', icon: 'pi pi-volume-up', data: { size: '31 MB', type: 'Audio' } }
        ]
    }
];

export const orgChart = {
    key: 'ceo',
    type: 'person',
    data: { name: 'Priya Mehta', title: 'CEO' },
    children: [
        {
            key: 'cto',
            type: 'person',
            data: { name: 'Kenji Tanaka', title: 'CTO' },
            children: [
                { key: 'fe', type: 'team', data: { name: 'Frontend', title: '6 people' } },
                { key: 'be', type: 'team', data: { name: 'Platform', title: '8 people' } }
            ]
        },
        {
            key: 'coo',
            type: 'person',
            data: { name: 'Amara Okafor', title: 'COO' },
            children: [
                { key: 'ops', type: 'team', data: { name: 'Operations', title: '5 people' } },
                { key: 'sup', type: 'team', data: { name: 'Support', title: '9 people' } }
            ]
        }
    ]
};

export const events = [
    { status: 'Ordered', date: 'Dec 01, 10:30', icon: 'pi pi-shopping-cart', text: 'Order #ORB-48210 placed by Amara Okafor.' },
    { status: 'Processing', date: 'Dec 01, 14:00', icon: 'pi pi-cog', text: 'Payment confirmed and items picked at the warehouse.' },
    { status: 'Shipped', date: 'Dec 02, 16:15', icon: 'pi pi-truck', text: 'Handed to courier. Tracking number ORB-TRK-0091.' },
    { status: 'Delivered', date: 'Dec 04, 09:00', icon: 'pi pi-check', text: 'Delivered to the front desk and signed for.' }
];
