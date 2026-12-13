import * as React from "react";
import {Linking, Text, View} from "react-native";

import {TeXMath} from "../math/tex-math";
import {createThemedStyles, typography, usePerseusTheme} from "../ui/theme";

import {ContentImage} from "./content-image";

import type {ContentContext, MarkdownNode} from "./types";

type TextFlags = {
    readonly bold?: boolean;
    readonly italic?: boolean;
    readonly underline?: boolean;
    readonly strike?: boolean;
    readonly code?: boolean;
    readonly href?: string;
    /**
     * A link's whole text, on its first word. Each word is its own Text,
     * so only the first is the link a screen reader stops on, and it reads
     * the whole link; the others are left out.
     */
    readonly linkLabel?: string;
};

/**
 * Inline content is split into tokens: words, the spaces between them,
 * pieces such as math and widgets, and line breaks.
 */
type Token =
    | {readonly type: "word"; readonly text: string; readonly flags: TextFlags}
    | {readonly type: "space"}
    | {readonly type: "break"}
    | {
          readonly type: "piece";
          readonly element: React.ReactNode;
          /** A block piece, such as a radio widget, takes a line of its own. */
          readonly block: boolean;
      };

function tokenize(
    nodes: ReadonlyArray<MarkdownNode>,
    flags: TextFlags,
    context: ContentContext,
    key: string,
    out: Array<Token>,
): void {
    nodes.forEach((node, i) => {
        const k = `${key}.${i}`;
        switch (node.type) {
            case "text":
            case "unescapedDollar": {
                const text: string =
                    node.type === "text" ? String(node.content) : "$";
                for (const part of text.split(/(\s+)/)) {
                    if (part === "") {
                        continue;
                    }
                    out.push(
                        /^\s+$/.test(part)
                            ? {type: "space"}
                            : {type: "word", text: part, flags},
                    );
                }
                break;
            }
            case "em":
                tokenize(
                    node.content,
                    {...flags, italic: true},
                    context,
                    k,
                    out,
                );
                break;
            case "strong":
                tokenize(node.content, {...flags, bold: true}, context, k, out);
                break;
            case "u":
                tokenize(
                    node.content,
                    {...flags, underline: true},
                    context,
                    k,
                    out,
                );
                break;
            case "del":
                tokenize(
                    node.content,
                    {...flags, strike: true},
                    context,
                    k,
                    out,
                );
                break;
            case "link": {
                const linkTokens: Array<Token> = [];
                tokenize(
                    node.content,
                    {...flags, href: node.target},
                    context,
                    k,
                    linkTokens,
                );
                const label = linkTokens
                    .map((t) =>
                        t.type === "word"
                            ? t.text
                            : t.type === "space"
                              ? " "
                              : "",
                    )
                    .join("")
                    .trim();
                const first = linkTokens.findIndex((t) => t.type === "word");
                linkTokens.forEach((t, j) =>
                    out.push(
                        j === first && t.type === "word"
                            ? {...t, flags: {...t.flags, linkLabel: label}}
                            : t,
                    ),
                );
                break;
            }
            case "inlineCode":
                out.push({
                    type: "word",
                    text: String(node.content),
                    flags: {...flags, code: true},
                });
                break;
            case "math":
                out.push({
                    type: "piece",
                    element: (
                        <TeXMath
                            key={k}
                            tex={node.content}
                            fontSize={context.fontSize * 1.1}
                            color={context.color}
                        />
                    ),
                    block: false,
                });
                break;
            case "widget": {
                const block = !context.isWidgetInline(node.widgetType);
                out.push({
                    type: "piece",
                    element: (
                        <React.Fragment key={k}>
                            {context.renderWidget(node.id, node.widgetType)}
                        </React.Fragment>
                    ),
                    block,
                });
                break;
            }
            case "image":
                out.push({
                    type: "piece",
                    element: (
                        <ContentImage
                            key={k}
                            url={node.target}
                            alt={node.alt}
                            title={node.title}
                            sizes={context.images}
                        />
                    ),
                    block: true,
                });
                break;
            case "br":
            case "newline":
                out.push({type: "break"});
                break;
            case "lint":
                tokenize([node.content], flags, context, k, out);
                break;
            case "deprecatedColumnSeparator":
                break;
            default:
                out.push({
                    type: "word",
                    text: `[${node.type}]`,
                    flags: {...flags, code: true},
                });
        }
    });
}

function fontFamilyFor(flags: TextFlags): string {
    const {fontFamily} = typography;
    if (flags.bold === true) {
        return flags.italic === true ? fontFamily.boldItalic : fontFamily.bold;
    }
    return flags.italic === true ? fontFamily.italic : fontFamily.regular;
}

