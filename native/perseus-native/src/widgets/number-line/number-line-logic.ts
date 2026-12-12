import {KhanMath, number as knumber} from "@khanacademy/kmath";

import type {
    PerseusNumberLineUserInput,
    PerseusNumberLineWidgetOptions,
    Relationship,
} from "@khanacademy/perseus-core";

/*
 * The number line's input logic, as web Perseus's number-line.tsx has it.
 * The web keeps it inside the widget; it's copied here as plain functions
 * so the store and scenarios can use it without rendering. kmath's
 * functions are the same ones the web calls, so the numbers match.
 */

export function getTickStep(
    range: readonly [number, number],
    numDivisions: number,
): number {
    return (range[1] - range[0]) / numDivisions;
}

/** Keeps the position on the line and snaps it to the nearest step. */
export function snapPosition(
    options: PerseusNumberLineWidgetOptions,
    tickStep: number,
    position: number,
): number {
    const [left, right] = options.range;
    const snapX = tickStep / options.snapDivisions;
    const x = Math.min(Math.max(position, left), right);
    return left + knumber.roundTo(x - left, snapX);
}

/** Moves the point, snapped, as a drag on the web does. */
export function movePoint(
    input: PerseusNumberLineUserInput,
    options: PerseusNumberLineWidgetOptions,
    position: number,
): PerseusNumberLineUserInput {
    const numLinePosition = snapPosition(
        options,
        getTickStep(options.range, input.numDivisions),
        position,
    );
    return numLinePosition === input.numLinePosition
        ? input
        : {...input, numLinePosition};
}

/** The step one press of an arrow key, or a screen reader swipe, moves. */
export function getSnapStep(
    input: PerseusNumberLineUserInput,
    options: PerseusNumberLineWidgetOptions,
): number {
    return (
        getTickStep(options.range, input.numDivisions) / options.snapDivisions
    );
}

const REVERSE: Record<Relationship, Relationship> = {
    eq: "eq",
    ge: "le",
    gt: "lt",
    le: "ge",
    lt: "gt",
};

const TOGGLE_STRICT: Record<Relationship, Relationship> = {
    eq: "eq",
    ge: "gt",
    gt: "ge",
    le: "lt",
    lt: "le",
};

/** "Switch direction": points the inequality the other way. */
export function reverseRel(
    input: PerseusNumberLineUserInput,
): PerseusNumberLineUserInput {
    return {...input, rel: REVERSE[input.rel]};
}

/** Opens or fills the circle: makes the inequality strict or not. */
export function toggleStrict(
    input: PerseusNumberLineUserInput,
): PerseusNumberLineUserInput {
    return {...input, rel: TOGGLE_STRICT[input.rel]};
}

/**
 * Sets the number of divisions from the tick control, as the web does: a
 * whole, positive number, with the point snapped to the new ticks. A
 * blank (0) changes nothing.
 */
export function setNumDivisions(
    input: PerseusNumberLineUserInput,
    options: PerseusNumberLineWidgetOptions,
    value: number,
): PerseusNumberLineUserInput {
    const numDivisions = Math.abs(Math.round(value));
    if (numDivisions === 0 || Number.isNaN(numDivisions)) {
        return input;
    }
    return {
        ...input,
        numDivisions,
        numLinePosition: snapPosition(
            options,
            getTickStep(options.range, numDivisions),
            input.numLinePosition,
        ),
    };
}

/** Whether the options make a line that can be drawn, as on the web. */
export function isValidNumberLine(
    options: PerseusNumberLineWidgetOptions,
    input: PerseusNumberLineUserInput | undefined,
): boolean {
    const {range, divisionRange, snapDivisions} = options;
    const x = input?.numLinePosition ?? range[0];
    return (
        range[0] < range[1] &&
        knumber.sign(x - range[0]) >= 0 &&
        knumber.sign(x - range[1]) <= 0 &&
        divisionRange[0] < divisionRange[1] &&
        0 < (input?.numDivisions ?? 0) &&
        0 < snapDivisions
    );
}

export type Tick = {
    readonly value: number;
    /** The label ends are drawn thicker and in blue. */
    readonly highlighted: boolean;
    /** The label as TeX, or null for no label. */
    readonly label: string | null;
};

function formatImproper(n: number, d: number): string {
    return d === 1 ? `${n}` : `\\dfrac{${n}}{${d}}`;
}

function formatMixed(n: number, d: number): string {
    if (n < 0) {
        return "-" + formatMixed(-n, d);
    }
    const w = Math.floor(n / d);
    if (w === 0) {
        return formatImproper(n, d);
    }
    if (n - w * d === 0) {
        return `${w}`;
    }
    return w + formatImproper(n - w * d, d);
}

function formatLabel(
    value: number,
    labelStyle: PerseusNumberLineWidgetOptions["labelStyle"],
    base: number | undefined,
): string {
    if (labelStyle === "decimal") {
        return `${Math.round(value * 100) / 100}`;
    }
    const [n, d] = KhanMath.toFraction(value);
    if (labelStyle === "improper") {
        return formatImproper(n, d);
    }
    if (labelStyle === "mixed") {
        return formatMixed(n, d);
    }
    // Non-reduced: every fraction over the same denominator.
    const factor = Math.floor((base ?? d) / d);
    return formatImproper(n * factor, base ?? d);
}

/**
 * The tick marks and their labels, as the web's TickMarks draws them:
 * one per division, plus the ends of the range and of the labels.
 */
export function getTicks(
    options: PerseusNumberLineWidgetOptions,
    numDivisions: number,
): ReadonlyArray<Tick> {
    const {range, labelRange, labelStyle, labelTicks} = options;
    const tickStep = getTickStep(range, numDivisions);
    if (!Number.isFinite(tickStep) || tickStep <= 0) {
        return [];
    }
    const leftLabel = labelRange[0] ?? range[0];
    const rightLabel = labelRange[1] ?? range[1];

    let base: number | undefined;
    if (labelStyle === "non-reduced") {
        const fractions = [leftLabel, rightLabel];
        for (let i = 0; i <= numDivisions; i++) {
            fractions.push(range[0] + i * tickStep);
        }
        base = fractions
            .map((x) => knumber.toFraction(x)[1])
            .reduce((x, y) => KhanMath.getLCM(x, y));
    }

    const initial = [...Array(Math.round(numDivisions)).keys()].map(
        (i) => range[0] + i * tickStep,
    );
    const all = [
        ...new Set([...initial, leftLabel, rightLabel, ...range]),
    ].sort((a, b) => a - b);

    return all.map((value) => {
        const highlighted = value === leftLabel || value === rightLabel;
        return {
            value,
            highlighted,
            label:
                labelTicks || highlighted
                    ? formatLabel(value, labelStyle, base)
                    : null,
        };
    });
}
