import * as React from "react";

type BlankContextValue = {
    /** The tile placed in a blank, or null when it is empty. */
    renderPlacedTile: (blankId: string) => React.ReactNode;
    /**
     * Minimum width, in pixels, of every empty blank. It should be the
     * widest answer tile's width, so a blank's size does not reveal which
     * tile belongs in it. BlankProvider measures and provides it.
     *
     * Undefined while there is no measurement yet (or the tiles are
     * hidden). Blanks then fall back to their default minimum width.
     */
    minWidth: number | undefined;
};

/**
 * Connects a parent widget to the blank widgets in its content. The
 * Renderer renders those widgets, so the parent cannot pass them props.
 * Parent widgets provide it through BlankProvider.
 */
export const BlankContext = React.createContext<BlankContextValue | null>(null);
