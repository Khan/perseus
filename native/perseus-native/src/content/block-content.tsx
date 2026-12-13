import * as React from "react";
import {ScrollView, Text, View} from "react-native";

import {TeXMath} from "../math/tex-math";
import {createThemedStyles, spacing, typography} from "../ui/theme";

import {InlineContent} from "./inline-content";
import {Table} from "./table";

import type {ContentContext, MarkdownNode} from "./types";

const BLOCK_TYPES = new Set([
    "paragraph",
    "blockMath",
    "heading",
    "list",
    "table",
    "titledTable",
    "codeBlock",
    "blockQuote",
    "hr",
]);

/** Whether a node is a block, rather than inline content like text. */
export function isBlockNode(node: MarkdownNode): boolean {
    return BLOCK_TYPES.has(node.type);
}

/**
 * Renders a list of nodes that may mix blocks and inline content, as list
 * items and table cells do: runs of inline nodes become one paragraph.
 */
export function MixedContent({
    nodes,
    context,
    contentKey,
}: {
    nodes: ReadonlyArray<MarkdownNode>;
    context: ContentContext;
    contentKey: string;
}) {
    const children: Array<React.ReactNode> = [];
    let inline: Array<MarkdownNode> = [];
    const flush = () => {
        if (inline.length > 0) {
            const key = `${contentKey}.i${children.length}`;
            children.push(
                <InlineContent
                    key={key}
                    nodes={inline}
                    context={context}
                    contentKey={key}
                />,
            );
            inline = [];
        }
    };
    nodes.forEach((node, i) => {
        if (isBlockNode(node)) {
            flush();
            children.push(
                <Block
                    key={`${contentKey}.${i}`}
                    node={node}
                    context={context}
                    contentKey={`${contentKey}.${i}`}
                    tight
                />,
            );
        } else {
            inline.push(node);
        }
    });
    flush();
    return <>{children}</>;
}

const HEADING_SCALE: Record<number, number> = {
    1: 1.6,
    2: 1.4,
    3: 1.2,
    4: 1.1,
    5: 1,
    6: 1,
};

/** One block of content: a paragraph, block math, a list, a table, etc. */
export function Block({
    node,
    context,
    contentKey,
    tight = false,
}: {
    node: MarkdownNode;
    context: ContentContext;
    contentKey: string;
    /** Leaves out the space after the block, inside lists and tables. */
    tight?: boolean;
}) {
    const styles = useStyles();
    const spaced = tight ? null : styles.spaced;
    switch (node.type) {
        case "paragraph":
            return (
                <View style={spaced}>
                    <InlineContent
                        nodes={node.content}
                        context={context}
                        contentKey={contentKey}
                    />
                </View>
            );
        case "blockMath":
            if (context.blockMathAlign === "start") {
                // A short answer like `$-8$`: set it as a line of text, so
                // it lines up with choices that are text.
                return (
                    <View style={spaced}>
                        <InlineContent
                            nodes={[{type: "math", content: node.content}]}
                            context={context}
                            contentKey={contentKey}
                        />
                    </View>
                );
            }
            return (
                <View style={spaced}>
                    <TeXMath
                        tex={node.content}
                        display
                        fontSize={context.fontSize * 1.1}
                        color={context.color}
                    />
                </View>
            );
        case "heading": {
            const scale = HEADING_SCALE[node.level] ?? 1;
            return (
                <View role="heading" aria-level={node.level} style={spaced}>
                    <InlineContent
                        nodes={[{type: "strong", content: node.content}]}
                        context={{
                            ...context,
                            fontSize: context.fontSize * scale,
                            lineHeight: context.lineHeight * scale,
                        }}
                        contentKey={contentKey}
                    />
                </View>
            );
        }
        case "list":
            return (
                <View role="list" style={spaced}>
                    {node.items.map((item: Array<MarkdownNode>, i: number) => (
                        <View role="listitem" key={i} style={styles.item}>
                            <Text
                                style={[
                                    styles.bullet,
                                    {
                                        fontSize: context.fontSize,
                                        lineHeight: context.lineHeight,
                                        color: context.color,
                                    },
                                ]}
                            >
                                {node.ordered
                                    ? `${(node.start ?? 1) + i}.`
                                    : "•"}
                            </Text>
                            <View style={styles.itemContent}>
                                <MixedContent
                                    nodes={item}
                                    context={context}
                                    contentKey={`${contentKey}.${i}`}
                                />
                            </View>
                        </View>
                    ))}
                </View>
            );
        case "table":
            return (
                <View style={spaced}>
                    <Table
                        node={node}
                        context={context}
                        contentKey={contentKey}
                        CellContent={MixedContent}
                    />
                </View>
            );
        case "titledTable":
            return (
                <View style={spaced}>
                    <InlineContent
                        nodes={[{type: "strong", content: node.title}]}
                        context={context}
                        contentKey={`${contentKey}.title`}
                    />
                    <Table
                        node={node.table}
                        context={context}
                        contentKey={contentKey}
                        CellContent={MixedContent}
                    />
                </View>
            );
        case "codeBlock":
            if (node.lang === "alt") {
                // Text for screen readers only, as `sr-only` on the web.
                return (
                    <View style={styles.screenReaderOnly}>
                        <MixedContent
                            nodes={node.content}
                            context={context}
                            contentKey={contentKey}
                        />
                    </View>
                );
            }
            return (
                <ScrollView horizontal style={[styles.codeBlock, spaced]}>
                    <Text style={styles.code}>{node.content}</Text>
                </ScrollView>
            );
        case "blockQuote":
            return (
                <View style={[styles.blockQuote, spaced]}>
                    <MixedContent
                        nodes={node.content}
                        context={context}
                        contentKey={contentKey}
                    />
                </View>
            );
        case "hr":
            return <View style={[styles.hr, spaced]} />;
        case "deprecatedColumnSeparator":
        case "newline":
            return null;
        default:
            return (
                <View style={spaced}>
                    <InlineContent
                        nodes={[node]}
                        context={context}
                        contentKey={contentKey}
                    />
                </View>
            );
    }
}

const useStyles = createThemedStyles((colors) => ({
    spaced: {marginBottom: spacing.medium},
    item: {flexDirection: "row", marginBottom: spacing.xxSmall},
    bullet: {
        minWidth: 24,
        marginRight: spacing.xxSmall,
        fontFamily: typography.fontFamily.regular,
    },
    itemContent: {flex: 1},
    codeBlock: {backgroundColor: colors.offWhite, padding: spacing.xSmall},
    code: {fontFamily: "monospace", fontSize: 14},
    blockQuote: {
        borderLeftWidth: 4,
        borderLeftColor: colors.faintBorder,
        paddingLeft: spacing.small,
    },
    hr: {height: 1, backgroundColor: colors.faintBorder},
    screenReaderOnly: {
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        opacity: 0,
    },
}));
