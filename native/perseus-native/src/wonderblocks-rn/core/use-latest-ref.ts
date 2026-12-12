import * as React from 'react';
// NOTE: Copied from https://github.com/Khan/wonder-blocks/blob/dbea21389fb552fd9fe41684f3323efbc1c5ce0d/packages/wonder-blocks-core/src/hooks/use-latest-ref.ts

/**
 * Return a ref that always contains the `value` passed.
 *
 * The useLatestRef hook returns a ref that always contains the `value` passed
 * to the hook during the most recent render.
 *
 * It can be used to wrap a possibly-changing prop in a stable value that can
 * be passed to useEffect without causing unnecessary re-renders. See the
 * Storybook docs for a usage example.
 */
export function useLatestRef<T>(value: T): {readonly current: T} {
    const ref = React.useRef(value);
    ref.current = value;
    return ref;
}
