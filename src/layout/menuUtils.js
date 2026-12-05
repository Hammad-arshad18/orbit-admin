/** True when the item (or any descendant) matches the current route path. */
export function isItemActive(item, path) {
    const target = item.activeMatch || item.to;
    if (target) return target === '/' ? path === '/' : path === target || path.startsWith(target + '/');
    return (item.items || []).some((child) => isItemActive(child, path));
}
