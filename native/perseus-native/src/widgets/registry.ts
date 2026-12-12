import type {WidgetPath} from "../store/item-store";
import type {ScenarioWidgetAction} from "@internal/perseus-native-samples";
import type * as React from "react";

/** What every widget component gets. Input comes from `useWidgetInput`. */
export type NativeWidgetProps<Options = any> = {
    readonly widgetId: string;
    readonly path: WidgetPath;
    readonly options: Options;
    /** A static widget shows its correct answer and can't be changed. */
    readonly isStatic: boolean;
    /**
     * Where the widget comes in its content, from 0. With the problem
     * number, it seeds the widget's shuffle, as on the web.
     */
    readonly widgetIndex: number;
};

export type NativeWidget<Options = any> = {
    readonly type: string;
    readonly component: React.ComponentType<NativeWidgetProps<Options>>;
    /**
     * Whether the widget sits in a line of text, like a dropdown or a
     * numeric input. Others take a line of their own.
     */
    readonly inline?: boolean;
    /**
     * Applies a scenario's action to the widget's input, as the widget's UI
     * would, without rendering. Scenarios run through this headless, and
     * the UI tests check the widget makes the same change.
     */
    readonly applyAction?: (
        input: any,
        action: ScenarioWidgetAction,
        options: Options,
    ) => unknown;
};

const widgets = new Map<string, NativeWidget>();

export function registerWidget<Options>(widget: NativeWidget<Options>): void {
    widgets.set(widget.type, widget);
}

export function getWidget(type: string): NativeWidget | undefined {
    return widgets.get(type);
}

/**
 * Widgets that sit in a line of text on the web. This is the default for
 * types that aren't registered yet, so their placeholders sit where the
 * widget will.
 */
const INLINE_TYPES = new Set([
    "dropdown",
    "numeric-input",
    "input-number",
    "expression",
    "definition",
    "text-input",
]);

export function isWidgetInline(type: string): boolean {
    return widgets.get(type)?.inline ?? INLINE_TYPES.has(type);
}
