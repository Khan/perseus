import {
    getWidgetIdsFromContent,
    initializeUserInput,
} from "@khanacademy/perseus-core";
import {
    emptyWidgetsFunctional,
    scorePerseusItem,
} from "@khanacademy/perseus-score";
import {createStore} from "zustand/vanilla";

import type {
    PerseusItem,
    PerseusScore,
    ShowSolutions,
    UserInputMap,
} from "@khanacademy/perseus-core";
import type {StoreApi} from "zustand/vanilla";

/**
 * Where a widget's input lives in the item's user input: its id, after the
 * ids of the widgets it's nested in (a graded group keeps its widgets'
 * input in its own input, keyed by their ids).
 */
export type WidgetPath = ReadonlyArray<string>;

/** State that isn't the answer: what's shown, and how. */
export type ItemUiState = {
    readonly hintsShown: number;
    readonly reviewMode: boolean;
    readonly showSolutions: ShowSolutions;
    /** The widget with the focus, as its path joined with "/". */
    readonly focusedPath: string | null;
};

export type ItemState = {
    readonly item: PerseusItem;
    readonly problemNum: number;
    /**
     * The user's answer, keyed by widget id, in exactly the shape web
     * Perseus uses, so it can be scored, saved and restored as it is.
     */
    readonly userInput: UserInputMap;
    readonly ui: ItemUiState;
    /** Sets the input of one widget. */
    readonly setWidgetInput: (path: WidgetPath, input: unknown) => void;
    /**
     * Updates the input of one widget from its current value. Return the
     * same value to change nothing: then nothing re-renders.
     */
    readonly updateWidgetInput: (
        path: WidgetPath,
        update: (input: any) => unknown,
    ) => void;
    /** Replaces all of the user input, e.g. with a saved answer. */
    readonly restore: (userInput: UserInputMap) => void;
    /** Goes back to the start: the start input, no hints, no review. */
    readonly reset: () => void;
    readonly showHint: () => void;
    readonly setReviewMode: (reviewMode: boolean) => void;
    readonly setShowSolutions: (showSolutions: ShowSolutions) => void;
    readonly setFocusedPath: (path: string | null) => void;
};

export type ItemStore = StoreApi<ItemState>;

const START_UI: ItemUiState = {
    hintsShown: 0,
    reviewMode: false,
    showSolutions: "none",
    focusedPath: null,
};

function getAt(input: any, path: WidgetPath): unknown {
    return path.reduce((value, id) => value?.[id], input);
}

function setAt(input: any, path: WidgetPath, value: unknown): any {
    if (path.length === 0) {
        return value;
    }
    const [id, ...rest] = path;
    const current = input?.[id];
    const next = setAt(current, rest, value);
    if (next === current) {
        return input;
    }
    return {...input, [id]: next};
}

/** Reads a widget's input from the item's input. */
export function getWidgetInput(
    userInput: UserInputMap,
    path: WidgetPath,
): unknown {
    return getAt(userInput, path);
}

/**
 * Creates the store for one item. Every rendered item gets its own store,
 * so several items on one screen don't share state.
 *
 * The start input comes from perseus-core's `initializeUserInput`, the
 * same function web Perseus uses, so both start from the same input for
 * the same `problemNum`.
 */
export function createItemStore(
    item: PerseusItem,
    {problemNum = 0}: {problemNum?: number} = {},
): ItemStore {
    const startInput = () =>
        initializeUserInput(item.question.widgets, problemNum);

    return createStore<ItemState>()((set) => ({
        item,
        problemNum,
        userInput: startInput(),
        ui: START_UI,
        setWidgetInput: (path, input) =>
            set((state) => {
                const userInput = setAt(state.userInput, path, input);
                return userInput === state.userInput ? state : {userInput};
            }),
        updateWidgetInput: (path, update) =>
            set((state) => {
                const current = getAt(state.userInput, path);
                const next = update(current);
                if (next === current) {
                    return state;
                }
                return {userInput: setAt(state.userInput, path, next)};
            }),
        restore: (userInput) => set({userInput}),
        reset: () => set({userInput: startInput(), ui: START_UI}),
        showHint: () =>
            set((state) => ({
                ui: {
                    ...state.ui,
                    hintsShown: Math.min(
                        state.ui.hintsShown + 1,
                        state.item.hints.length,
                    ),
                },
            })),
        setReviewMode: (reviewMode) =>
            set((state) => ({ui: {...state.ui, reviewMode}})),
        setShowSolutions: (showSolutions) =>
            set((state) => ({ui: {...state.ui, showSolutions}})),
        setFocusedPath: (focusedPath) =>
            set((state) =>
                state.ui.focusedPath === focusedPath
                    ? state
                    : {ui: {...state.ui, focusedPath}},
            ),
    }));
}

/**
 * Scores the item's current input with perseus-score, the same function
 * web Perseus's hosts call. No rendering or refs are needed.
 */
export function scoreItem(store: ItemStore, locale = "en"): PerseusScore {
    const {item, userInput} = store.getState();
    return scorePerseusItem(item.question, userInput, locale);
}

/** The ids of the widgets the user hasn't answered yet. */
export function getEmptyWidgets(
    store: ItemStore,
    locale = "en",
): ReadonlyArray<string> {
    const {item, userInput} = store.getState();
    return emptyWidgetsFunctional(
        item.question.widgets,
        getWidgetIdsFromContent(item.question.content),
        userInput,
        locale,
    );
}
