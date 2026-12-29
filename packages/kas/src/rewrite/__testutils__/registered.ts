/**
 * Lets parity tests accept a difference from the old KAS that an entry in
 * the behavior-change registry explains, and nothing else.
 */
import {behaviorChanges} from "../behavior-changes";

import type {AbOperation} from "../behavior-changes";

function describe(value: unknown): string {
    return typeof value === "string"
        ? JSON.stringify(value)
        : String(JSON.stringify(value));
}

export function isRegistered(
    operation: AbOperation,
    inputs: string[],
    options: unknown,
    oldResult: string,
    newResult: string,
): boolean {
    const mismatch = {
        operation,
        inputs,
        options: JSON.stringify(options ?? {}),
        oldResult,
        newResult,
    };
    return behaviorChanges.some((change) => change.matches(mismatch));
}

/** Expects the new result to equal the old one, unless a change is registered. */
export function expectParity(
    operation: AbOperation,
    inputs: string[],
    options: unknown,
    newValue: unknown,
    oldValue: unknown,
): void {
    const oldResult = describe(oldValue);
    const newResult = describe(newValue);
    if (
        oldResult !== newResult &&
        isRegistered(operation, inputs, options, oldResult, newResult)
    ) {
        return;
    }
    expect(newValue).toEqual(oldValue);
}
