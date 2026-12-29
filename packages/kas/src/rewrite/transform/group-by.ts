/**
 * Groups items by a string key, returning the groups in the order the old
 * KAS saw them: it grouped with underscore's `_.groupBy` into a plain object
 * and iterated its keys, so keys that look like array indices (such as "1")
 * come first in numeric order, then the rest in insertion order. That order
 * is observable in printed output.
 */
export function groupBy<T>(items: T[], key: (item: T) => string): T[][] {
    const groups: Record<string, T[]> = {};
    for (const item of items) {
        const k = key(item);
        if (Object.prototype.hasOwnProperty.call(groups, k)) {
            groups[k].push(item);
        } else {
            groups[k] = [item];
        }
    }
    return Object.keys(groups).map((k) => groups[k]);
}
