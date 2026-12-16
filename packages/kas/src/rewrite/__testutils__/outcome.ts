/** A function's result, or the fact that it threw. */
export type Outcome<T> = {value: T} | {threw: true};

export function outcome<T>(fn: () => T): Outcome<T> {
    try {
        return {value: fn()};
    } catch {
        return {threw: true};
    }
}
