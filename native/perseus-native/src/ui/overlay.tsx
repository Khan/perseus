import * as React from "react";
import {StyleSheet, useWindowDimensions, View} from "react-native";

import type {StyleProp, ViewStyle} from "react-native";

type ViewRef = React.ComponentRef<typeof View>;

type Host = {
    readonly ref: React.RefObject<ViewRef | null>;
    /** Puts a node in the layer under a key, or takes it out with null. */
    readonly set: (key: string, node: React.ReactNode | null) => void;
    /**
     * Counts the host's layouts, so overlays measure their anchors again
     * when the content around them moves, such as when an image above
     * them loads.
     */
    readonly layoutCount: number;
};

const HostContext = React.createContext<Host | null>(null);

/**
 * A layer over its children, for views that must draw over the content
 * that comes after them, such as a box that opens under a numeric input.
 * zIndex can't do that in React Native: it only orders views with the
 * same parent, and an inline widget sits several views deep in its line.
 *
 * Only the outermost host keeps a layer; one inside it passes its
 * children through, so a widget's own Renderer uses the item's layer. An
 * app can put one around a whole page's content, inside its scroll view,
 * so overlays can go anywhere on the page and scroll with it, such as the
 * interactive graph's protractor.
 */
export function OverlayHost({
    children,
    style,
}: {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}) {
    const outer = React.useContext(HostContext);
    const ref = React.useRef<ViewRef>(null);
    const [layers, setLayers] = React.useState<
        ReadonlyMap<string, React.ReactNode>
    >(() => new Map());
    const [layoutCount, setLayoutCount] = React.useState(0);
    const set = React.useCallback(
        (key: string, node: React.ReactNode | null) =>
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
        [],
    );
    const host = React.useMemo<Host>(
        () => ({ref, set, layoutCount}),
        [set, layoutCount],
    );

    if (outer != null) {
        return style == null ? children : <View style={style}>{children}</View>;
    }
    return (
        <HostContext.Provider value={host}>
            <View
                ref={ref}
                style={style}
                onLayout={() => setLayoutCount((count) => count + 1)}
            >
                {children}
                <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
                    {[...layers].map(([key, node]) => (
                        <React.Fragment key={key}>{node}</React.Fragment>
                    ))}
                </View>
            </View>
        </HostContext.Provider>
    );
}

/** Whether there's an OverlayHost around this, for Overlay to draw in. */
export function useHasOverlayHost(): boolean {
    return React.useContext(HostContext) != null;
}

type Rect = {left: number; top: number; width: number; height: number};

/**
 * Draws its children in the layer of the OverlayHost around it, in a box
 * the size of the anchor view and in the same place; children place
 * themselves in that box, e.g. with `top: "100%"` to sit under the
 * anchor. Without a host, the children are drawn where this is, as
 * before.
 *
 * The anchor is measured from the host when this mounts, when the window
 * changes size, when the host's layout changes, and when `layoutKey`
 * changes, which an anchor can tie to its own layout. Since the host is
 * around the content, the box scrolls with it.
 */
export function Overlay({
    anchor,
    layoutKey,
    children,
}: {
    anchor: React.RefObject<ViewRef | null>;
    layoutKey?: unknown;
    children: React.ReactNode;
}) {
    const host = React.useContext(HostContext);
    const key = React.useId();
    const [rect, setRect] = React.useState<Rect | null>(null);
    const {width: windowWidth, height: windowHeight} = useWindowDimensions();

    // Measuring views is outside React.
    React.useEffect(() => {
        const hostView = host?.ref.current;
        const anchorView = anchor.current;
        if (hostView == null || anchorView == null) {
            return;
        }
        let live = true;
        anchorView.measureLayout(
            hostView,
            (left, top, width, height) => {
                if (live) {
                    setRect((prev) =>
                        prev != null &&
                        prev.left === left &&
                        prev.top === top &&
                        prev.width === width &&
                        prev.height === height
                            ? prev
                            : {left, top, width, height},
                    );
                }
            },
            () => {},
        );
        return () => {
            live = false;
        };
    }, [host, anchor, windowWidth, windowHeight, layoutKey]);

    const set = host?.set;
    // The layer is the host's state, outside this component. It's set
    // before the screen is drawn, so what's in it keeps up with a drag.
    React.useLayoutEffect(() => {
        if (set == null) {
            return;
        }
        // Until the anchor is measured, the children are laid out but not
        // shown, so they don't flash in the wrong place.
        set(
            key,
            <View
                style={[styles.box, rect ?? styles.unmeasured]}
                pointerEvents="box-none"
            >
                {children}
            </View>,
        );
    }, [set, key, rect, children]);
    React.useEffect(() => () => set?.(key, null), [set, key]);

    return host == null ? children : null;
}

const styles = StyleSheet.create({
    box: {position: "absolute"},
    unmeasured: {left: 0, top: 0, opacity: 0},
});
