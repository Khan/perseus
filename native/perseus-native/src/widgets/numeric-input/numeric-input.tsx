import * as React from "react";
import {Platform, TextInput, useWindowDimensions, View} from "react-native";

import {Renderer} from "../../renderer";
import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {Overlay} from "../../ui/overlay";
import {createThemedStyles, spacing, typography} from "../../ui/theme";

import {getNumericInputExamples} from "./numeric-input-examples";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusNumericInputUserInput,
    PerseusNumericInputWidgetOptions,
} from "@khanacademy/perseus-core";

/**
 * A keyboard with digits and the signs a number answer needs: minus, the
 * decimal point, `/` for fractions, and `%`. iOS's number pad has no minus
 * or `/`, so it gets the numbers-and-punctuation keyboard; Android's
 * keyboards with digits lack `/`, so it gets the default one.
 */
const KEYBOARD_TYPE = Platform.select({
    ios: "numbers-and-punctuation",
    default: "default",
} as const);

/**
 * The numeric input widget: a text field in a line of content, whose text
 * perseus-score reads as an integer, decimal, fraction, mixed number,
 * percent or multiple of pi.
 *
 * While it has the focus, a box under it gives examples of the forms the
 * answer may take, when the content creator limited them, as the web's
 * tooltip does.
 */
function NumericInput({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusNumericInputWidgetOptions>) {
    const styles = useStyles();
    const {input, setInput} =
        useWidgetInput<PerseusNumericInputUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const [focused, setFocused] = React.useState(false);
    // How far left to move the examples box so it stays on screen.
    const [examplesShift, setExamplesShift] = React.useState(0);
    const containerRef = React.useRef<React.ComponentRef<typeof View>>(null);
    const {width: windowWidth} = useWindowDimensions();
    const examples = React.useMemo(
        () => getNumericInputExamples(options),
        [options],
    );

    const label = options.labelText || strings.yourAnswerLabel;
    const editable = !isStatic && !readOnly;
    return (
        <View ref={containerRef}>
            <TextInput
                testID={`numeric-input-${widgetId}`}
                value={input?.currentValue ?? ""}
                onChangeText={(text) => setInput({currentValue: text})}
                onFocus={() => {
                    setFocused(true);
                    containerRef.current?.measureInWindow((x) => {
                        const overflow =
                            x + EXAMPLES_WIDTH + spacing.medium - windowWidth;
                        setExamplesShift(Math.min(Math.max(overflow, 0), x));
                    });
                }}
                onBlur={() => setFocused(false)}
                editable={editable}
                aria-label={label}
                aria-disabled={!editable}
                accessibilityHint={examples?.spoken}
                keyboardType={KEYBOARD_TYPE}
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                style={[
                    styles.input,
                    options.size === "small" ? styles.small : null,
                    {textAlign: options.textAlign ?? "left"},
                    focused ? styles.focused : null,
                    editable ? null : styles.disabled,
                ]}
            />
            {focused && examples != null ? (
                // In the item's top layer, so the content after the input
                // doesn't draw over it.
                <Overlay anchor={containerRef}>
                    <View
                        style={[styles.examples, {left: -examplesShift}]}
                        aria-hidden
                    >
                        <Renderer
                            content={examples.content}
                            fontSize={15}
                            tightEnd
                        />
                    </View>
                </Overlay>
            ) : null}
        </View>
    );
}

export const numericInputWidget: NativeWidget<PerseusNumericInputWidgetOptions> =
    {
        type: "numeric-input",
        component: NumericInput,
        inline: true,
        applyAction: (input: PerseusNumericInputUserInput, action) =>
            action.type === "type-text" ? {currentValue: action.text} : input,
    };

const EXAMPLES_WIDTH = 280;

const useStyles = createThemedStyles((colors) => ({
    input: {
        width: 128,
        minHeight: 40,
        paddingHorizontal: spacing.xSmall,
        paddingVertical: spacing.xxSmall,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 4,
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize,
    },
    small: {width: 64},
    // The blue border shows the focus, in place of the web's outline.
    focused: {
        borderColor: colors.blue,
        borderWidth: 2,
        outlineColor: "transparent",
    },
    disabled: {backgroundColor: colors.offWhite, color: colors.subtle},
    examples: {
        position: "absolute",
        top: "100%",
        marginTop: spacing.xxSmall,
        width: EXAMPLES_WIDTH,
        padding: spacing.small,
        borderRadius: 4,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.faintBorder,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 4},
        elevation: 6,
    },
}));
