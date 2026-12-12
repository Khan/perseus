import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import type {ItemStore} from "../../store/item-store";
import type {FontData} from "@math-blocks/opentype";

// TextInput's focus handling uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderNumericInput(itemId: string): Promise<ItemStore> {
    const store = createItemStore(getSampleItem(itemId)!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function input() {
    return screen.getByTestId("numeric-input-numeric-input 1");
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("numeric input widget", () => {
    it("stores what's typed", async () => {
        // Arrange
        const store = await renderNumericInput("numeric-input/basic");

        // Act
        await fireEvent.changeText(input(), "1252");

        // Assert
        expect(store.getState().userInput["numeric-input 1"]).toEqual({
            currentValue: "1252",
        });
    });

    it("shows an answer restored into the store", async () => {
        // Arrange
        const store = await renderNumericInput("numeric-input/basic");

        // Act
        await act(() =>
            store.getState().restore({
                "numeric-input 1": {currentValue: "42"},
            }),
        );

        // Assert
        expect(input()).toHaveDisplayValue("42");
    });

    it("is labelled for a screen reader", async () => {
        // Arrange, Act
        await renderNumericInput("numeric-input/basic");

        // Assert
        expect(screen.getByLabelText("Your answer:")).toBeOnTheScreen();
    });

    it("shows examples of the answer form while it has the focus", async () => {
        // Arrange
        await renderNumericInput("numeric-input/improper-fraction");

        // Act
        await fireEvent(input(), "focus");

        // Assert
        expect(
            screen.getByText("improper", {
                exact: false,
                includeHiddenElements: true,
            }),
        ).toBeOnTheScreen();
    });

    it("hides the examples when it loses the focus", async () => {
        // Arrange
        await renderNumericInput("numeric-input/improper-fraction");
        await fireEvent(input(), "focus");

        // Act
        await fireEvent(input(), "blur");

        // Assert
        expect(
            screen.queryByText("improper", {
                exact: false,
                includeHiddenElements: true,
            }),
        ).toBeNull();
    });

    it("can't be changed in review mode", async () => {
        // Arrange
        const store = await renderNumericInput("numeric-input/basic");

        // Act
        await act(() => store.getState().setReviewMode(true));

        // Assert
        expect(input()).toBeDisabled();
    });
});
