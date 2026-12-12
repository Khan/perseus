import * as React from "react";
import {StyleSheet, useWindowDimensions, View} from "react-native";

type ViewRef = React.ComponentRef<typeof View>;

type Host = {
    readonly ref: React.RefObject<ViewRef | null>;
    /** Puts a node in the layer under a key, or takes it out with null. */
    readonly set: (key: string, node: React.ReactNode | null) => void;
};

const HostContext = React.createContext<Host | null>(null);

/**
 * A layer over its children, for views that must draw over the content
 * that comes after them, such as a box that opens under a numeric input.
 * zIndex can't do that in React Native: it only orders views with the
 * same parent, and an inline widget sits several views deep in its line.
 *
 * Only the outermost host keeps a layer; one inside it passes its
 * children through, so a widget's own Renderer uses the item's layer.
 */
export function OverlayHost({children}: {children: React.ReactNode}) {
    const outer = React.useContext(HostContext);
    const ref = React.useRef<ViewRef>(null);
    const [layers, setLayers] = React.useState<
        ReadonlyMap<string, React.ReactNode>
    >(() => new Map());
    const host = React.useMemo<Host>(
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

    if (outer != null) {
        return children;
    }
    return (
        <HostContext.Provider value={host}>
            <View ref={ref}>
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

type Rect = {left: number; top: number; width: number; height: number};

/**
 * Draws its children in the layer of the OverlayHost around it, in a box
 * the size of the anchor view and in the same place; children place
 * themselves in that box, e.g. with `top: "100%"` to sit under the
 * anchor. Without a host, the children are drawn where this is, as
 * before.
 *
 * The anchor is measured when this mounts and when the window changes
 * size, so this suits things that are open briefly, like a hint box
 * while an input has the focus.
 */
export function Overlay({
    anchor,
    children,
}: {
    anchor: React.RefObject<ViewRef | null>;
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
        hostView.measureInWindow((hx, hy) =>
            anchorView.measureInWindow((x, y, width, height) => {
                if (live) {
                    setRect({left: x - hx, top: y - hy, width, height});
                }
            }),
        );
        return () => {
            live = false;
        };
    }, [host, anchor, windowWidth, windowHeight]);

    // The layer is the host's state, outside this component.
    React.useEffect(() => {
        if (host == null) {
            return;
        }
        // Until the anchor is measured, the children are laid out but not
        // shown, so they don't flash in the wrong place.
        host.set(
            key,
            <View
                style={[styles.box, rect ?? styles.unmeasured]}
                pointerEvents="box-none"
            >
                {children}
            </View>,
        );
    }, [host, key, rect, children]);
    React.useEffect(() => () => host?.set(key, null), [host, key]);

    return host == null ? children : null;
}

const styles = StyleSheet.create({
    box: {position: "absolute"},
    unmeasured: {left: 0, top: 0, opacity: 0},
});
