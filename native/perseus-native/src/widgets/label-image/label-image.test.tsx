import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {StyleSheet} from "react-native";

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

async function renderLabelImage(): Promise<ItemStore> {
    const store = createItemStore(getSampleItem("label-image/text")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function marker(index: number) {
    return screen.getByTestId(`label-image-label-image 1-marker-${index}`);
}

function choice(index: number) {
    return screen.getByTestId(`label-image-label-image 1-choice-${index}`);
}

function selectedFor(store: ItemStore, index: number) {
    const input = store.getState().userInput["label-image 1"];
    return input != null && "markers" in input
        ? input.markers[index]?.selected
        : undefined;
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("label image widget", () => {
    it("labels each dot for a screen reader", async () => {
        // Arrange, Act
        await renderLabelImage();

        // Assert
        expect(
            screen.getByRole("combobox", {
                name: "The third unlabeled bar line.",
            }),
        ).toBeOnTheScreen();
    });

    it("opens the choices when a dot is tapped", async () => {
        // Arrange
        await renderLabelImage();

        // Act
        await fireEvent.press(marker(1));

        // Assert
        expect(choice(0)).toBeOnTheScreen();
    });

    it("stores the chosen answer for the tapped dot", async () => {
        // Arrange
        const store = await renderLabelImage();
        await fireEvent.press(marker(1));

        // Act
        await fireEvent.press(choice(0));

        // Assert
        expect(selectedFor(store, 1)).toEqual(["Trucks"]);
        expect(selectedFor(store, 0)).toBeUndefined();
    });

    it("sizes a dot's answer pill to its answers", async () => {
        // Arrange
        await renderLabelImage();
        await fireEvent.press(marker(1));

        // Act
        await fireEvent.press(choice(0));

        // Assert
        // A zero width or height squeezes the answers on iOS and Android,
        // where text is clipped to its container; the web lets it overflow.
        // The pill is hidden from screen readers, which hear the answers
        // from the dot.
        const answers = screen.getByTestId(
            "label-image-label-image 1-marker-1-answers",
            {includeHiddenElements: true},
        );
        const style = StyleSheet.flatten(answers.props.style);
        expect(style.width).toBeUndefined();
        expect(style.height).toBeGreaterThan(0);
    });

    it("replaces the answer of a single-answer dot", async () => {
        // Arrange
        const store = await renderLabelImage();
        await fireEvent.press(marker(1));
        await fireEvent.press(choice(0));
        await fireEvent.press(marker(1));

        // Act
        await fireEvent.press(choice(2));

        // Assert
        expect(selectedFor(store, 1)).toEqual(["Cars"]);
    });

    it("can't be changed in review mode", async () => {
        // Arrange
        const store = await renderLabelImage();

        // Act
        await act(() => store.getState().setReviewMode(true));

        // Assert
        expect(marker(0)).toBeDisabled();
        expect(
            screen.getAllByRole("combobox", {name: "Correct!"}),
        ).toHaveLength(4);
    });
});
