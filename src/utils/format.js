const currencyFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const currencyFmt2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
const compactFmt = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const money = (v) => currencyFmt.format(v);
export const money2 = (v) => currencyFmt2.format(v);
export const compact = (v) => compactFmt.format(v);
export const date = (d) => dateFmt.format(d);

export const initials = (name) =>
    name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

/** Stable soft color for an avatar, derived from the name. */
export function avatarStyle(name) {
    let h = 0;
    for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
    return {
        background: `hsl(${h} 70% 50% / 0.15)`,
        color: `hsl(${h} 55% 45%)`
    };
}

export const statusSeverity = (status) =>
    ({
        Active: 'success',
        Delivered: 'success',
        Pending: 'warn',
        Processing: 'warn',
        Shipped: 'info',
        Inactive: 'secondary',
        Churned: 'danger',
        Cancelled: 'danger'
    })[status] || 'secondary';
