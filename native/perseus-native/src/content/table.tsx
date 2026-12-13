import * as React from "react";
import {ScrollView, View} from "react-native";

import {createThemedStyles, spacing} from "../ui/theme";

import {MixedContent} from "./block-content";

import type {ContentContext, MarkdownNode} from "./types";

type Cell = ReadonlyArray<MarkdownNode>;

/**
 * A markdown table. React Native has no table layout, so each cell reports
 * its width after the first layout and every column takes the width of its
 * widest cell. Wide tables scroll sideways, as on the web.
 */
export function Table({
    node,
    context,
    contentKey,
}: {
    node: MarkdownNode;
    context: ContentContext;
    contentKey: string;
}) {
    const styles = useStyles();
    const header: ReadonlyArray<Cell> = node.header ?? [];
    const rows: ReadonlyArray<ReadonlyArray<Cell>> = node.cells ?? [];
    const align: ReadonlyArray<string | null> = node.align ?? [];
    const widths = React.useRef<Record<string, number>>({});
    const [columnWidths, setColumnWidths] = React.useState<
        ReadonlyArray<number>
    >([]);
    const cellCount = (header.length + rows.length * header.length) | 0;

    const onCellLayout = (row: number, column: number, width: number) => {
        widths.current[`${row},${column}`] = width;
        if (Object.keys(widths.current).length < cellCount) {
            return;
        }
        const next = header.map((_, c) =>
            Math.max(
                ...Array.from(
                    {length: rows.length + 1},
                    (__, r) => widths.current[`${r},${c}`] ?? 0,
                ),
            ),
        );
        setColumnWidths((current) =>
            current.length === next.length &&
            current.every((w, i) => Math.abs(w - next[i]) < 0.5)
                ? current
                : next,
        );
    };

    const renderRow = (cells: ReadonlyArray<Cell>, r: number) => (
        <View
            key={r}
            role="row"
            style={[styles.row, r === 0 && styles.headerRow]}
        >
            {cells.map((cell, c) => {
                const width = columnWidths[c];
                const textAlign = align[c];
                return (
                    <View
                        key={c}
                        role={r === 0 ? "columnheader" : "cell"}
                        style={[
                            styles.cell,
                            width != null ? {width} : null,
                            textAlign === "center" && styles.center,
                            textAlign === "right" && styles.right,
                        ]}
                        onLayout={
                            width == null
                                ? (e) =>
                                      onCellLayout(
                                          r,
                                          c,
                                          e.nativeEvent.layout.width,
                                      )
                                : undefined
                        }
                    >
                        <MixedContent
                            nodes={
                                r === 0
                                    ? [{type: "strong", content: cell}]
                                    : cell
                            }
                            context={context}
                            contentKey={`${contentKey}.${r}.${c}`}
                        />
                    </View>
                );
            })}
        </View>
    );

    return (
        <ScrollView horizontal>
            <View role="table" style={styles.table}>
                {renderRow(header, 0)}
                {rows.map((cells, r) => renderRow(cells, r + 1))}
            </View>
        </ScrollView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    table: {borderTopWidth: 1, borderColor: colors.faintBorder},
    row: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderColor: colors.faintBorder,
    },
    headerRow: {borderBottomColor: colors.border, borderBottomWidth: 2},
    cell: {
        paddingVertical: spacing.xxSmall,
        paddingHorizontal: spacing.xSmall,
        justifyContent: "center",
    },
    center: {alignItems: "center"},
    right: {alignItems: "flex-end"},
}));
