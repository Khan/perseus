/**
 * Finds every string that production code hands to KAS in a piece of
 * Perseus content, including widgets nested inside other widgets.
 */
import {isJsonObject} from "./content";

import type {ContentUnit, JsonObject} from "./content";

export type AnswerForm = {value: string; form: boolean; simplify: boolean};

/**
 * An expression widget's answer forms. Scoring parses each with the widget's
 * `functions` and compares learner input against it; the linter checks
 * `isSimplified` on forms that require simplification.
 */
export type ExpressionCase = {
    kind: "expression";
    location: string;
    forms: AnswerForm[];
    functions: string[];
};

/**
 * A string a graph evaluates: an interaction element's function, parametric
 * or coordinate, or a locked function's equation. Graphs parse it without
 * options for `eval` and `getVars`, and compile it with `functions`.
 * `variables` take each value of the evaluation grid together.
 */
export type GraphCase = {
    kind: "graph";
    location: string;
    value: string;
    functions: string[];
    variables: string[];
};

export type KasCase = ExpressionCase | GraphCase;

const interactionStringOptions = [
    "value",
    "x",
    "y",
    "rangeMin",
    "rangeMax",
    "coordX",
    "coordY",
    "startX",
    "startY",
    "endX",
    "endY",
    "constraintXMin",
    "constraintXMax",
    "constraintYMin",
    "constraintYMax",
    "constraintFn",
    "width",
    "height",
];

function stringList(value: unknown): string[] {
    if (!Array.isArray(value)) {
        return [];
    }
    return value.filter((item) => typeof item === "string");
}

function answerForm(value: unknown): AnswerForm | null {
    if (!isJsonObject(value) || typeof value.value !== "string") {
        return null;
    }
    return {
        value: value.value,
        form: value.form === true,
        simplify: value.simplify === true,
    };
}

function expressionCase(
    options: JsonObject,
    location: string,
): ExpressionCase | null {
    const forms: AnswerForm[] = [];
    if (Array.isArray(options.answerForms)) {
        for (const item of options.answerForms) {
            const form = answerForm(item);
            if (form != null) {
                forms.push(form);
            }
        }
    } else {
        // Expression widgets saved before answer forms existed keep a single
        // answer in their options, which the widget parser upgrades.
        const form = answerForm(options);
        if (form != null) {
            forms.push(form);
        }
    }
    if (forms.length === 0) {
        return null;
    }
    return {
        kind: "expression",
        location,
        forms,
        functions: stringList(options.functions),
    };
}

function interactionCases(options: JsonObject, location: string): GraphCase[] {
    const elements = Array.isArray(options.elements)
        ? options.elements.filter(isJsonObject)
        : [];
    const functions = elements.flatMap((element) =>
        element.type === "function" &&
        isJsonObject(element.options) &&
        typeof element.options.funcName === "string"
            ? [element.options.funcName]
            : [],
    );
    const cases: GraphCase[] = [];
    for (const element of elements) {
        const elementOptions = element.options;
        if (!isJsonObject(elementOptions)) {
            continue;
        }
        for (const key of interactionStringOptions) {
            const value = elementOptions[key];
            if (typeof value === "string" && value !== "") {
                cases.push({
                    kind: "graph",
                    location: `${location} ${String(element.key)}.${key}`,
                    value,
                    functions,
                    variables: ["x", "y", "t"],
                });
            }
        }
    }
    return cases;
}

function lockedFunctionCases(
    options: JsonObject,
    location: string,
): GraphCase[] {
    const figures = Array.isArray(options.lockedFigures)
        ? options.lockedFigures.filter(isJsonObject)
        : [];
    return figures.flatMap((figure, index): GraphCase[] =>
        figure.type === "function" &&
        typeof figure.equation === "string" &&
        (figure.directionalAxis === "x" || figure.directionalAxis === "y")
            ? [
                  {
                      kind: "graph",
                      location: `${location} lockedFigures[${index}]`,
                      value: figure.equation,
                      functions: [],
                      variables: [figure.directionalAxis],
                  },
              ]
            : [],
    );
}

function widgetCases(
    type: unknown,
    options: JsonObject,
    location: string,
): KasCase[] {
    switch (type) {
        case "expression": {
            const found = expressionCase(options, location);
            return found == null ? [] : [found];
        }
        case "interaction":
            return interactionCases(options, location);
        case "interactive-graph":
            return lockedFunctionCases(options, location);
        default:
            return [];
    }
}

function walk(value: unknown, location: string, cases: KasCase[]): void {
    if (Array.isArray(value)) {
        for (const item of value) {
            walk(item, location, cases);
        }
        return;
    }
    if (!isJsonObject(value)) {
        return;
    }
    const widgets = value.widgets;
    const widgetIds = isJsonObject(widgets) ? Object.keys(widgets) : [];
    for (const [key, child] of Object.entries(value)) {
        if (key !== "widgets") {
            walk(child, location, cases);
        }
    }
    if (!isJsonObject(widgets)) {
        return;
    }
    for (const id of widgetIds) {
        const widget = widgets[id];
        if (!isJsonObject(widget)) {
            continue;
        }
        const widgetLocation = `${location} [${id}]`;
        if (isJsonObject(widget.options)) {
            cases.push(
                ...widgetCases(widget.type, widget.options, widgetLocation),
            );
        }
        // Widgets such as graded-group hold whole renderers, with widgets
        // of their own, in their options.
        walk(widget, widgetLocation, cases);
    }
}

export function extractCases(unit: ContentUnit): KasCase[] {
    const cases: KasCase[] = [];
    walk(unit.root, unit.location, cases);
    return cases;
}
