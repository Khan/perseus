export type CompareOptions = {
    /** Check that the two expressions have the same form. */
    form?: boolean;
    /** Check that the first expression is simplified. */
    simplify?: boolean;
};

/**
 * The result of `compare`. `reason` says why; the messages are for showing to
 * users.
 */
export type CompareResult =
    | {equal: true; message: null; reason: "equal"}
    | {equal: false; message: null; reason: "not-equal"}
    | {
          equal: false;
          message: "Your answer is not in the correct form.";
          reason: "wrong-form";
      }
    | {
          equal: false;
          message: "Your answer is not fully expanded and simplified.";
          reason: "not-simplified";
      };
