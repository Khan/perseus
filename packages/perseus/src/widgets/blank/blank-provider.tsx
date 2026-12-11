import * as React from "react";

import TileWidthMeasurer from "../../components/drag-and-drop/tile-width-measurer";

import {BlankContext} from "./blank-context";

import type {PerseusAnswerTile} from "@khanacademy/perseus-core";

type Props = {
    /** Every answer tile the blanks can hold. Sizes the empty blanks. */
    tiles: Array<PerseusAnswerTile>;
    /** The tile placed in a blank, or null when it is empty. */
    renderPlacedTile: (blankId: string) => React.ReactNode;
    /** Content containing the blank widgets, usually a Renderer. */
    children: React.ReactNode;
};

/**
 * Provides BlankContext to the blank widgets in `children`, and sizes
 * them: it measures the widest tile and gives that width to every empty
 * blank as its minimum width.
 *
 * The width state lives here rather than in the parent widget, so a new
 * measurement re-renders only the blanks, not the parent's whole tree.
 *
 * The measurer's hidden column is absolutely positioned. Render this
 * inside an ancestor with a non-static position.
 */
export function BlankProvider(props: Props): React.ReactElement {
    const {tiles, renderPlacedTile, children} = props;
    const [widestTileWidth, setWidestTileWidth] = React.useState<number>();

    return (
        <BlankContext.Provider
            value={{renderPlacedTile, minWidth: widestTileWidth}}
        >
            {children}
            <TileWidthMeasurer
                tiles={tiles}
                onWidthChange={setWidestTileWidth}
            />
        </BlankContext.Provider>
    );
}
