import {Errors} from "../error/errors";
import {PerseusError} from "../error/perseus-error";
import Registry from "../utils/registry";

import blankWidgetLogic from "./blank";
import categorizerWidgetLogic from "./categorizer";
import csProgramWidgetLogic from "./cs-program";
import definitionWidgetLogic from "./definition";
import dropdownWidgetLogic from "./dropdown";
import explanationWidgetLogic from "./explanation";
import expressionWidgetLogic from "./expression";
import fillInTheBlankWidgetLogic from "./fill-in-the-blank";
import freeResponseWidgetLogic from "./free-response";
import gradedGroupWidgetLogic from "./graded-group";
import gradedGroupSetWidgetLogic from "./graded-group-set";
import grapherWidgetLogic from "./grapher";
import groupWidgetLogic from "./group";
import iframeWidgetLogic from "./iframe";
import imageWidgetLogic from "./image";
import inputNumberWidgetLogic from "./input-number";
import interactionWidgetLogic from "./interaction";
import interactiveGraphWidgetLogic from "./interactive-graph";
import labelImageWidgetLogic from "./label-image";
import matcherWidgetLogic from "./matcher";
import matrixWidgetLogic from "./matrix";
import measurerWidgetLogic from "./measurer";
import numberLineWidgetLogic from "./number-line";
import numericInputWidgetLogic from "./numeric-input";
import ordererWidgetLogic from "./orderer";
import phetSimulationWidgetLogic from "./phet-simulation";
import plotterWidgetLogic from "./plotter";
import pythonProgramWidgetLogic from "./python-program";
import radioWidgetLogic from "./radio";
import sorterWidgetLogic from "./sorter";
import tableWidgetLogic from "./table";
import videoWidgetLogic from "./video";

import type {
    PublicWidgetOptionsFunction,
    SupportedAlignments,
    WidgetLogic,
} from "./logic-export.types";
import type {
    Alignment,
    PerseusWidget,
    PerseusWidgetOptions,
    PerseusWidgetsMap,
} from "../data-schema";
import type {UserInputMap} from "../validation.types";

const widgets = new Registry<WidgetLogic<any, any>>("Core widget registry");

export function registerWidget(type: string, logic: WidgetLogic<any, any>) {
    widgets.set(type, logic);
}

export function isWidgetRegistered(type: string) {
    const widgetLogic = widgets.get(type);
    return Boolean(widgetLogic);
}

export function getCurrentVersion(type: string) {
    const widgetLogic = widgets.get(type);
    return widgetLogic?.version || {major: 0, minor: 0};
}

// TODO(LEMS-2870): getPublicWidgetOptionsFunction/PublicWidgetOptionsFunction
// need better types
export const getPublicWidgetOptionsFunction = (
    type: string,
): PublicWidgetOptionsFunction => {
    return widgets.get(type)?.getPublicWidgetOptions ?? ((i: any) => i);
};

export function getDefaultWidgetOptions(type: string) {
    const widgetLogic = widgets.get(type);
    return widgetLogic?.defaultWidgetOptions || {};
}

/**
 * Returns the user input that a widget starts with, or undefined when the
 * widget has no user input (e.g. image, explanation).
 */
export function getStartUserInput(
    type: string,
    options: unknown,
    problemNum: number,
): unknown {
    return widgets.get(type)?.getStartUserInput?.(options, problemNum);
}

/**
 * Returns the correct user input for a widget, or undefined when the widget
 * can't give one.
 */
export function getCorrectUserInput(type: string, options: unknown): unknown {
    return widgets.get(type)?.getCorrectUserInput?.(options);
}

/**
 * Initialize the starting UserInput state for all the widgets in a renderer:
 * - for static widgets, that's the correct UserInput
 * - some widgets just like having something to start with
 * - some widgets use initial UserInput state as the "shuffled state"
 *   (which is why we need problemNum since it's the seed)
 *
 * This is the renderer-independent version of the web renderer's
 * `sharedInitializeUserInput`, so that other renderers (such as the React
 * Native one) start from exactly the same state.
 */
export function initializeUserInput(
    widgetOptions: PerseusWidgetsMap | undefined,
    problemNum: number,
): UserInputMap {
    const startUserInput: UserInputMap = {};

    if (!widgetOptions) {
        return startUserInput;
    }

    Object.entries(widgetOptions).forEach(([id, widgetInfo]) => {
        const logic = widgets.get(widgetInfo.type);
        if (widgetInfo.static && logic?.getCorrectUserInput) {
            // eslint-disable-next-line no-restricted-syntax -- the registry is untyped
            startUserInput[id] = logic.getCorrectUserInput(
                widgetInfo.options,
            ) as any;
        } else if (logic?.getStartUserInput) {
            // eslint-disable-next-line no-restricted-syntax -- the registry is untyped
            startUserInput[id] = logic.getStartUserInput(
                widgetInfo.options,
                problemNum ?? 0,
            ) as any;
        }
    });

    return startUserInput;
}

