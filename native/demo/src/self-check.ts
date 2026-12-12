/**
 * Exercises the Perseus packages the native renderer reuses rather than
 * ports (perseus-core, perseus-score, kas, kmath, pure-markdown and
 * perseus-tex), so that the demo's self-check screen can show they load and
 * run on the device's JavaScript engine (Hermes in Expo Go). The same checks
 * run in Jest without a DOM.
 */
import {sampleItems} from "@internal/perseus-native-samples";
import * as KAS from "@khanacademy/kas";
import {number as knumber, point as kpoint} from "@khanacademy/kmath";
import {
    initializeUserInput,
    parseAndMigratePerseusItem,
    shuffle,
} from "@khanacademy/perseus-core";
import {scorePerseusItem} from "@khanacademy/perseus-score";
import {preprocessTex} from "@khanacademy/perseus-tex";
import {parse as parseMarkdown} from "@khanacademy/pure-markdown";
import {parse as parseTex} from "@math-blocks/tex";

export type CheckResult = {name: string; ok: boolean; detail: string};

type Check = {name: string; run: () => string};

function expectEqual(actual: unknown, expected: unknown): void {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    if (a !== e) {
        throw new Error(`expected ${e}, got ${a}`);
    }
}

const checks: ReadonlyArray<Check> = [
    {
        name: "JavaScript engine",
        run: () =>
            "HermesInternal" in globalThis
                ? "Hermes"
                : "not Hermes (web or Node)",
    },
    {
        name: "No DOM",
        run: () =>
            !("document" in globalThis)
                ? "no document, as on a phone"
                : "a document exists (web build)",
    },
    {
        name: "perseus-core parses and migrates every sample item",
        run: () => {
            for (const sample of sampleItems) {
                const result = parseAndMigratePerseusItem(
                    JSON.stringify(sample.item),
                );
                if (result.type !== "success") {
                    throw new Error(
                        `${sample.id}: ${JSON.stringify(result.detail)}`,
                    );
                }
            }
            return `${sampleItems.length} items`;
        },
    },
    {
        name: "perseus-core shuffles with a seed",
        run: () => {
            const a = shuffle([1, 2, 3, 4, 5], 42);
            const b = shuffle([1, 2, 3, 4, 5], 42);
            expectEqual(a, b);
            return JSON.stringify(a);
        },
    },
    {
        name: "perseus-score scores a numeric input",
        run: () => {
            const sample = sampleItems.find(
                (s) => s.id === "numeric-input/basic",
            )!;
            const userInput = initializeUserInput(
                sample.item.question.widgets,
                0,
            );
            userInput["numeric-input 1"] = {currentValue: "1252"};
            const score = scorePerseusItem(
                sample.item.question,
                userInput,
                "en",
            );
            expectEqual(score.type, "points");
            return JSON.stringify(score);
        },
    },
    {
        name: "kas compares equivalent expressions",
        run: () => {
            const a = KAS.parse("\\frac{10}{16}").expr;
            const b = KAS.parse("5/8").expr;
            const result = KAS.compare(a, b);
            expectEqual(result.equal, true);
            return "10/16 = 5/8";
        },
    },
    {
        name: "kmath rounds",
        run: () => {
            expectEqual(knumber.roundTo(0.37, 0.25), 0.25);
            expectEqual(kpoint.roundTo([1.3, 2.6], 1), [1, 3]);
            return "ok";
        },
    },
    {
        name: "pure-markdown parses math and widgets",
        run: () => {
            const tree = parseMarkdown("Is $x^2$ [[☃ radio 1]]?");
            const types = tree[0].content.map((node: any) => node.type);
            expectEqual(types.includes("math"), true);
            expectEqual(types.includes("widget"), true);
            return types.join(", ");
        },
    },
    {
        name: "perseus-tex and math-blocks parse KA's TeX",
        run: () => {
            const tex = preprocessTex("\\blue{\\dfrac{1}{2}} + \\sen x");
            parseTex(tex);
            return tex;
        },
    },
];

/** Runs every check, catching failures so the rest still run. */
export function runSelfCheck(): ReadonlyArray<CheckResult> {
    return checks.map((check) => {
        try {
            return {name: check.name, ok: true, detail: check.run()};
        } catch (e) {
            return {name: check.name, ok: false, detail: String(e)};
        }
    });
}
