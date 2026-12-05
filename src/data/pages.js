// Content for the info, landing and help pages.

export const team = [
    { name: 'Priya Mehta', role: 'Co-founder & CEO', bio: 'Ran operations at two marketplaces before starting Orbit.' },
    { name: 'Jonas Larsen', role: 'Co-founder & CTO', bio: 'Builds the data pipeline that keeps every chart honest.' },
    { name: 'Aisha Ibrahim', role: 'Head of Design', bio: 'Obsessed with calm interfaces and fast workflows.' },
    { name: 'Diego Reyes', role: 'Head of Customer Success', bio: 'Makes sure every team is live within a week.' },
    { name: 'Hana Tanaka', role: 'Staff Engineer', bio: 'Works on real-time sync and offline support.' },
    { name: 'Omar Haddad', role: 'Product Manager', bio: 'Turns customer calls into the roadmap.' },
    { name: 'Freya Novak', role: 'Data Scientist', bio: 'Forecasting, anomaly alerts and cohort models.' },
    { name: 'Ravi Patel', role: 'Developer Advocate', bio: 'Writes the docs and answers the hard questions.' }
];

export const milestones = [
    { year: '2021', title: 'Founded', text: 'Started in a co-working space with three customers.' },
    { year: '2022', title: 'Seed round', text: 'Raised to build the analytics engine and hire the first team.' },
    { year: '2024', title: '1,000 teams', text: 'Crossed one thousand paying workspaces in 30 countries.' },
    { year: '2026', title: 'Orbit 2.0', text: 'Launched real-time dashboards, apps and a new theme engine.' }
];

export const values = [
    { icon: 'pi pi-compass', title: 'Clarity first', text: 'Every screen should answer a question in seconds.' },
    { icon: 'pi pi-users', title: 'Customers in the room', text: 'We ship with the people who use Orbit every day.' },
    { icon: 'pi pi-bolt', title: 'Fast by default', text: 'Speed is a feature, and we treat it like one.' },
    { icon: 'pi pi-shield', title: 'Earn trust', text: 'Your data stays yours: private, encrypted and portable.' }
];

export const helpCategories = [
    { icon: 'pi pi-play-circle', title: 'Getting started', count: 12, text: 'Set up your workspace, invite your team and connect data.' },
    { icon: 'pi pi-credit-card', title: 'Billing & plans', count: 8, text: 'Invoices, payment methods, upgrades and refunds.' },
    { icon: 'pi pi-shopping-cart', title: 'Orders & products', count: 15, text: 'Manage catalog, stock levels and fulfilment.' },
    { icon: 'pi pi-chart-line', title: 'Reports', count: 10, text: 'Build dashboards, export data and schedule reports.' },
    { icon: 'pi pi-lock', title: 'Security', count: 7, text: 'Two-factor sign-in, roles, SSO and audit logs.' },
    { icon: 'pi pi-code', title: 'API & integrations', count: 11, text: 'Webhooks, REST API and third-party apps.' }
];

export const helpArticles = [
    { title: 'How to invite teammates and set their roles', category: 'Getting started', views: '12.4k' },
    { title: 'Connecting your store to Orbit', category: 'Getting started', views: '9.8k' },
    { title: 'Changing your plan or billing cycle', category: 'Billing & plans', views: '7.1k' },
    { title: 'Setting low-stock alerts for products', category: 'Orders & products', views: '6.6k' },
    { title: 'Scheduling a weekly sales report by email', category: 'Reports', views: '5.2k' },
    { title: 'Turning on two-factor authentication', category: 'Security', views: '4.9k' },
    { title: 'Creating an API key and sending your first request', category: 'API & integrations', views: '4.3k' },
    { title: 'Issuing a refund for a cancelled order', category: 'Orders & products', views: '3.8k' }
];

export const faqs = [
    {
        category: 'General',
        icon: 'pi pi-info-circle',
        items: [
            { q: 'What is Orbit?', a: 'Orbit is an admin workspace for online stores. It brings orders, customers, products and reports into one dashboard.' },
            { q: 'Who is Orbit for?', a: 'Small and mid-size teams that sell online and want one place to run the business day to day.' },
            { q: 'Can I try it before paying?', a: 'Yes. Every plan starts with a 14-day free trial, and you don’t need a card to start.' }
        ]
    },
    {
        category: 'Billing',
        icon: 'pi pi-credit-card',
        items: [
            { q: 'Which payment methods do you accept?', a: 'All major cards and bank transfer on annual plans.' },
            { q: 'Can I change plans later?', a: 'Upgrade or downgrade at any time. Changes are prorated to the day.' },
            { q: 'Do you offer refunds?', a: 'Annual plans can be refunded within 30 days of purchase.' }
        ]
    },
    {
        category: 'Account',
        icon: 'pi pi-user',
        items: [
            { q: 'How do I reset my password?', a: 'Use “Forgot password” on the sign-in page and follow the link we email you.' },
            { q: 'Can I have more than one workspace?', a: 'Yes. Switch between workspaces from the profile menu.' },
            { q: 'How do I delete my account?', a: 'Go to Account settings → Security and choose “Delete workspace”. This can’t be undone.' }
        ]
    },
    {
        category: 'Data & security',
        icon: 'pi pi-shield',
        items: [
            { q: 'Where is my data stored?', a: 'In encrypted databases in the region you pick when you create the workspace.' },
            { q: 'Can I export everything?', a: 'Yes. Every table can be exported to CSV, and the full workspace can be exported as JSON.' },
            { q: 'Do you support single sign-on?', a: 'SSO with SAML and OIDC is included on the Enterprise plan.' }
        ]
    }
];

