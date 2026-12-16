/**
 * Registry of every intentional difference in observable behavior between
 * the old KAS and the rewrite. The A/B harness labels each mismatch it finds
 * with the entry whose `matches` predicate explains it; mismatches that no
 * entry explains are reported as unregistered.
 */

/** One operation the A/B harness compares between the old and new KAS. */
export type AbOperation =
    | "parse"
    | "print"
    | "tex"
    | "repr"
    | "getVars"
    | "getVarsExcludeFunc"
    | "getConsts"
    | "isSimplified"
    | "eval"
    | "compile"
    | "compare";

/** A single difference the A/B harness found for one input. */
export type AbMismatch = {
    operation: AbOperation;
    /** One string, or for `compare` the learner input and the answer. */
    inputs: string[];
    /** The parse options (and for `compare` its options), as JSON. */
    options: string;
    oldResult: string;
    newResult: string;
};

export type BehaviorChangeExample = {
    input: string;
    oldResult: string;
    newResult: string;
};

export type BehaviorChange = {
    /** Short stable slug, such as `coth-lexes-as-tanh`. */
    id: string;
    /** One sentence on what changed. */
    summary: string;
    /** Why the new behavior is correct. */
    reason: string;
    /**
     * Whether scoring, the linter or graph rendering can change for learners
     * or content creators, and how.
     */
    learnerImpact: string;
    examples: BehaviorChangeExample[];
    /** Recognises a mismatch this entry explains. Keep it narrow. */
    matches: (mismatch: AbMismatch) => boolean;
    /**
     * Regression test names, plus any copied test whose expectation changed,
     * with its old expectation.
     */
    tests: string[];
};

export const behaviorChanges: BehaviorChange[] = [];
