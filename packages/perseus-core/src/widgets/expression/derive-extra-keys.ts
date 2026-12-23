import * as KAS from "@khanacademy/kas";

import {
    type PerseusExpressionExtraKey,
    PerseusExpressionExtraKeys,
    type PerseusExpressionWidgetOptions,
} from "../../data-schema";

const extraKeySet: ReadonlySet<string> = new Set(PerseusExpressionExtraKeys);

function isExtraKey(key: string): key is PerseusExpressionExtraKey {
    return extraKeySet.has(key);
}

/**
 * Scrape the answer forms for any variables or contants (like Pi)
 * that need to be included as keys on the keypad.
 */
function deriveExtraKeys(
    widgetOptions: PerseusExpressionWidgetOptions,
): PerseusExpressionExtraKey[] {
    if (widgetOptions.extraKeys) {
        return widgetOptions.extraKeys;
    }

    // If there are no extra symbols available, we include Pi anyway, so
    // that the "extra symbols" button doesn't appear empty.
    const defaultKeys: PerseusExpressionExtraKey[] = ["PI"];

    if (widgetOptions.answerForms == null) {
        return defaultKeys;
    }

    // Extract any and all variables and constants from the answer forms.
    const uniqueExtraVariables: Partial<
        Record<PerseusExpressionExtraKey, boolean>
    > = {};
    const uniqueExtraConstants: Partial<
        Record<PerseusExpressionExtraKey, boolean>
    > = {};
    for (const answerForm of widgetOptions.answerForms) {
        const maybeExpr = KAS.parse(answerForm.value, widgetOptions);
        if (maybeExpr.parsed) {
            const expr = maybeExpr.expr;

            // The keypad expects Greek letters to be capitalized (e.g., it
            // requires `PI` instead of `pi`). Right now, it only supports Pi
            // and Theta, so we special-case.
            const isGreek = (symbol: any) =>
                symbol === "pi" || symbol === "theta";
            const toKey = (symbol: any) =>
                isGreek(symbol) ? symbol.toUpperCase() : symbol;

            for (const variable of expr.getVars()) {
                const maybeKey = toKey(variable);
                if (isExtraKey(maybeKey)) {
                    uniqueExtraVariables[maybeKey] = true;
                }
            }
            for (const constant of expr.getConsts()) {
                const maybeKey = toKey(constant);
                if (isExtraKey(maybeKey)) {
                    uniqueExtraConstants[maybeKey] = true;
                }
            }
        }
    }

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const extraVariables = Object.keys(
        uniqueExtraVariables,
    ).sort() as ReadonlyArray<PerseusExpressionExtraKey>;

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const extraConstants = Object.keys(
        uniqueExtraConstants,
    ).sort() as ReadonlyArray<PerseusExpressionExtraKey>;

    const extraKeys = [...extraVariables, ...extraConstants];
    // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
    if (!extraKeys.length) {
        return defaultKeys;
    }

    return extraKeys;
}

export default deriveExtraKeys;
