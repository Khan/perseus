import * as React from "react";
import {Text, View} from "react-native";

import {ContentImage} from "../../content/content-image";
import {Renderer} from "../../renderer";
import {strings} from "../../strings";
import {Sheet} from "../../ui/sheet";
import {createThemedStyles, spacing, usePerseusTheme} from "../../ui/theme";
import * as WonderBlocks from "../../wonderblocks-rn";

import type {NativeWidget, NativeWidgetProps} from "../registry";
import type {PerseusImageWidgetOptions} from "@khanacademy/perseus-core";

const CAPTION_FONT_SIZE = 15;

/**
 * The image widget: an image or graphie with an optional title above it,
 * and a caption and a long description below it, as on the web. The long
 * description opens in a sheet from an "Explore image" button.
 *
 * Not ported yet: the web's zoom, GIF play controls and graphie labels
 * (`labels`, `range`, `box`), which wait on graphie support.
 */
function ImageWidget({options}: NativeWidgetProps<PerseusImageWidgetOptions>) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const [exploring, setExploring] = React.useState(false);
    const {backgroundImage, title, caption, longDescription, decorative, alt} =
        options;
    const url = backgroundImage.url;
    const sizes = React.useMemo(() => {
        const {width, height} = backgroundImage;
        if (url == null || width == null || height == null) {
            return {};
        }
        let scale = options.scale;
        if (!(scale > 0) || !Number.isFinite(scale)) {
            scale = 1;
        }
        return {[url]: {width: width * scale, height: height * scale}};
    }, [url, backgroundImage, options.scale]);
    if (url == null || url === "") {
        return null;
    }

    // As on the web: a decorative image, or one whose caption says the
    // same as its alt text, is hidden from screen readers.
    const hidden = decorative === true || alt == null || alt === caption;
    const image = (
        <View
            aria-hidden={hidden}
            importantForAccessibility={hidden ? "no-hide-descendants" : "auto"}
        >
            <ContentImage url={url} alt={hidden ? "" : alt} sizes={sizes} />
        </View>
    );
    if (decorative === true) {
        return <View style={styles.figure}>{image}</View>;
    }

    return (
        <View style={styles.figure}>
            {title ? (
                <View style={styles.title}>
                    <Renderer content={title} textAlign="center" tightEnd />
                </View>
            ) : null}
            {image}
            {caption || longDescription ? (
                <View style={styles.infoArea}>
                    {longDescription ? (
                        <WonderBlocks.Button
                            kind="secondary"
                            size="small"
                            title={strings.imageExploreButton}
                            accessibilityLabel={
                                strings.imageExploreButtonAriaLabel
                            }
                            icon={{name: "info"}}
                            onPress={() => setExploring(true)}
                            style={styles.explore}
                        />
                    ) : null}
                    {caption ? (
                        <View style={styles.caption}>
                            <Renderer
                                content={caption}
                                fontSize={CAPTION_FONT_SIZE}
                                color={colors.subtle}
                                tightEnd
                            />
                        </View>
                    ) : null}
                </View>
            ) : null}
            {longDescription ? (
                <Sheet
                    visible={exploring}
                    title={title || strings.imageExploreButton}
                    onClose={() => setExploring(false)}
                >
                    {image}
                    <Text style={styles.descriptionLabel} role="heading">
                        {strings.imageDescriptionLabel}
                    </Text>
                    <Renderer content={longDescription} />
                </Sheet>
            ) : null}
        </View>
    );
}

export const imageWidget: NativeWidget<PerseusImageWidgetOptions> = {
    type: "image",
    component: ImageWidget,
};

const useStyles = createThemedStyles((colors) => ({
    figure: {alignSelf: "flex-start", maxWidth: "100%"},
    title: {
        borderTopWidth: 1,
        borderTopColor: colors.faintBorder,
        paddingVertical: spacing.medium,
    },
    infoArea: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: spacing.medium,
        paddingBottom: spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: colors.faintBorder,
    },
    explore: {marginRight: spacing.small},
    caption: {flex: 1, paddingHorizontal: spacing.medium},
    descriptionLabel: {
        fontWeight: "bold",
        fontSize: 16,
        color: colors.text,
        marginTop: spacing.medium,
        marginBottom: spacing.xSmall,
    },
}));
