import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {createGestureController} from "react-native-gesture-handler/jest-utils";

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

async function renderNumberLine(id: string): Promise<ItemStore> {
    const store = createItemStore(getSampleItem(id)!.item);
    await render(
        <GestureHandlerRootView>
            <FontDataContext.Provider value={fontData}>
                <ItemStoreProvider store={store}>
                    <ItemRenderer />
                </ItemStoreProvider>
            </FontDataContext.Provider>
        </GestureHandlerRootView>,
    );
    // The line draws once it knows its width.
    await fireEvent(screen.getByTestId("number-line 1-line"), "layout", {
        nativeEvent: {layout: {width: 320, height: 80}},
    });
    return store;
}

function lineInput(store: ItemStore) {
    return getWidgetInput(store.getState().userInput, ["number-line 1"]);
}

function point() {
    return screen.getByTestId("number-line 1-point");
}

describe("number-line widget", () => {
    it("labels every tick", async () => {
        // Arrange, Act
        await renderNumberLine("number-line/basic");

        // Assert
        // -4 to 4 in steps of 1.
        expect(screen.getAllByLabelText(/^-?\d$/)).toHaveLength(9);
    });

    it("stores the point's place when the drag ends", async () => {
        // Arrange
        const store = await renderNumberLine("number-line/basic");
        const drag = createGestureController("number-line 1-pan");
        // 320px wide with 30px at each end: -4 to 4 is 32.5px a unit, so
        // 1 is at 192.5px.

        // Act
        await act(() => {
            drag.begin({x: 100, y: 40});
            drag.activate({x: 100, y: 40});
            drag.update({x: 192, y: 40});
        });
        const midDrag = lineInput(store);
        await act(() => drag.end({x: 192, y: 40}));

        // Assert
        expect(midDrag).toMatchObject({numLinePosition: -4});
        expect(lineInput(store)).toMatchObject({numLinePosition: 1});
    });

    it("moves the point a half step for a screen reader's swipe", async () => {
        // Arrange
        const store = await renderNumberLine("number-line/basic");

        // Act
        await fireEvent(point(), "accessibilityAction", {
            nativeEvent: {actionName: "increment"},
        });

        // Assert
        expect(lineInput(store)).toEqual({
            numDivisions: 8,
            numLinePosition: -3.5,
            rel: "eq",
        });
    });

    it("reports the point's place to screen readers", async () => {
        // Arrange, Act
        await renderNumberLine("number-line/basic");

        // Assert
        expect(point()).toHaveAccessibilityValue({text: "-4"});
    });

    it("turns an inequality around", async () => {
        // Arrange
        const store = await renderNumberLine("number-line/inequality");

        // Act
        await fireEvent.press(
            screen.getByRole("button", {name: "Switch direction"}),
        );

        // Assert
        expect(lineInput(store)).toMatchObject({rel: "le"});
    });

    it("opens the circle of an inequality", async () => {
        // Arrange
        const store = await renderNumberLine("number-line/inequality");

        // Act
        await fireEvent.press(
            screen.getByRole("button", {name: "Make circle open"}),
        );

        // Assert
        expect(lineInput(store)).toMatchObject({rel: "gt"});
    });
});
