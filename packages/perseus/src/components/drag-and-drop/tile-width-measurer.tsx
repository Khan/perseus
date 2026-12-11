import * as React from "react";
import {flushSync} from "react-dom";

import {AnswerTile} from "./answer-tile";
import {PerseusDndProvider} from "./perseus-dnd-provider";
import styles from "./tile-width-measurer.module.css";

import type {PerseusAnswerTile} from "@khanacademy/perseus-core";

type Props = {
    tiles: Array<PerseusAnswerTile>;
    /**
     * Receives the width of the widest tile, in whole pixels (rounded up).
     * It's called once when the measurer first lays out, and again every
     * time that width changes.
     *
     * It receives `undefined` when there's nothing to measure: for
     * example, while the widget sits inside a `display: none` ancestor
     * (such as a collapsed section), where every box has zero width.
     *
     * Pass a stable function, such as a `useState` setter. See the note on
     * `setColumnRef` below for why.
     *
     * Any state you set in this callback renders before the browser
     * paints, so the user never sees a stale width.
     */
    onWidthChange: (width: number | undefined) => void;
};

/**
 * Measures how wide the widest answer tile is.
 *
 * Why: in a fill-in-the-blank widget, an empty blank must not give away
 * its answer. If each blank were sized to fit its own answer, a learner
 * could guess the answer from the blank's width. Instead, every blank is
 * made as wide as the widest tile, and this component finds that width.
 *
 * How it works:
 *
 * 1. It renders an invisible copy of every tile, stacked in a column. The
 *    column's CSS (see tile-width-measurer.module.css) makes it exactly as
 *    wide as its widest tile, so measuring the column gives us the answer.
 *
 * 2. A ResizeObserver watches the column. Tile widths can change long after
 *    the first render: TeX finishes typesetting, an image loads, a web font
 *    swaps in, a hidden widget becomes visible, or tiles are added or
 *    removed. Watching the column's size catches all of these with one
 *    mechanism, instead of listening for each cause separately.
 *
 * 3. ResizeObserver reports the layout size, which ignores CSS transforms.
 *    So if the widget is shown inside a scaled container (such as a zoomed
 *    preview), the width is still in the widget's own unscaled pixels,
 *    which is what the blanks need.
 *
 * Usage note: the column is `position: absolute`, so render this inside an
 * ancestor that has `position: relative` (or any non-static position).
 * Otherwise the column positions itself against some element further up the
 * page instead of the widget.
 */
function TileWidthMeasurer(props: Props): React.ReactElement {
    const {tiles, onWidthChange} = props;

    // We set up the ResizeObserver in a "callback ref" rather than in a
    // useEffect. React calls this function with the column's DOM element
    // when the column mounts, and with null when it unmounts. That gives us
    // the exact moment to start and stop observing.
    //
    // Because this callback depends on onWidthChange, a new onWidthChange
    // produces a new callback. React then calls the old one with null
    // (which disconnects the old observer) and the new one with the
    // element (which creates a fresh observer). That's correct, but
    // wasteful, which is why callers should pass a stable onWidthChange.
    const observerRef = React.useRef<ResizeObserver | null>(null);
    const setColumnRef = React.useCallback(
        (element: HTMLElement | null) => {
            // Stop watching whatever we were watching before.
            observerRef.current?.disconnect();
            observerRef.current = null;

            // The column unmounted. Nothing more to do.
            if (element == null) {
                return;
            }

            // Note: a ResizeObserver always fires once right after
            // observe() is called. That first call delivers the initial
            // width, so there's no separate "measure on mount" step.
            observerRef.current = new ResizeObserver((entries) => {
                // We only observe one element (the column), but the browser
                // may batch several size changes into one callback. The last
                // entry holds the most recent size.
                const entry = entries[entries.length - 1];
                // "inlineSize" is the width in horizontal writing modes.
                const width = entry?.borderBoxSize[0]?.inlineSize ?? 0;

                // A width of 0 means the widget is hidden (see the
                // onWidthChange docs), so report undefined.
                // Otherwise round up to a whole pixel:
                // rounding down could make a blank a fraction of a pixel
                // too narrow for its tile.
                const nextWidth = width > 0 ? Math.ceil(width) : undefined;

                // Why flushSync: the browser runs ResizeObserver callbacks
                // after it has laid out the page but before it paints it.
                // Normally React would hold the state update set here and
                // render it later, after the browser has already painted.
                // The user would then see one frame with the blanks at
                // their old width, then a visible jump to the new width.
                // flushSync makes React render the update immediately, so
                // the very first paint already shows the correct width.
                flushSync(() => onWidthChange(nextWidth));
            });
            observerRef.current.observe(element, {box: "border-box"});
        },
        [onWidthChange],
    );

    return (
        <PerseusDndProvider>
            <div
                aria-hidden="true"
                className={styles.column}
                ref={setColumnRef}
            >
                {tiles.map((tile) => (
                    <AnswerTile
                        key={tile.id}
                        tileId={`measure__${tile.id}`}
                        content={tile.content}
                        label={tile.label}
                        imageHeight={tile.imageHeight}
                        moveTargets={[]}
                        onMove={() => {}}
                    />
                ))}
            </div>
        </PerseusDndProvider>
    );
}

/**
 * Whether two tile lists would produce identical hidden copies, and so the same
 * measured width.
 */
function tilesRenderSame(
    a: Array<PerseusAnswerTile>,
    b: Array<PerseusAnswerTile>,
): boolean {
    return (
        a.length === b.length &&
        a.every(
            (tile, i) =>
                tile.id === b[i].id &&
                tile.content === b[i].content &&
                tile.label === b[i].label &&
                tile.imageHeight === b[i].imageHeight,
        )
    );
}

// Each copy renders its content through a full Renderer, so re-rendering
// them is expensive. The default shallow comparison is not enough: a host
// that rebuilds the widget options, such as the editor preview on each edit,
// passes a new tiles array with the same contents. Comparing the tiles by
// what they render skips those re-renders too.
const MemoizedTileWidthMeasurer = React.memo(
    TileWidthMeasurer,
    (prev, next) =>
        prev.onWidthChange === next.onWidthChange &&
        tilesRenderSame(prev.tiles, next.tiles),
);

export {MemoizedTileWidthMeasurer as TileWidthMeasurer};
