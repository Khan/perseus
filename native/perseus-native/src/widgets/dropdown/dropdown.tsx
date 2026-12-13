import * as React from "react";
import {Pressable, Text, View} from "react-native";

import {Renderer} from "../../renderer";
import {useWidgetInput, useWidgetMode} from "../../store/hooks";
import {strings} from "../../strings";
import {Sheet} from "../../ui/sheet";
import {SheetChoices} from "../../ui/sheet-choices";
import {
    createThemedStyles,
    spacing,
    typography,
    usePerseusTheme,
} from "../../ui/theme";
import * as WonderBlocks from "../../wonderblocks-rn";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {
    PerseusDropdownUserInput,
    PerseusDropdownWidgetOptions,
} from "@khanacademy/perseus-core";

/**
 * The dropdown widget: a button in a line of content showing the chosen
 * option, or the placeholder, that opens the options in a sheet, in place
 * of the web's popover.
 *
 * The stored value is the chosen option's position counting from 1, and
 * 0 for none, as on the web.
 */
function Dropdown({
    widgetId,
    options,
    isStatic,
}: NativeWidgetProps<PerseusDropdownWidgetOptions>) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const {input, setInput} =
        useWidgetInput<PerseusDropdownUserInput>(widgetId);
    const {readOnly} = useWidgetMode();
    const disabled = isStatic || readOnly;
    const [open, setOpen] = React.useState(false);
    const value = input?.value ?? 0;
    const choices = options.choices.map((choice) => choice.content);
    const chosen = value > 0 ? choices[value - 1] : undefined;
    const shown = chosen ?? options.placeholder ?? "";
    const label =
        options.ariaLabel || options.visibleLabel || strings.selectAnAnswer;

    return (
        <View style={styles.container}>
            {options.visibleLabel ? (
                <Text style={styles.visibleLabel}>{options.visibleLabel}</Text>
            ) : null}
            <Pressable
                testID={`dropdown-${widgetId}`}
                role="combobox"
                aria-label={label}
                aria-expanded={open}
                aria-disabled={disabled}
                accessibilityValue={{text: chosen ?? ""}}
                disabled={disabled}
                onPress={() => setOpen(true)}
                style={({pressed}) => [
                    styles.trigger,
                    pressed ? styles.pressed : null,
                    disabled ? styles.disabled : null,
                ]}
            >
                <View style={styles.value}>
                    {shown === "" ? (
                        <Text style={styles.empty}> </Text>
                    ) : (
                        <Renderer
                            content={shown}
                            color={chosen == null ? colors.subtle : colors.text}
                            blockMathAlign="start"
                            tightEnd
                        />
                    )}
                </View>
                <WonderBlocks.Icon
                    icon="caret_down_small"
                    color={colors.text}
                />
            </Pressable>
            <Sheet visible={open} title={label} onClose={() => setOpen(false)}>
                <SheetChoices
                    choices={choices}
                    isChecked={(i) => i + 1 === value}
                    multiple={false}
                    onPress={(i) => {
                        setInput({value: i + 1});
                        setOpen(false);
                    }}
                    testIDPrefix={`dropdown-${widgetId}-option`}
                />
            </Sheet>
        </View>
    );
}

export const dropdownWidget: NativeWidget<PerseusDropdownWidgetOptions> = {
    type: "dropdown",
    component: Dropdown,
    inline: true,
    applyAction: (input: PerseusDropdownUserInput, action) =>
        action.type === "select-option" ? {value: action.optionIndex} : input,
};

const useStyles = createThemedStyles((colors) => ({
    container: {marginVertical: spacing.xxSmall},
    visibleLabel: {
        fontFamily: typography.fontFamily.bold,
        fontWeight: "bold",
        fontSize: 16,
        color: colors.text,
        marginBottom: spacing.xxSmall,
    },
    trigger: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: spacing.xSmall,
        minHeight: 40,
        minWidth: 80,
        paddingHorizontal: spacing.small,
        paddingVertical: spacing.xxSmall,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 4,
        backgroundColor: colors.background,
    },
    pressed: {backgroundColor: colors.offWhite},
    disabled: {
        backgroundColor: colors.offWhite,
        borderColor: colors.faintBorder,
    },
    value: {flexShrink: 1},
    empty: {fontSize: typography.fontSize},
}));
