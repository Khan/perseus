import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore, getWidgetInput} from "../../store/item-store";

import type {ItemStore} from "../../store/item-store";
import type {FontData} from "@math-blocks/opentype";

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderCategorizer(): Promise<ItemStore> {
    const store = createItemStore(getSampleItem("categorizer/basic")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function category(item: number, categoryIndex: number) {
    return screen.getByTestId(
        `categorizer 1-item-${item}-category-${categoryIndex}`,
    );
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("categorizer widget", () => {
    it("renders each category as a radio button for each item", async () => {
        // Arrange, Act
        await renderCategorizer();

        // Assert
        expect(screen.getAllByRole("radio")).toHaveLength(8);
    });

    it("stores the category picked for an item", async () => {
        // Arrange
        const store = await renderCategorizer();

        // Act
        await fireEvent.press(category(0, 1));

        // Assert
        expect(
            getWidgetInput(store.getState().userInput, ["categorizer 1"]),
        ).toEqual({values: [1]});
    });

    it("checks only the category picked last for an item", async () => {
        // Arrange
        await renderCategorizer();
        await fireEvent.press(category(0, 1));

        // Act
        await fireEvent.press(category(0, 2));

        // Assert
        expect(category(0, 1)).not.toBeChecked();
        expect(category(0, 2)).toBeChecked();
    });

    it("can't be changed in review mode", async () => {
        // Arrange
        const store = await renderCategorizer();
        await act(() => store.getState().setReviewMode(true));

        // Act
        await fireEvent.press(category(0, 1));

        // Assert
        expect(
            getWidgetInput(store.getState().userInput, ["categorizer 1"]),
        ).toEqual({values: []});
    });
});
