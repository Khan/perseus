import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {MathProvider} from "@math-blocks/react-native";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import type {FontData} from "@math-blocks/opentype";

// The editor and keypad animate with timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderExpression() {
    const store = createItemStore(getSampleItem("expression/fraction")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <MathProvider>
                <ItemStoreProvider store={store}>
                    <ItemRenderer />
                </ItemStoreProvider>
            </MathProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

describe("expression widget", () => {
    it("stores the TeX of what's typed", async () => {
        // Arrange
        const store = await renderExpression();
        const input = screen.getByTestId(
            "expression-expression 1-editor-input",
            {
                includeHiddenElements: true,
            },
        );

        // Act
        // React Native Testing Library 14's fireEvent is async; the lint
        // rule predates it.
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.changeText(input, "2x+1");

        // Assert
        expect(store.getState().userInput["expression 1"]).toBe("2x+1");
    });

    it("renders a math input in place of its placeholder", async () => {
        // Arrange, Act
        await renderExpression();

        // Assert
        expect(screen.getByTestId("expression-expression 1")).toBeOnTheScreen();
    });

    it("shows an answer restored into the store", async () => {
        // Arrange
        const store = await renderExpression();

        // Act
        await act(async () => {
            store.getState().restore({"expression 1": "\\frac{5}{8}"});
        });

        // Assert
        expect(
            screen.getByTestId("expression-expression 1-editor"),
        ).toHaveAccessibilityValue({text: "\\frac{5}{8}"});
    });
});
