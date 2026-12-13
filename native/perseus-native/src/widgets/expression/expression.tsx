import {MathInput} from "@math-blocks/react-native";
import * as Typesetter from "@math-blocks/typesetter";
import * as React from "react";
import {Text, View} from "react-native";

import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";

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
    const styles = useStyles();
    const {colors, scheme} = usePerseusTheme();
    const {input, setInput} = useWidgetInput<string>(widgetId);
    const {readOnly} = useWidgetMode();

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
                disabled={isStatic || readOnly}
                fontSize={typography.fontSize}
                aria-label={label}
                color={colors.text}
                selectionColor={colors.selection}
                selectionHandleColor={colors.blue}
                // MathInput's default follows the device's color scheme,
                // which can differ from the theme the math is drawn in.
                loupeColor={colors.background}
                placeholderColors={
                    Typesetter.SceneGraph.PLACEHOLDER_COLORS[scheme]
                }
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

const useStyles = createThemedStyles((colors) => ({
    container: {marginVertical: spacing.xxSmall},
    label: {
        color: colors.text,
        fontFamily: typography.fontFamily.regular,
        fontSize: 14,
        marginBottom: spacing.xxSmall,
    },
    // MathInput picks its colours from the device's setting, not the
    // theme, so its box is given the theme's.
    input: {
        minWidth: 128,
        backgroundColor: colors.background,
        borderColor: colors.border,
    },
}));
