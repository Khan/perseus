import * as React from "react";

import type {PerseusRenderer} from "@khanacademy/perseus-core";

/**
 * Inserts a widget at an Editor's current cursor (or over its selection).
 */
export type InsertWidgetAtCursor = (
    widgetType: string,
    initialOptions?: Record<string, unknown>,
) => void;

export type ItemEditorContextType = {
    question: PerseusRenderer;
    onEditorChange: (newProps: any) => void;
    editingDisabled?: boolean;
    /**
     * Called by an Editor when its textarea gains focus, so the item editor
     * can insert widgets at the cursor of whichever Editor was used last.
     */
    onEditorFocus: (insertWidget: InsertWidgetAtCursor) => void;
    /**
     * Called by an Editor when it unmounts, with the same function it passed
     * to `onEditorFocus`, so the item editor stops routing inserts to it.
     */
    onEditorUnmount: (insertWidget: InsertWidgetAtCursor) => void;
};

const defaultItemEditorContext: ItemEditorContextType = {
    question: {content: "", widgets: {}, images: {}},
    onEditorChange: () => {},
    onEditorFocus: () => {},
    onEditorUnmount: () => {},
};

export const ItemEditorContext = React.createContext<ItemEditorContextType>(
    defaultItemEditorContext,
);

export default function useItemEditorContext(): ItemEditorContextType {
    return React.useContext(ItemEditorContext);
}
