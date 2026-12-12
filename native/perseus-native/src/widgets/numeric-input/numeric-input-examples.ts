import {
    generateNumericInputExamples,
    normalizeNumericInputCorrectAnswerForms,
    shouldShowNumericInputExamples,
} from "@khanacademy/perseus-core";

import {strings} from "../../strings";

import type {PerseusNumericInputWidgetOptions} from "@khanacademy/perseus-core";

export type NumericInputExamples = {
    /** Markdown for the box shown under the focused input. */
    readonly content: string;
    /** The same, as plain text, for a screen reader. */
    readonly spoken: string;
};

/**
 * The examples of how to write the answer, such as "a simplified proper
 * fraction (like 1/2 or 3/4)", from the answer forms the content creator
 * chose; or null when there's nothing to show.
 */
export function getNumericInputExamples(
    options: PerseusNumericInputWidgetOptions,
): NumericInputExamples | null {
    const forms = normalizeNumericInputCorrectAnswerForms(options.answers);
    if (!shouldShowNumericInputExamples(forms)) {
        return null;
    }
    const examples = generateNumericInputExamples(forms, strings);
    // As on the web: one line for one example, a list for several.
    const content =
        examples.length <= 2
            ? examples.join(" ")
            : examples
                  .map((example, i) =>
                      i === 0 && example.startsWith("**")
                          ? `${example}\n`
                          : `- ${example}`,
                  )
                  .join("\n");
    const spoken = `${examples[0]} ${examples.slice(1).join(", or ")}`
        .replace(/\*\*/g, "")
        .replace(/\$/g, "")
        .replace(/\\ /g, " ")
        .replace(/\\text\{(\w+)\}/g, "$1")
        .replace(/\\%/g, "%")
        .replace(/\s+/g, " ")
        .trim();
    return {content, spoken};
}
