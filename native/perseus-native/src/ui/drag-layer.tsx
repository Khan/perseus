import * as React from "react";
import {StyleSheet, View} from "react-native";

import type {StyleProp, ViewStyle} from "react-native";

type ViewRef = React.ComponentRef<typeof View>;

export type DragLayer = {
    /** The layer's view, to measure dragged views against. */
    readonly ref: React.RefObject<ViewRef | null>;
    /** Puts a node in the layer under a key, or takes it out with null. */
    readonly set: (key: string, node: React.ReactNode | null) => void;
};

const DragLayerContext = React.createContext<DragLayer | null>(null);

/**
 * A layer over a whole screen for what's being dragged, such as a sorter's
 * card, so it draws over everything on the screen and not only over its
 * own widget. The app puts it around the screen's content, under its
 * header, so a drag never covers the header: the layer clips to this
 * view.
 *
 * Unlike OverlayHost, the layer doesn't scroll with the content, which
 * suits a drag: the page doesn't scroll while a finger holds a card.
 * Without a host, widgets draw drags in a layer over themselves.
 */
export function DragLayerHost({
    children,
    style,
}: {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}) {
    const ref = React.useRef<ViewRef>(null);
    const [layers, setLayers] = React.useState<
        ReadonlyMap<string, React.ReactNode>
    >(() => new Map());
    const layer = React.useMemo<DragLayer>(
        () => ({
            ref,
            set: (key, node) =>
                setLayers((prev) => {
                    if (node == null && !prev.has(key)) {
                        return prev;
                    }
                    const next = new Map(prev);
                    if (node == null) {
                        next.delete(key);
                    } else {
                        next.set(key, node);
                    }
                    return next;
                }),
        }),
        [],
    );
    return (
        <DragLayerContext.Provider value={layer}>
            <View ref={ref} style={[styles.host, style]}>
                {children}
                <View style={StyleSheet.absoluteFill} pointerEvents="none">
                    {[...layers].map(([key, node]) => (
                        <React.Fragment key={key}>{node}</React.Fragment>
                    ))}
                </View>
            </View>
        </DragLayerContext.Provider>
    );
}

/** The screen's drag layer, or null if the app has none. */
export function useDragLayer(): DragLayer | null {
    return React.useContext(DragLayerContext);
}

const styles = StyleSheet.create({
    host: {flex: 1, overflow: "hidden"},
});
