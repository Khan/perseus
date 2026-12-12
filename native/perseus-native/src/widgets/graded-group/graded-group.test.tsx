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

async function renderItem(id: string): Promise<ItemStore> {
    const store = createItemStore(getSampleItem(id)!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

async function pickDropdownOption(option: number) {
    await fireEvent.press(screen.getByTestId("dropdown-dropdown 1"));
    await fireEvent.press(
        screen.getByTestId(`dropdown-dropdown 1-option-${option}`),
    );
}

async function check() {
    await fireEvent.press(screen.getByRole("button", {name: "Check"}));
}

describe("graded-group widget", () => {
    it("keeps its widgets' input under its own input", async () => {
        // Arrange
        const store = await renderItem("graded-group/with-dropdown");

        // Act
        await pickDropdownOption(1);

        // Assert
        expect(
            getWidgetInput(store.getState().userInput, [
                "graded-group 1",
                "dropdown 1",
            ]),
        ).toEqual({value: 2});
    });

    it("says to keep trying after a wrong answer", async () => {
        // Arrange
        await renderItem("graded-group/with-dropdown");
        await pickDropdownOption(1);

        // Act
        await check();

        // Assert
        expect(screen.getByText("Keep trying")).toBeOnTheScreen();
    });

    it("clears the result when the answer changes", async () => {
        // Arrange
        await renderItem("graded-group/with-dropdown");
        await pickDropdownOption(1);
        await check();

        // Act
        await pickDropdownOption(2);

        // Assert
        expect(screen.queryByText("Keep trying")).toBeNull();
    });

    it("locks its widgets after a correct answer", async () => {
        // Arrange
        await renderItem("graded-group/with-dropdown");
        await pickDropdownOption(0);

        // Act
        await check();

        // Assert
        expect(screen.getByText("Correct!")).toBeOnTheScreen();
        expect(screen.getByTestId("dropdown-dropdown 1")).toBeDisabled();
    });

    it("explains an answer it can't check", async () => {
        // Arrange
        await renderItem("graded-group/with-dropdown");

        // Act
        await check();

        // Assert
        expect(screen.getByTestId("graded-group-result")).toHaveTextContent(
            /We ?couldn't ?check ?your ?answer/,
        );
    });

    it("starts again when the item is reset", async () => {
        // Arrange
        const store = await renderItem("graded-group/with-dropdown");
        await pickDropdownOption(0);
        await check();

        // Act
        await act(() => store.getState().reset());

        // Assert
        expect(screen.queryByText("Correct!")).toBeNull();
        expect(
            getWidgetInput(store.getState().userInput, [
                "graded-group 1",
                "dropdown 1",
            ]),
        ).toEqual({value: 0});
    });
});

describe("graded-group-set widget", () => {
    it("moves to the next group after a correct answer", async () => {
        // Arrange
        await renderItem("graded-group-set/radio-rationale");
        await fireEvent.press(screen.getByTestId("radio-radio 1-choice-2"));
        await check();

        // Act
        await fireEvent.press(
            screen.getByRole("button", {name: "Next question"}),
        );

        // Assert
        expect(screen.getByTestId("graded-group-set 1-dot-1")).toHaveProp(
            "aria-current",
            true,
        );
    });

    it("keeps each group's answer apart", async () => {
        // Arrange
        const store = await renderItem("graded-group-set/radio-rationale");
        await fireEvent.press(screen.getByTestId("radio-radio 1-choice-2"));

        // Act
        await fireEvent.press(screen.getByTestId("graded-group-set 1-dot-1"));

        // Assert
        const input = store.getState().userInput["graded-group-set 1"];
        expect(Object.keys(input ?? {})).toEqual(["0", "1"]);
    });
});
