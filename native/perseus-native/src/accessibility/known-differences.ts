import type {ControlDifference} from "./accessibility-tree";

const expressionInput =
    "math-blocks' MathInput doesn't expose a textbox role yet, and native " +
    "opens its keypad when the input is focused, not from a separate " +
    '"open math keypad" button.';
const zoom =
    "Native doesn't port web's \"Make image bigger\" button: phones zoom " +
    "with a pinch instead.";
const toggles =
    "Native says each choice is a toggle that shows whether it's picked; " +
    "web's categorizer buttons don't say.";

/**
 * Where Perseus Native's controls differ from web Perseus's, item by item,
 * and why. The parity test fails on any difference not listed here, and on
 * a listed one that has gone, so this stays the "allowed differences" list
 * the plan asks for.
 */
export const knownDifferences: Readonly<
    Record<string, ControlDifference & {readonly why: string}>
> = {
    "expression/fraction": {
        why: expressionInput,
        webOnly: ["textbox: Math input box:", "button: open math keypad"],
    },
    "expression/multiple-equivalent-answers": {
        why: expressionInput,
        webOnly: ["textbox: Math input box:", "button: open math keypad"],
    },
    "expression/kitchen-sink": {
        why: expressionInput,
        webOnly: [
            "textbox: Expression Kitchen Sink:",
            "button: open math keypad",
        ],
    },
    "image/basic": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "image/photo": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "image/long-description": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "image/diagram": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "label-image/text": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "label-image/math": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
    "interactive-graph/point": {
        why:
            "Web's unnamed button is the graph's \"add a point\" target " +
            "for unlimited point graphs; this graph has a fixed number of " +
            "points, and native has no equivalent control.",
        webOnly: ["button: "],
    },
    "graded-group/basic": {
        why:
            toggles +
            " Web also renders the hint's static categorizer, which native " +
            "shows only when hints are asked for.",
        webOnly: [
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
            "button: True",
            "button: False",
        ],
        nativeOnly: [
            "toggle: True",
            "toggle: False",
            "toggle: True",
            "toggle: False",
            "toggle: True",
            "toggle: False",
            "toggle: True",
            "toggle: False",
        ],
    },
    "video/basic": {
        why: "Native doesn't link to a video transcript page yet.",
        webOnly: ["link: See video transcript"],
    },
    "categorizer/basic": {
        why: `${toggles} ${zoom}`,
        webOnly: [
            "button: No relationship",
            "button: Positive linear relationship",
            "button: Negative linear relationship",
            "button: Nonlinear relationship",
            "button: No relationship",
            "button: Positive linear relationship",
            "button: Negative linear relationship",
            "button: Nonlinear relationship",
            "button: Make image bigger.",
            "button: Make image bigger.",
        ],
        nativeOnly: [
            "toggle: No relationship",
            "toggle: Positive linear relationship",
            "toggle: Negative linear relationship",
            "toggle: Nonlinear relationship",
            "toggle: No relationship",
            "toggle: Positive linear relationship",
            "toggle: Negative linear relationship",
            "toggle: Nonlinear relationship",
        ],
    },
    "stress/markdown": {
        why: zoom,
        webOnly: ["button: Make image bigger."],
    },
};
