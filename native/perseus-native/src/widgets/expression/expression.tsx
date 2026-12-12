import {MathInput} from "@math-blocks/react-native";
import * as React from "react";
import {StyleSheet, Text, View} from "react-native";

import {useItemStore, useWidgetInput} from "../../store/hooks";
import {colors, spacing, typography} from "../../ui/theme";

import {inputFromMath, mathFromInput} from "./expression-input";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusExpressionWidgetOptions} from "@khanacademy/perseus-core";
import type * as Editor from "@math-blocks/editor";

/**
 * The expression widget: a math input, with math-blocks' keypad, whose
 * TeX is the answer that KAS grades.
 *
 * The editor keeps its own state (the cursor, the selection, undo), so it
 * gets new math only when the stored answer changes from outside, such as
 * a reset or a restored answer, not when it changes from typing.
 */
function Expression({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusExpressionWidgetOptions>) {
    const {input, setInput} = useWidgetInput<string>(widgetId);
    const reviewMode = useItemStore((s) => s.ui.reviewMode);

    // The answer the editor's math stands for, and that math.
    const [editor, setEditor] = React.useState(() => ({
        input,
        math: mathFromInput(input),
    }));
    if (input !== editor.input) {
        setEditor({input, math: mathFromInput(input)});
    }

    const onChange = (state: Editor.State) => {
        const next = inputFromMath(state.row);
        if (next !== editor.input) {
            // Keep the editor's math: it's already showing this answer.
            setEditor({input: next, math: editor.math});
            setInput(next);
        }
    };

    const label = options.ariaLabel || options.visibleLabel || "Math input";
    return (
        <View style={styles.container}>
            {options.visibleLabel ? (
                <Text style={styles.label}>{options.visibleLabel}</Text>
            ) : null}
            <MathInput
                math={editor.math}
                onChange={onChange}
                disabled={isStatic || reviewMode}
                fontSize={typography.fontSize}
                aria-label={label}
                testID={`expression-${widgetId}`}
                style={styles.input}
            />
        </View>
    );
}

export const expressionWidget: NativeWidget<PerseusExpressionWidgetOptions> = {
    type: "expression",
    component: Expression,
    inline: true,
    applyAction: (input: string, action) =>
        action.type === "enter-math"
            ? inputFromMath(mathFromInput(action.tex))
            : input,
};

const styles = StyleSheet.create({
    container: {marginVertical: spacing.xxSmall},
    label: {
        color: colors.text,
        fontFamily: typography.fontFamily.regular,
        fontSize: 14,
        marginBottom: spacing.xxSmall,
    },
    input: {minWidth: 128},
});
