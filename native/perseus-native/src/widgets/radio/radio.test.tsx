import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import {getDisplayChoices} from "./radio-input";

import type {ItemStore} from "../../store/item-store";
import type {FontData} from "@math-blocks/opentype";

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderRadio(itemId: string, problemNum = 0): Promise<ItemStore> {
    const store = createItemStore(getSampleItem(itemId)!.item, {problemNum});
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

function selectedIds(store: ItemStore): ReadonlyArray<string> {
    const input = store.getState().userInput["radio 1"];
    return input != null && "selectedChoiceIds" in input
        ? input.selectedChoiceIds
        : [];
}

/**
 * Matches text anywhere in a choice. Content lays out each word in its
 * own text node, so the text has no spaces.
 */
function textPattern(text: string): RegExp {
    return new RegExp(text.replace(/\s+/g, ""));
}

function choice(position: number) {
    return screen.getByTestId(`radio-radio 1-choice-${position}`);
}

describe("radio widget", () => {
    it("selects the tapped choice", async () => {
        // Arrange
        const store = await renderRadio("radio/single-select");

        // Act
        // React Native Testing Library 14's fireEvent is async; the lint
        // rule predates it.
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(2));

        // Assert
        expect(selectedIds(store)).toEqual(["radio-choice-2"]);
        expect(choice(2)).toBeChecked();
    });

    it("keeps only the last choice in a single-select radio", async () => {
        // Arrange
        const store = await renderRadio("radio/single-select");

        // Act
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(1));
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(2));

        // Assert
        expect(selectedIds(store)).toEqual(["radio-choice-2"]);
    });

    it("keeps every choice in a multiple-select radio", async () => {
        // Arrange
        const store = await renderRadio("radio/multiple-select");

        // Act
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(0));
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(1));

        // Assert
        expect(selectedIds(store)).toEqual([
            "radio-choice-0",
            "radio-choice-1",
        ]);
    });

    it("deselects a selected choice when it's tapped again", async () => {
        // Arrange
        const store = await renderRadio("radio/single-select");
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(2));

        // Act
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(2));

        // Assert
        expect(selectedIds(store)).toEqual([]);
    });

    it("labels None of the above for what it is, not its content", async () => {
        // Arrange, Act
        await renderRadio("radio/multiple-select");

        // Assert
        expect(choice(3)).toHaveTextContent(textPattern("None of the above"));
    });

    it("shows a shuffled radio's choices in its seeded order", async () => {
        // Arrange
        const item = getSampleItem("radio/shuffled")!.item;
        const widget = item.question.widgets["radio 1"];
        if (widget.type !== "radio") {
            throw new Error("radio 1 isn't a radio");
        }
        const options = widget.options;
        const problemNum = 5;
        const expected = getDisplayChoices(options, problemNum + 0).map(
            (c) => c.content,
        );

        // The seed has to move a choice for this test to mean anything.
        expect(expected).not.toEqual(options.choices.map((c) => c.content));

        // Act
        await renderRadio("radio/shuffled", problemNum);

        // Assert
        expected.forEach((content, position) => {
            expect(choice(position)).toHaveTextContent(textPattern(content));
        });
    });

    it("selects the correct choices, and can't change, in review mode", async () => {
        // Arrange
        const store = await renderRadio("radio/single-select");

        // Act
        await act(() => store.getState().setReviewMode(true));
        // eslint-disable-next-line testing-library/no-await-sync-events
        await fireEvent.press(choice(0));

        // Assert
        expect(choice(2)).toBeChecked();
        expect(choice(0)).not.toBeChecked();
        expect(choice(0)).toBeDisabled();
        expect(selectedIds(store)).toEqual([]);
    });
});
