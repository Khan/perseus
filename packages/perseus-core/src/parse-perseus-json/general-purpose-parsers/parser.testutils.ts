import {ErrorTrackingParseContext} from "../error-tracking-parse-context";
import {failure, success} from "../result";

import type {Mismatch} from "../parser-types";
import type {Failure} from "../result";

export function ctx() {
    return new ErrorTrackingParseContext([]);
}

export const anyFailure = failure(expect.anything());

export const anySuccess = success(expect.anything());

export function parseFailureWith(
    expected: Partial<Mismatch>,
): Failure<Mismatch[]> {
    return failure([expect.objectContaining(expected)]);
}

/**
 * Summons a value of type T out of thin air!
 *
 * (Terms and conditions apply. Value will not actually be returned.
 * For use in typetests only.)
 */
export function summon<T>(): T {
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return "fake summoned value" as any;
}
