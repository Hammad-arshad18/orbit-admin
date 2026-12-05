import menu from './menu';

/**
 * Everything the ⌘K palette can find. Pages come straight from the menu model,
 * so a page added to menu.js is searchable with no extra work.
 */

/** Every menu leaf that links somewhere, with its section and parents as a breadcrumb. */
export function pageCommands() {
    const out = [];
    const walk = (items, trail, icon) => {
        for (const item of items) {
            const itemIcon = item.icon || icon;
            if (item.items) walk(item.items, [...trail, item.label], itemIcon);
            else if (item.to || item.href) {
                out.push({
                    id: `page:${item.to || item.href}`,
                    group: 'Pages',
                    label: item.label,
                    hint: trail.join(' › '),
                    icon: itemIcon || 'pi pi-file',
                    to: item.to,
                    href: item.href
                });
            }
        }
    };
    for (const section of menu) walk(section.items, [section.label], section.icon);
    return out;
}

/**
 * Fuzzy subsequence match: every character of the query must appear in order.
 * Consecutive letters and letters at the start of a word score higher.
 * Returns the score and the matched character positions, or null.
 */
export function fuzzy(text, query) {
    const t = text.toLowerCase();
    const q = query.toLowerCase().replace(/\s+/g, '');
    if (!q) return { score: 0, hits: [] };
    let from = 0;
    let prev = -2;
    let score = 0;
    const hits = [];
    for (const ch of q) {
        const i = t.indexOf(ch, from);
        if (i < 0) return null;
        score += (i === prev + 1 ? 3 : 1) + (i === 0 || /[\s›:/-]/.test(t[i - 1]) ? 2 : 0);
        hits.push(i);
        prev = i;
        from = i + 1;
    }
    return { score: score - t.length * 0.02, hits };
}

/** Splits a label into plain and matched parts for highlighting. */
export function highlight(text, hits = []) {
    const set = new Set(hits);
    const parts = [];
    for (let i = 0; i < text.length; i++) {
        const hit = set.has(i);
        const last = parts[parts.length - 1];
        if (last && last.hit === hit) last.text += text[i];
        else parts.push({ text: text[i], hit });
    }
    return parts;
}

const RECENT_KEY = 'orbit.recent';

export function loadRecent() {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    } catch {
        return [];
    }
}

export function pushRecent(path) {
    const list = [path, ...loadRecent().filter((p) => p !== path)].slice(0, 5);
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch {
        /* storage unavailable */
    }
    return list;
}
