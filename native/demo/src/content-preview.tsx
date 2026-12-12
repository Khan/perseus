/**
 * A rough preview of Perseus content, for the demo app until the renderer
 * of step 2 replaces it: markdown through pure-markdown, math through
 * perseus-tex and math-blocks, and a placeholder for each widget.
 */
import {preprocessTex} from "@khanacademy/perseus-tex";
import {parse as parseMarkdown} from "@khanacademy/pure-markdown";
import {MathView} from "@math-blocks/react-native";
import {parse as parseTex} from "@math-blocks/tex";
import * as React from "react";
import {Image, StyleSheet, Text, View} from "react-native";

type Node = {type: string; [key: string]: any};

const FONT_SIZE = 16;

function InlineMath({tex}: {tex: string}) {
    const math = React.useMemo(() => {
        try {
            return {row: parseTex(preprocessTex(tex)), error: null};
        } catch (e) {
            return {row: null, error: String(e)};
        }
    }, [tex]);
    if (!math.row) {
        return (
            <Text
                style={styles.mathError}
                accessibilityLabel={`Math that couldn't be drawn: ${tex}`}
            >
                {tex}
            </Text>
        );
    }
    return <MathView math={math.row} fontSize={FONT_SIZE} color="#21242c" />;
}

/** Inline nodes become a wrapping row of words, math and widgets. */
function renderInline(
    nodes: Node[],
    key: string,
    bold = false,
): React.ReactNode[] {
    return nodes.flatMap((node, i) => {
        const k = `${key}.${i}`;
        switch (node.type) {
            case "text":
            case "unescapedDollar":
                return String(node.content ?? "$")
                    .split(/(\s+)/)
                    .filter((word) => word.trim() !== "")
                    .map((word, j) => (
                        <Text
                            key={`${k}.${j}`}
                            style={[styles.word, bold && styles.strong]}
                        >
                            {word}
                        </Text>
                    ));
            case "math":
                return [
                    <View key={k} style={styles.inlineMath}>
                        <InlineMath tex={node.content} />
                    </View>,
                ];
            case "em":
            case "strong":
            case "u":
            case "del":
                return renderInline(
                    node.content,
                    k,
                    bold || node.type === "strong",
                );
            case "widget":
                return [
                    <View key={k} style={styles.widget}>
                        <Text style={styles.widgetText}>{node.id}</Text>
                    </View>,
                ];
            case "image":
                return [
                    <Image
                        key={k}
                        source={{uri: node.target}}
                        accessibilityLabel={node.alt}
                        style={styles.image}
                        resizeMode="contain"
                    />,
                ];
            case "br":
            case "newline":
                return [<View key={k} style={styles.lineBreak} />];
            default:
                return [
                    <Text key={k} style={styles.unknown}>
                        {`[${node.type}]`}
                    </Text>,
                ];
        }
    });
}

function renderBlock(node: Node, key: string): React.ReactNode {
    switch (node.type) {
        case "paragraph":
            return (
                <View key={key} style={styles.paragraph}>
                    {renderInline(node.content, key)}
                </View>
            );
        case "blockMath":
            return (
                <View key={key} style={styles.blockMath}>
                    <InlineMath tex={node.content} />
                </View>
            );
        case "heading":
            return (
                <View key={key} style={styles.paragraph}>
                    {renderInline(node.content, key, true)}
                </View>
            );
        case "list":
            return (
                <View key={key} style={styles.list}>
                    {node.items.map((item: Node[], i: number) => (
                        <View key={i} style={styles.listItem}>
                            <Text style={styles.word}>
                                {node.ordered ? `${i + 1}.` : "•"}
                            </Text>
                            <View style={styles.paragraph}>
                                {item.map((child, j) =>
                                    child.type === "text" ||
                                    child.type === "math"
                                        ? renderInline(
                                              [child],
                                              `${key}.${i}.${j}`,
                                          )
                                        : renderBlock(
                                              child,
                                              `${key}.${i}.${j}`,
                                          ),
                                )}
                            </View>
                        </View>
                    ))}
                </View>
            );
        case "table":
            return (
                <View key={key} style={styles.table}>
                    {[node.header, ...node.cells].map(
                        (row: Node[][], i: number) => (
                            <View key={i} style={styles.tableRow}>
                                {row.map((cell, j) => (
                                    <View key={j} style={styles.tableCell}>
                                        {renderInline(cell, `${key}.${i}.${j}`)}
                                    </View>
                                ))}
                            </View>
                        ),
                    )}
                </View>
            );
        default:
            return (
                <Text key={key} style={styles.unknown}>
                    {`[${node.type}]`}
                </Text>
            );
    }
}

export function ContentPreview({content}: {content: string}) {
    const tree: Node[] = React.useMemo(() => parseMarkdown(content), [content]);
    return <View>{tree.map((node, i) => renderBlock(node, String(i)))}</View>;
}

const styles = StyleSheet.create({
    paragraph: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        marginBlockEnd: 12,
        flexShrink: 1,
    },
    word: {fontSize: FONT_SIZE, color: "#21242c", marginInlineEnd: 4},
    strong: {fontWeight: "700"},
    inlineMath: {marginInlineEnd: 4},
    blockMath: {alignItems: "center", marginVertical: 8},
    mathError: {
        fontFamily: "monospace",
        color: "#d92916",
        marginInlineEnd: 4,
    },
    widget: {
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: "#5d5f66",
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
        marginInlineEnd: 4,
    },
    widgetText: {fontSize: 13, color: "#5d5f66"},
    image: {width: 240, height: 160, marginVertical: 4},
    lineBreak: {width: "100%"},
    list: {marginBlockEnd: 12},
    listItem: {flexDirection: "row", alignItems: "flex-start"},
    table: {
        borderWidth: 1,
        borderColor: "#d6d8da",
        marginBlockEnd: 12,
        alignSelf: "flex-start",
    },
    tableRow: {flexDirection: "row"},
    tableCell: {
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#d6d8da",
        padding: 6,
        flexDirection: "row",
        flexWrap: "wrap",
    },
    unknown: {color: "#946700", marginInlineEnd: 4},
});
