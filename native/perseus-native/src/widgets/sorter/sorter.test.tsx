import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {GestureHandlerRootView} from "react-native-gesture-handler";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore, getWidgetInput} from "../../store/item-store";

import type {ItemStore} from "../../store/item-store";
import type {FontData} from "@math-blocks/opentype";

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

// The start order for problem 0: Fifth, First, Third, Second, Fourth.
async function renderSorter(): Promise<ItemStore> {
    const store = createItemStore(getSampleItem("sorter/basic")!.item);
    await render(
        <GestureHandlerRootView>
            <FontDataContext.Provider value={fontData}>
                <ItemStoreProvider store={store}>
                    <ItemRenderer />
                </ItemStoreProvider>
            </FontDataContext.Provider>
        </GestureHandlerRootView>,
    );
    return store;
}

function sorterInput(store: ItemStore) {
    return getWidgetInput(store.getState().userInput, ["sorter 1"]);
}

async function tapPlace(tileIndex: number, blankIndex: number) {
    await fireEvent.press(screen.getByTestId(`sorter 1-tile-${tileIndex}`));
    await fireEvent.press(
        screen.getByTestId(`sorter 1-blank-${blankIndex}-target`),
    );
}

describe("sorter widget", () => {
    it("moves a tapped card into the blank tapped next", async () => {
        // Arrange
        await renderSorter();

        // Act
        await tapPlace(1, 0);

        // Assert
        expect(screen.getByTestId("sorter 1-blank-0")).toContainElement(
            screen.getByTestId("sorter 1-tile-1"),
        );
    });

    it("leaves the input alone until every blank is filled", async () => {
        // Arrange
        const store = await renderSorter();

        // Act
        await tapPlace(1, 0);
        await tapPlace(3, 1);

        // Assert
        expect(sorterInput(store)).toEqual({
            options: ["Fifth", "First", "Third", "Second", "Fourth"],
            changed: false,
        });
    });

    it("stores the cards in blank order once every blank is filled", async () => {
        // Arrange
        const store = await renderSorter();

        // Act
        for (const [tile, blank] of [
            [1, 0],
            [3, 1],
            [2, 2],
            [4, 3],
            [0, 4],
        ]) {
            await tapPlace(tile, blank);
        }

        // Assert
        expect(sorterInput(store)).toEqual({
            options: ["First", "Second", "Third", "Fourth", "Fifth"],
            changed: true,
        });
    });

    it("sends a blank's card back to the bank when another replaces it", async () => {
        // Arrange
        await renderSorter();
        await tapPlace(1, 0);

        // Act
        await tapPlace(2, 0);

        // Assert
        expect(screen.getByTestId("sorter 1-bank")).toContainElement(
            screen.getByTestId("sorter 1-tile-1"),
        );
    });

    it("moves a card with a screen reader action", async () => {
        // Arrange
        await renderSorter();

        // Act
        await fireEvent(
            screen.getByTestId("sorter 1-tile-4"),
            "accessibilityAction",
            {nativeEvent: {actionName: "blank-2"}},
        );

        // Assert
        expect(screen.getByTestId("sorter 1-blank-2")).toContainElement(
            screen.getByTestId("sorter 1-tile-4"),
        );
    });

    it("starts again when the item is reset", async () => {
        // Arrange
        const store = await renderSorter();
        await tapPlace(1, 0);

        // Act
        await act(() => store.getState().reset());

        // Assert
        expect(screen.getByTestId("sorter 1-bank")).toContainElement(
            screen.getByTestId("sorter 1-tile-1"),
        );
    });
});
