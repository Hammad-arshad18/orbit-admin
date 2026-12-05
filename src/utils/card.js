// Payment card helpers: brand detection, formatting and checks. No card data leaves the page.

const BRANDS = [
    { id: 'amex', label: 'American Express', test: /^3[47]/, groups: [4, 6, 5], cvc: 4 },
    { id: 'visa', label: 'Visa', test: /^4/, groups: [4, 4, 4, 4], cvc: 3 },
    { id: 'mastercard', label: 'Mastercard', test: /^(5[1-5]|2[2-7])/, groups: [4, 4, 4, 4], cvc: 3 },
    { id: 'discover', label: 'Discover', test: /^6(011|5)/, groups: [4, 4, 4, 4], cvc: 3 }
];
const FALLBACK = { id: '', label: '', groups: [4, 4, 4, 4], cvc: 3 };

export const digits = (v) => String(v || '').replace(/\D/g, '');

/** The card network for a (partial) number, or a generic entry while it is unknown. */
export const cardBrand = (number) => BRANDS.find((b) => b.test.test(digits(number))) || FALLBACK;

/** "4242424242424242" → "4242 4242 4242 4242", grouped the way the brand prints it. */
export function formatCardNumber(value) {
    const d = digits(value);
    const { groups } = cardBrand(d);
    const max = groups.reduce((a, b) => a + b, 0);
    const out = [];
    let i = 0;
    for (const g of groups) {
        if (i >= Math.min(d.length, max)) break;
        out.push(d.slice(i, i + g));
        i += g;
    }
    return out.join(' ');
}

/** "1228" → "12 / 28" */
export function formatExpiry(value) {
    const d = digits(value).slice(0, 4);
    if (d.length === 1 && Number(d) > 1) return `0${d} / `;
    return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
}

/** Luhn checksum: catches most typos in a card number. */
export function luhn(value) {
    const d = digits(value);
    if (d.length < 12) return false;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
        let n = Number(d[d.length - 1 - i]);
        if (i % 2) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
    }
    return sum % 10 === 0;
}

/** Month not past, year within 20 years. */
export function validExpiry(value, now = new Date()) {
    const d = digits(value);
    if (d.length !== 4) return false;
    const m = Number(d.slice(0, 2));
    const y = 2000 + Number(d.slice(2));
    if (m < 1 || m > 12) return false;
    const end = new Date(y, m, 1);
    return end > now && y < now.getFullYear() + 20;
}
