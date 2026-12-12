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

async function renderDefinitions(): Promise<void> {
    const store = createItemStore(getSampleItem("definition/basic")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("definition widget", () => {
    it("renders the word as a button naming what it defines", async () => {
        // Arrange, Act
        await renderDefinitions();

        // Assert
        expect(
            screen.getByRole("button", {name: "Definition of: Governor"}),
        ).toHaveTextContent("Governor");
    });

    it("hides the definition until the word is tapped", async () => {
        // Arrange, Act
        await renderDefinitions();

        // Assert
        expect(screen.queryByText(/administrative/)).toBeNull();
    });

    it("shows the definition when the word is tapped", async () => {
        // Arrange
        await renderDefinitions();

        // Act
        await fireEvent.press(screen.getByTestId("definition-definition 2"));

        // Assert
        expect(screen.getByText(/administrative/)).toBeOnTheScreen();
    });
});
