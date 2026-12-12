import * as React from 'react';

/**
 * Get the props for a component, accounting for default props.
 *
 * This is equivalent to using `React.JSX.LibraryManagedAttributes`, but with a
 * simpler type signature. For those familiar with Flow types, this is
 * equivalent to `React.ElementConfig`.
 */
export type PropsFor<
    T extends keyof React.JSX.IntrinsicElements | React.JSXElementConstructor<any>,
> = React.JSX.LibraryManagedAttributes<T, React.ComponentProps<T>>;
