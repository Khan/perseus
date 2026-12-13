import {getWidgetIdsFromContent} from "@khanacademy/perseus-core";
import {parse} from "@khanacademy/pure-markdown";
import * as React from "react";
import {View} from "react-native";

import {Block} from "./content/block-content";
import {OverlayHost} from "./ui/overlay";
import {typography, usePerseusTheme} from "./ui/theme";
import {WidgetSlot} from "./widget-slot";
import {isWidgetInline} from "./widgets/registry";

import type {ContentContext, ImageSizes, MarkdownNode} from "./content/types";
import type {PerseusWidgetsMap} from "@khanacademy/perseus-core";

const parsed = new Map<string, ReadonlyArray<MarkdownNode>>();
const MAX_PARSED = 500;

/** Parses Perseus markdown, cached by content. */
export function parseContent(content: string): ReadonlyArray<MarkdownNode> {
    const cached = parsed.get(content);
    if (cached != null) {
        return cached;
    }
    const tree: ReadonlyArray<MarkdownNode> = parse(content);
    if (parsed.size >= MAX_PARSED) {
        parsed.clear();
    }
    parsed.set(content, tree);
    return tree;
}

type Props = {
    /** Perseus markdown, with math and `[[☃ type id]]` widget placeholders. */
    readonly content: string;
    readonly widgets?: PerseusWidgetsMap;
    readonly images?: ImageSizes;
    readonly fontSize?: number;
    readonly color?: string;
    /** Where block math sits; radio choices put it at the start. */
    readonly blockMathAlign?: "center" | "start";
    /**
     * Leaves out the space after the last block, for content that sits in
     * a box of its own, like a radio choice.
     */
    readonly tightEnd?: boolean;
    /** Where lines of text sit: at the start, or centred. */
    readonly textAlign?: "start" | "center";
};

const NO_WIDGETS: PerseusWidgetsMap = {};
const NO_IMAGES: ImageSizes = {};

/**
 * Renders Perseus content: markdown, math and widgets. It reads no user
 * input itself; each widget subscribes to its own input in the item's
 * store, so typing in one widget re-renders only that widget.
 *
 * Renderers nest: radio choices, explanations and graded groups render
 * their content with this too, in the same item store.
 */
export const Renderer = React.memo(function Renderer({
    content,
    widgets = NO_WIDGETS,
    images = NO_IMAGES,
    fontSize = typography.fontSize,
    color,
    blockMathAlign = "center",
    tightEnd = false,
    textAlign = "start",
}: Props) {
    const theme = usePerseusTheme();
    const textColor = color ?? theme.colors.text;
    const tree = parseContent(content);
    // The web renderer numbers widgets in the order they come in content.
    const widgetIds = React.useMemo(
        () => getWidgetIdsFromContent(content),
        [content],
    );
    const context = React.useMemo<ContentContext>(
        () => ({
            renderWidget: (id) => (
                <WidgetSlot
                    widgetId={id}
                    widget={widgets[id]}
                    widgetIndex={Math.max(0, widgetIds.indexOf(id))}
                />
            ),
            isWidgetInline,
            images,
            fontSize,
            lineHeight: Math.round(
                (fontSize * typography.lineHeight) / typography.fontSize,
            ),
            color: textColor,
            blockMathAlign,
            textAlign,
        }),
        [
            widgets,
            widgetIds,
            images,
            fontSize,
            textColor,
            blockMathAlign,
            textAlign,
        ],
    );

    return (
        <OverlayHost>
            <View>
                {tree.map((node, i) => (
                    <Block
                        key={i}
                        node={node}
                        context={context}
                        contentKey={String(i)}
                        tight={tightEnd && i === tree.length - 1}
                    />
                ))}
            </View>
        </OverlayHost>
    );
});