export function isAccessible(
    type: string,
    widgetOptions: PerseusWidgetOptions,
): boolean {
    const accessible = widgets.get(type)?.accessible;
    return typeof accessible === "function"
        ? accessible(widgetOptions)
        : !!accessible;
}

export const traverseChildWidgets = (
    widgetInfo: PerseusWidget,
    traverseRenderer: any,
): PerseusWidget => {
    if (!traverseRenderer) {
        throw new PerseusError(
            "traverseRenderer must be provided, but was not",
            Errors.Internal,
        );
    }

    // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
    if (!widgetInfo || !widgetInfo.type || !widgets.get(widgetInfo.type)) {
        return widgetInfo;
    }

    const widgetExports = widgets.get(widgetInfo.type);
    const props = widgetInfo.options;

    if (widgetExports?.traverseChildWidgets != null && props != null) {
        const newProps = widgetExports.traverseChildWidgets(
            props,
            traverseRenderer,
        );
        return {...widgetInfo, options: newProps};
    }
    return widgetInfo;
};

/**
 * Handling for the optional alignments for widgets
 * See widget-container.jsx for details on how alignments are implemented.
 */

/**
 * Returns the list of supported alignments for the given (string) widget
 * type. This is used primarily at editing time to display the choices
 * for the user.
 *
 * Supported alignments are given as an array of strings in the exports of
 * a widget's module.
 */
export const getSupportedAlignments = (type: string): SupportedAlignments => {
    const widgetLogic = widgets.get(type);
    return widgetLogic?.supportedAlignments ?? ["block"];
};

/**
 * For the given (string) widget type, determine the default alignment for
 * the widget. This is used at rendering time to go from "default" alignment
 * to the actual alignment displayed on the screen.
 *
 * The default alignment is given either as a string (called
 * `defaultAlignment`) or a function (called `getDefaultAlignment`) on
 * the exports of a widget's module.
 */
export const getDefaultAlignment = (type: string): Alignment => {
    return widgets.get(type)?.supportedAlignments?.[0] ?? "block";
};

/**
 * Returns true if the widget should render inline with surrounding content.
 * Uses the widget's default alignment when no alignment is given.
 */
export const isInlineWidget = (
    type: string,
    alignment?: Alignment,
): boolean => {
    if (alignment == null) {
        alignment = getDefaultAlignment(type);
    }
    return alignment.startsWith("inline");
};

/**
 * Returns the CSS class name corresponding to the specified widget alignment.
 * Uses explicit mapping to make it easy to locate related CSS style definitions.
 */
export function getAlignmentClassName(alignment: Alignment): string {
    switch (alignment) {
        case "block":
            return " widget-block";
        case "inline-block":
            return " widget-inline-block";
        case "inline":
            return " widget-inline";
        case "wrap-left":
            return " widget-wrap-left";
        case "wrap-right":
            return " widget-wrap-right";
        case "full-width":
            return " widget-full-width";
        default:
            alignment satisfies never;
            throw new Error(`Invalid alignment: ${alignment}`);
    }
}

/**
 * We use a function here rather than registering widgets
 * at the top-level of the file to avoid circular dependencies.
 * Logic that needs core widget functionality
 * (like a prod or in tests)
 * need to call this function before trying to use that logic.
 */
export function registerCoreWidgets() {
    const widgets = [
        blankWidgetLogic,
        categorizerWidgetLogic,
        csProgramWidgetLogic,
        definitionWidgetLogic,
        dropdownWidgetLogic,
        explanationWidgetLogic,
        expressionWidgetLogic,
        fillInTheBlankWidgetLogic,
        freeResponseWidgetLogic,
        gradedGroupWidgetLogic,
        gradedGroupSetWidgetLogic,
        grapherWidgetLogic,
        groupWidgetLogic,
        iframeWidgetLogic,
        imageWidgetLogic,
        inputNumberWidgetLogic,
        interactionWidgetLogic,
        interactiveGraphWidgetLogic,
        labelImageWidgetLogic,
        matcherWidgetLogic,
        matrixWidgetLogic,
        measurerWidgetLogic,
        numberLineWidgetLogic,
        numericInputWidgetLogic,
        ordererWidgetLogic,
        phetSimulationWidgetLogic,
        plotterWidgetLogic,
        pythonProgramWidgetLogic,
        radioWidgetLogic,
        sorterWidgetLogic,
        tableWidgetLogic,
        videoWidgetLogic,
    ];

    widgets.forEach((w) => {
        // eslint-disable-next-line no-restricted-syntax
        registerWidget(w.name, w as WidgetLogic<any, any>);
    });
}
