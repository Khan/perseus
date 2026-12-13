import * as React from "react";
import {Pressable, Text} from "react-native";

import {Renderer} from "../../renderer";
import {strings} from "../../strings";
import {Sheet} from "../../ui/sheet";
import {createThemedStyles, typography} from "../../ui/theme";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusDefinitionWidgetOptions} from "@khanacademy/perseus-core";

/**
 * The definition widget: a word in a line of text that shows its
 * definition when tapped. The definition opens in a sheet, in place of
 * the web's popover. A sheet covers the page, so only one definition is
 * open at a time, as the web's DefinitionContext ensures.
 *
 * It takes no input.
 */
function Definition({
    widgetId,
    options,
}: NativeWidgetProps<PerseusDefinitionWidgetOptions>) {
    const styles = useStyles();
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <Pressable
                testID={`definition-${widgetId}`}
                role="button"
                aria-label={strings.definitionIdentifier(options.togglePrompt)}
                onPress={() => setOpen(true)}
            >
                {({pressed}) => (
                    <Text
                        style={[styles.word, pressed ? styles.pressed : null]}
                    >
                        {options.togglePrompt}
                    </Text>
                )}
            </Pressable>
            <Sheet
                visible={open}
                title={options.togglePrompt}
                onClose={() => setOpen(false)}
            >
                <Renderer content={options.definition} tightEnd />
            </Sheet>
        </>
    );
}

export const definitionWidget: NativeWidget<PerseusDefinitionWidgetOptions> = {
    type: "definition",
    component: Definition,
    inline: true,
};

const useStyles = createThemedStyles((colors) => ({
    word: {
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize,
        lineHeight: typography.lineHeight,
        color: colors.blue,
        // The web underlines the word only on hover or focus. There's no
        // hover on a phone, so a dotted line always marks it as tappable.
        textDecorationLine: "underline",
        textDecorationStyle: "dotted",
        textDecorationColor: colors.blue,
    },
    pressed: {backgroundColor: colors.blueLight},
}));
