import * as React from "react";

type Config = Record<string, unknown>;

function sameValues(a: Config, b: Config): boolean {
    const keys = Object.keys(a);
    return (
        keys.length === Object.keys(b).length &&
        keys.every((key) =>
            typeof a[key] === "function"
                ? typeof b[key] === "function"
                : Object.is(a[key], b[key]),
        )
    );
}

/**
 * Returns a gesture's config as the same object from render to render,
 * until a value other than a function changes. Its functions call those
 * in the latest config, so they never go stale.
 *
 * gesture-handler 3 sends a gesture's config to the native side again
 * whenever it's a new object, which a config written out in a component
 * is on every render. From math-blocks' `useStableConfig`.
 */
export function useStableConfig<T extends Config>(config: T): T {
    const latest = React.useRef(config);
    latest.current = config;
    const stable = React.useRef<{from: T; config: T} | null>(null);
    if (stable.current == null || !sameValues(stable.current.from, config)) {
        const delegated: Config = {...config};
        for (const [key, value] of Object.entries(config)) {
            if (typeof value === "function") {
                delegated[key] = (...args: Array<unknown>) => {
                    const current = latest.current[key];
                    return typeof current === "function"
                        ? current(...args)
                        : undefined;
                };
            }
        }
        stable.current = {
            from: config,
            // eslint-disable-next-line no-restricted-syntax -- the same keys as `config`, with each function wrapped in one taking the same arguments
            config: delegated as T,
        };
    }
    return stable.current.config;
}
