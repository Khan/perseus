/**
 * Rendering hints picked up while parsing. They record how the learner typed
 * an expression (for example `a-b` rather than `a+-1*b`) so that `tex()` can
 * render it the same way. They are immutable node data: a transform that
 * changes a hint returns a new node with a new hints object.
 */
export type Hints = {
    parens?: boolean;
    divide?: boolean;
    root?: boolean;
    subtract?: boolean;
    fraction?: boolean;
    entered?: boolean;
    negate?: boolean;
    open?: boolean;
};

export type HintName = keyof Hints;

export function hasAnyHint(hints: Hints): boolean {
    return Object.values(hints).some(Boolean);
}
