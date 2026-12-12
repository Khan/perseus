import {getSampleItem, sampleItems} from "@internal/perseus-native-samples";
import webStartInput from "@internal/perseus-native-samples/fixtures/web-start-user-input.json";

import {
    createItemStore,
    getEmptyWidgets,
    getWidgetInput,
    scoreItem,
} from "./item-store";

import type {PerseusItem} from "@khanacademy/perseus-core";

function getItem(id: string): PerseusItem {
    const sample = getSampleItem(id);
    if (!sample) {
        throw new Error(`No sample item ${id}`);
    }
    return sample.item;
}

describe("createItemStore", () => {
    const fixture: Record<string, Record<string, unknown>> = webStartInput;

    it.each(sampleItems.map((sample) => sample.id))(
        "starts %s from the same input as web Perseus",
        (id) => {
            for (const problemNum of Object.keys(fixture[id])) {
                // Arrange, Act
                const store = createItemStore(getItem(id), {
                    problemNum: Number(problemNum),
                });

                // Assert
                expect(
                    JSON.parse(JSON.stringify(store.getState().userInput)),
                ).toEqual(fixture[id][problemNum]);
            }
        },
    );

    it("sets one widget's input and leaves the others as they were", () => {
        // Arrange
        const store = createItemStore(getItem("stress/fifty-numeric-inputs"));
        const before = store.getState().userInput;

        // Act
        store
            .getState()
            .setWidgetInput(["numeric-input 3"], {currentValue: "6"});

        // Assert
        const after = store.getState().userInput;
        expect(after["numeric-input 3"]).toEqual({currentValue: "6"});
        expect(after["numeric-input 4"]).toBe(before["numeric-input 4"]);
    });

    it("notifies no one when an update returns the same input", () => {
        // Arrange
        const store = createItemStore(getItem("numeric-input/basic"));
        const listener = jest.fn();
        store.subscribe(listener);

        // Act
        store
            .getState()
            .updateWidgetInput(["numeric-input 1"], (input) => input);

        // Assert
        expect(listener).not.toHaveBeenCalled();
    });

    it("sets input nested in another widget's input", () => {
        // Arrange
        const store = createItemStore(getItem("graded-group/basic"));

        // Act
        store
            .getState()
            .setWidgetInput(["graded-group 1", "categorizer 1"], {values: [1]});

        // Assert
        expect(
            getWidgetInput(store.getState().userInput, [
                "graded-group 1",
                "categorizer 1",
            ]),
        ).toEqual({values: [1]});
    });

    it("keeps two updates in the same tick", () => {
        // Arrange
        const store = createItemStore(getItem("stress/fifty-numeric-inputs"));

        // Act
        store
            .getState()
            .setWidgetInput(["numeric-input 1"], {currentValue: "2"});
        store
            .getState()
            .setWidgetInput(["numeric-input 2"], {currentValue: "4"});

        // Assert
        expect(store.getState().userInput["numeric-input 1"]).toEqual({
            currentValue: "2",
        });
        expect(store.getState().userInput["numeric-input 2"]).toEqual({
            currentValue: "4",
        });
    });

    it("goes back to the start input and no hints on reset", () => {
        // Arrange
        const store = createItemStore(getItem("numeric-input/basic"));
        const start = store.getState().userInput;
        store
            .getState()
            .setWidgetInput(["numeric-input 1"], {currentValue: "9"});
        store.getState().showHint();

        // Act
        store.getState().reset();

        // Assert
        expect(store.getState().userInput).toEqual(start);
        expect(store.getState().ui.hintsShown).toBe(0);
    });

    it("shows no more hints than the item has", () => {
        // Arrange
        const item = getItem("numeric-input/basic");
        const store = createItemStore(item);

        // Act
        for (let i = 0; i < item.hints.length + 2; i++) {
            store.getState().showHint();
        }

        // Assert
        expect(store.getState().ui.hintsShown).toBe(item.hints.length);
    });
});

describe("scoreItem", () => {
    it("scores the store's input with perseus-score", () => {
        // Arrange
        const store = createItemStore(getItem("numeric-input/basic"));
        store
            .getState()
            .setWidgetInput(["numeric-input 1"], {currentValue: "1252"});

        // Act
        const score = scoreItem(store);

        // Assert
        expect(score).toMatchObject({type: "points", earned: 1, total: 1});
    });
});

describe("getEmptyWidgets", () => {
    it("lists widgets that haven't been answered", () => {
        // Arrange
        const store = createItemStore(getItem("dropdown/basic"));

        // Act
        const empty = getEmptyWidgets(store);

        // Assert
        expect(empty).toEqual(["dropdown 1"]);
    });
});
