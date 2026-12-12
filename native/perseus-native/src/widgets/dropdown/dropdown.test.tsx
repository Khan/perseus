import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import type {ItemStore} from "../../store/item-store";
import type {FontData} from "@math-blocks/opentype";

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderDropdown(): Promise<ItemStore> {
    const store = createItemStore(getSampleItem("dropdown/basic")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function trigger() {
    return screen.getByTestId("dropdown-dropdown 1");
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("dropdown widget", () => {
    it("shows its placeholder before an option is picked", async () => {
        // Arrange, Act
        await renderDropdown();

        // Assert
        expect(trigger()).toHaveTextContent(/greater\/lessthanorequalto/);
    });

    it("stores the picked option, counting from 1", async () => {
        // Arrange
        const store = await renderDropdown();
        await fireEvent.press(trigger());

        // Act
        await fireEvent.press(
            screen.getByTestId("dropdown-dropdown 1-option-1"),
        );

        // Assert
        expect(store.getState().userInput["dropdown 1"]).toEqual({value: 2});
        expect(trigger()).toHaveTextContent(/lessthanorequalto/);
    });

    it("is labelled for a screen reader", async () => {
        // Arrange, Act
        await renderDropdown();

        // Assert
        expect(
            screen.getByRole("combobox", {name: "Select an answer"}),
        ).toBeOnTheScreen();
    });
});
