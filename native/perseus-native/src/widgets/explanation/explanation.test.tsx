import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import type {FontData} from "@math-blocks/opentype";

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderExplanation() {
    const store = createItemStore(getSampleItem("explanation/basic")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function toggle() {
    return screen.getByTestId("explanation-explanation 1-toggle");
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("explanation widget", () => {
    it("starts collapsed, with its show prompt", async () => {
        // Arrange, Act
        await renderExplanation();

        // Assert
        expect(toggle()).toHaveTextContent("Explanation");
        expect(toggle()).not.toBeExpanded();
        expect(
            screen.queryByTestId("explanation-explanation 1-content"),
        ).toBeNull();
    });

    it("shows its content and hide prompt when pressed", async () => {
        // Arrange
        await renderExplanation();

        // Act
        await fireEvent.press(toggle());

        // Assert
        expect(toggle()).toBeExpanded();
        expect(toggle()).toHaveTextContent("Hide explanation!");
        expect(
            screen.getByTestId("explanation-explanation 1-content"),
        ).toHaveTextContent(/Thisisanexplanation/);
    });

    it("hides its content when pressed again", async () => {
        // Arrange
        await renderExplanation();
        await fireEvent.press(toggle());

        // Act
        await fireEvent.press(toggle());

        // Assert
        expect(
            screen.queryByTestId("explanation-explanation 1-content"),
        ).toBeNull();
    });

    it("adds nothing to the item's user input", async () => {
        // Arrange
        const store = await renderExplanation();

        // Act
        await fireEvent.press(toggle());

        // Assert
        expect(store.getState().userInput).toEqual({});
    });
});