export const features = [
    { icon: 'pi pi-chart-bar', title: 'Live dashboards', text: 'Revenue, orders and traffic update the second they happen.' },
    { icon: 'pi pi-palette', title: 'Themes that fit your brand', text: 'Pick colors, surfaces, menu layouts and dark mode in one click.' },
    { icon: 'pi pi-users', title: 'Customer profiles', text: 'Lifetime value, order history and notes in one place.' },
    { icon: 'pi pi-box', title: 'Inventory alerts', text: 'Get warned before a best seller runs out of stock.' },
    { icon: 'pi pi-envelope', title: 'Built-in apps', text: 'Mail, chat, files and tasks without switching tabs.' },
    { icon: 'pi pi-lock', title: 'Secure by default', text: 'Two-factor sign-in, roles and full audit history.' }
];

export const plans = [
    { name: 'Starter', monthly: 0, yearly: 0, desc: 'For side projects and new stores.', features: ['1 workspace', '2 team members', 'Core dashboards', 'Community support'], cta: 'Start free' },
    { name: 'Growth', monthly: 39, yearly: 31, desc: 'For growing teams that sell every day.', features: ['5 workspaces', '20 team members', 'All apps & reports', 'Priority email support'], cta: 'Start trial', featured: true },
    { name: 'Scale', monthly: 99, yearly: 79, desc: 'For larger teams with advanced needs.', features: ['Unlimited workspaces', 'Unlimited members', 'SSO & audit logs', 'Dedicated success manager'], cta: 'Contact sales' }
];

export const testimonials = [
    { name: 'Priya Mehta', role: 'Head of Ops, Lumen & Co', text: 'We replaced three dashboards with Orbit. The whole team finally looks at the same numbers every morning.' },
    { name: 'Lucas Fischer', role: 'Founder, Ferro Works', text: 'Setting up took an afternoon. The low-stock alerts alone paid for the subscription in the first month.' },
    { name: 'Yara Haddad', role: 'CTO, Bluepeak', text: 'Clean API, sensible defaults and a UI my non-technical teammates actually enjoy using.' }
];

export const logos = ['Northwind', 'Bluepeak', 'Kestrel', 'Harbor', 'Quill', 'Tandem'];

export const offices = [
    { city: 'Karachi', address: 'Plot 14, Shahrah-e-Faisal, Karachi 75350', phone: '+92 21 3456 7890', x: 66, y: 46 },
    { city: 'Dubai', address: 'Office 1204, Bay Square, Business Bay', phone: '+971 4 123 4567', x: 62, y: 45 },
    { city: 'Berlin', address: 'Torstraße 109, 10119 Berlin', phone: '+49 30 1234 5678', x: 51, y: 28 },
    { city: 'Toronto', address: '200 King St W, Toronto, ON M5H 3T4', phone: '+1 416 555 0134', x: 26, y: 31 }
];

export const invoice = {
    number: 'INV-2026-0418',
    issued: 'Dec 4, 2026',
    due: 'Dec 18, 2026',
    status: 'Unpaid',
    from: { name: 'Orbit Labs Ltd.', lines: ['Plot 14, Shahrah-e-Faisal', 'Karachi 75350, Pakistan', 'billing@orbit.example'] },
    to: { name: 'Lumen & Co', lines: ['Attn: Priya Mehta', '22 Harbour Street', 'Dubai, United Arab Emirates'] },
    items: [
        { description: 'Orbit Growth plan', detail: 'Annual subscription, 20 seats', qty: 1, price: 372 },
        { description: 'Extra workspace', detail: 'Add-on, billed annually', qty: 2, price: 120 },
        { description: 'Onboarding session', detail: '2-hour remote workshop', qty: 1, price: 250 },
        { description: 'Data migration', detail: 'Import from legacy system', qty: 1, price: 400 }
    ],
    taxRate: 0.05,
    discount: 50,
    notes: 'Thank you for your business. Payment is due within 14 days. Please include the invoice number with your transfer.'
};