/** The style for a word with these flags. */
function useTextStyle(flags: TextFlags, context: ContentContext) {
    const {colors} = usePerseusTheme();
    const styles = useStyles();
    const underline = flags.underline === true || flags.href != null;
    const strike = flags.strike === true;
    const textDecorationLine =
        underline && strike
            ? "underline line-through"
            : underline
              ? "underline"
              : strike
                ? "line-through"
                : "none";
    return [
        {
            fontSize: context.fontSize,
            lineHeight: context.lineHeight,
            color: flags.href ? colors.blue : context.color,
        },
        {fontFamily: fontFamilyFor(flags)},
        flags.code && styles.code,
        {textDecorationLine} as const,
    ];
}

function Word({
    text,
    flags,
    context,
}: {
    text: string;
    flags: TextFlags;
    context: ContentContext;
}) {
    const href = flags.href;
    const style = useTextStyle(flags, context);
    const linkLabel = flags.linkLabel;
    const isLinkStart = href != null && linkLabel != null;
    const isLinkRest = href != null && linkLabel == null;
    return (
        <Text
            style={style}
            role={isLinkStart ? "link" : undefined}
            aria-label={isLinkStart ? linkLabel : undefined}
            accessible={isLinkRest ? false : undefined}
            importantForAccessibility={isLinkRest ? "no" : undefined}
            onPress={href ? () => void Linking.openURL(href) : undefined}
        >
            {text}
        </Text>
    );
}

/**
 * Lays out inline content (text, math, inline widgets) in lines that wrap.
 *
 * React Native's Text can't hold views that sit on its baseline on every
 * platform, so each word is its own Text, in a row that wraps, with items
 * aligned on their baselines. Words and math that aren't separated by a
 * space (like "$x$," or "($5$)") stay together on one line, as the web
 * renderer's `nowrap` around math does.
 */
export function InlineContent({
    nodes,
    context,
    contentKey,
}: {
    nodes: ReadonlyArray<MarkdownNode>;
    context: ContentContext;
    contentKey: string;
}) {
    const styles = useStyles();
    const tokens: Array<Token> = [];
    tokenize(nodes, {}, context, contentKey, tokens);

    const spaceWidth = context.fontSize * 0.27;
    const lineStyle = [
        styles.lines,
        context.textAlign === "center" ? styles.centered : null,
    ];
    // Runs of inline content, each in a row that wraps, and block pieces
    // between them. A block piece isn't put in a run: Yoga leaves a child
    // out of the height of a row that aligns on baselines when the child
    // has no baseline of its own, as a graph or a video hasn't, so the
    // content after it would be drawn over it.
    const segments: Array<React.ReactNode> = [];
    let lines: Array<React.ReactNode> = [];
    let atom: Array<React.ReactNode> = [];
    let atomCount = 0;

    function endLines() {
        if (lines.length === 0) {
            return;
        }
        segments.push(
            <View key={`lines${segments.length}`} style={lineStyle}>
                {lines}
            </View>,
        );
        lines = [];
    }

    function endAtom(followedBySpace: boolean) {
        if (atom.length === 0) {
            return;
        }
        const style = [
            styles.atom,
            followedBySpace ? {marginRight: spaceWidth} : null,
        ];
        lines.push(
            <View key={`atom${atomCount++}`} style={style}>
                {atom}
            </View>,
        );
        atom = [];
    }

    tokens.forEach((token, i) => {
        switch (token.type) {
            case "space":
                endAtom(true);
                break;
            case "break":
                endAtom(false);
                lines.push(<View key={`br${i}`} style={styles.lineBreak} />);
                break;
            case "word":
                atom.push(
                    <Word
                        key={i}
                        text={token.text}
                        flags={token.flags}
                        context={context}
                    />,
                );
                break;
            case "piece":
                if (token.block) {
                    endAtom(false);
                    endLines();
                    segments.push(
                        <View key={`block${i}`} style={styles.blockPiece}>
                            {token.element}
                        </View>,
                    );
                } else {
                    atom.push(token.element);
                }
                break;
        }
    });
    endAtom(false);
    endLines();

    if (segments.length === 1) {
        return segments[0];
    }
    return <View>{segments}</View>;
}

const useStyles = createThemedStyles((colors) => ({
    lines: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "baseline",
    },
    centered: {justifyContent: "center"},
    atom: {flexDirection: "row", alignItems: "baseline"},
    lineBreak: {width: "100%", height: 0},
    blockPiece: {width: "100%"},
    code: {fontFamily: "monospace", backgroundColor: colors.offWhite},
}));
