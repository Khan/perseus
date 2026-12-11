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
     * Pass a stable function, such as a `useState` setter. A new function
     * restarts the ResizeObserver.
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

    const columnRef = React.useRef<HTMLDivElement>(null);

    // A layout effect, so observation starts before the first paint.
    // It re-runs, with a fresh observer, if onWidthChange changes, which
    // is why callers should pass a stable onWidthChange.
    React.useLayoutEffect(() => {
        const column = columnRef.current;
        if (column == null) {
            return;
        }

        // Note: a ResizeObserver always fires once right after observe()
        // is called. That first call delivers the initial width, so
        // there's no separate "measure on mount" step.
        const observer = new ResizeObserver((entries) => {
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
        observer.observe(column, {box: "border-box"});

        return () => observer.disconnect();
    }, [onWidthChange]);

    return (
        <PerseusDndProvider>
            <div aria-hidden="true" className={styles.column} ref={columnRef}>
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
 * Returns true if two lists of tiles would look exactly the same on screen.
 *
 * The memo check below uses this to decide whether TileWidthMeasurer can
 * skip re-rendering its invisible tiles. Two lists count as "the same" when
 * they have the same tiles in the same order, and each tile has the same id
 * and the same fields that affect how it looks (content, label and image
 * height). The arrays themselves can be different objects.
 *
 * Returning true does NOT mean the measured width won't change. A tile that
 * is already on the page can still get wider later, for example when its
 * math finishes typesetting or its image finishes loading. That doesn't
 * need a re-render: the ResizeObserver notices the new size and reports it.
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
