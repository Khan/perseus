export type TransformOptions = {
    /** Round float arithmetic to the inputs' decimal places. */
    preciseFloats?: boolean;
    /** Make one round of simplification instead of repeating to a fixpoint. */
    once?: boolean;
};

export type FactorOptions = TransformOptions & {
    /** Don't factor out a common -1. */
    keepNegative?: boolean;
};
