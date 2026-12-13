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

import {GRAPH_MARGIN} from "./graph-layout";

import type {ItemStore} from "../../store/item-store";
import type {PerseusItem} from "@khanacademy/perseus-core";
import type {FontData} from "@math-blocks/opentype";

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

// Replaced Skia pictures are disposed of in an animation frame; fake timers
// keep it from running after the test.
jest.useFakeTimers();

const WIDGET = "interactive-graph 1";

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

async function renderGraph(item: PerseusItem): Promise<ItemStore> {
    const store = createItemStore(item);
    await render(
        <GestureHandlerRootView>
            <FontDataContext.Provider value={fontData}>
                <ItemStoreProvider store={store}>
                    <ItemRenderer />
                </ItemStoreProvider>
            </FontDataContext.Provider>
        </GestureHandlerRootView>,
    );
    // The graph draws once it knows its width: 400px plus its margins.
    await fireEvent(screen.getByTestId(`${WIDGET}-container`), "layout", {
        nativeEvent: {layout: {width: 400 + GRAPH_MARGIN * 2, height: 0}},
    });
    return store;
}

function sample(id: string): PerseusItem {
    return getSampleItem(id)!.item;
}

function graphInput(store: ItemStore) {
    return getWidgetInput(store.getState().userInput, [WIDGET]);
}

/**
 * Where a point in graph units is on a 400px graph of -10 to 10, from its
 * top left, as touches report it.
 */
function at(x: number, y: number) {
    return {x: x * 20 + 200, y: -y * 20 + 200};
}

describe("interactive-graph widget", () => {
    it("labels a segment's endpoints and the segment for screen readers", async () => {
        // Arrange, Act
        await renderGraph(sample("interactive-graph/segment"));

        // Assert
        expect(
            screen.getByLabelText(/^Endpoint 1 at -5 comma 5\./),
        ).toBeTruthy();
        expect(
            screen.getByLabelText(/^Endpoint 2 at 5 comma 5\./),
        ).toBeTruthy();
        expect(
            screen.getByLabelText("Segment from -5 comma 5 to 5 comma 5."),
        ).toBeTruthy();
    });

    it("stores a dragged endpoint's place, snapped, when the drag ends", async () => {
        // Arrange
        const store = await renderGraph(sample("interactive-graph/segment"));
        const drag = createGestureController(`${WIDGET}-pan`);

        // Act: pick up the endpoint at (5, 5) and drag it 2.1 units right
        // and 3 down.
        await act(() => {
            drag.begin(at(5, 5));
            drag.activate(at(5, 5));
            drag.update(at(7.1, 2));
        });
        const midDrag = graphInput(store);
        await act(() => drag.end(at(7.1, 2)));

        // Assert
        expect(midDrag).toEqual({type: "segment", numSegments: 1});
        expect(graphInput(store)).toMatchObject({
            coords: [
                [
                    [-5, 5],
                    [7, 2],
                ],
            ],
        });
    });

    it("moves a whole segment when its middle is dragged", async () => {
        // Arrange
        const store = await renderGraph(sample("interactive-graph/segment"));
        const drag = createGestureController(`${WIDGET}-pan`);

        // Act
        await act(() => {
            drag.begin(at(0, 5));
            drag.activate(at(0, 5));
            drag.update(at(1, 3));
            drag.end(at(1, 3));
        });

        // Assert
        expect(graphInput(store)).toMatchObject({
            coords: [
                [
                    [-4, 3],
                    [6, 3],
                ],
            ],
        });
    });

    it("moves a point a snap step for a screen reader's action", async () => {
        // Arrange
        const store = await renderGraph(sample("interactive-graph/linear"));
        const point = screen.getByTestId(`${WIDGET}-line-point-0`);

        // Act
        await fireEvent(point, "accessibilityAction", {
            nativeEvent: {actionName: "moveRight"},
        });

        // Assert: the snap step is 0.5.
        expect(graphInput(store)).toMatchObject({
            coords: [
                [-4.5, 5],
                [5, 5],
            ],
        });
    });

    it("adds a point where an unlimited point graph is tapped", async () => {
        // Arrange: -4 to 4 on 400px is 50px a unit.
        const store = await renderGraph(sample("interactive-graph/point"));
        const tap = createGestureController(`${WIDGET}-tap`);

        // Act: tap at (1, 2).
        await act(() => {
            tap.begin({x: 250, y: 100});
            tap.activate({x: 250, y: 100});
            tap.end({x: 250, y: 100});
        });

        // Assert
        expect(graphInput(store)).toMatchObject({coords: [[1, 2]]});
    });

    it("shows the correct answer when static", async () => {
        // Arrange
        const item = sample("interactive-graph/polygon");
        const widget = item.question.widgets[WIDGET];

        // Act
        await renderGraph({
            ...item,
            question: {
                ...item.question,
                widgets: {[WIDGET]: {...widget, static: true}},
            },
        });

        // Assert
        expect(
            screen.getByTestId(`${WIDGET}-polygon-point-1`),
        ).toHaveAccessibleName("Point 2 at 3.5 comma 5.");
    });

    it("says when the graph type isn't ported yet", async () => {
        // Arrange
        const item = sample("interactive-graph/segment");
        const widget = item.question.widgets[WIDGET];

        // Act
        await renderGraph({
            ...item,
            question: {
                ...item.question,
                widgets: {
                    [WIDGET]: {
                        ...widget,
                        options: {...widget.options, graph: {type: "circle"}},
                    },
                },
            },
        });

        // Assert
        expect(
            screen.getByText("This kind of graph can't be shown here yet."),
        ).toBeTruthy();
    });
});
