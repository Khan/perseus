import * as React from "react";
import {useStore} from "zustand";

import {getWidgetInput} from "./item-store";

import type {ItemState, ItemStore, WidgetPath} from "./item-store";

const ItemStoreContext = React.createContext<ItemStore | null>(null);

/**
 * The path of the widget whose content is being rendered, for widgets
 * nested in another widget's content, such as a graded group's.
 */
const WidgetScopeContext = React.createContext<WidgetPath>([]);

/** Gives the item's store to the renderers and widgets inside. */
export function ItemStoreProvider({
    store,
    children,
}: {
    store: ItemStore;
    children: React.ReactNode;
}) {
    return (
        <ItemStoreContext.Provider value={store}>
            {children}
        </ItemStoreContext.Provider>
    );
}

/** Nests the widgets inside under a widget's input, as graded groups do. */
export function WidgetScope({
    widgetId,
    children,
}: {
    widgetId: string;
    children: React.ReactNode;
}) {
    const parent = React.useContext(WidgetScopeContext);
    const path = React.useMemo(() => [...parent, widgetId], [parent, widgetId]);
    return (
        <WidgetScopeContext.Provider value={path}>
            {children}
        </WidgetScopeContext.Provider>
    );
}

export function useItemStoreApi(): ItemStore {
    const store = React.useContext(ItemStoreContext);
    if (store == null) {
        throw new Error(
            "Perseus Native: render items inside an ItemStoreProvider",
        );
    }
    return store;
}

/**
 * Reads from the item's store. The component re-renders only when what
 * the selector returns changes.
 */
export function useItemStore<T>(selector: (state: ItemState) => T): T {
    return useStore(useItemStoreApi(), selector);
}

/** The path of a widget in the current scope. */
export function useWidgetPath(widgetId: string): WidgetPath {
    const scope = React.useContext(WidgetScopeContext);
    return React.useMemo(() => [...scope, widgetId], [scope, widgetId]);
}

/**
 * A widget's input, and functions to change it. The widget re-renders
 * only when its own input changes, not when another widget's does.
 */
export function useWidgetInput<T>(widgetId: string): {
    input: T;
    setInput: (input: T) => void;
    updateInput: (update: (input: T) => T) => void;
} {
    const path = useWidgetPath(widgetId);
    const store = useItemStoreApi();
    const input = useStore(
        store,
        // The store holds every widget's input; the widget knows its own
        // input's type.
        // eslint-disable-next-line no-restricted-syntax
        (state) => getWidgetInput(state.userInput, path) as T,
    );
    const actions = React.useMemo(
        () => ({
            setInput: (value: T) =>
                store.getState().setWidgetInput(path, value),
            updateInput: (update: (value: T) => T) =>
                store.getState().updateWidgetInput(path, update),
        }),
        [store, path],
    );
    return {input, ...actions};
}
