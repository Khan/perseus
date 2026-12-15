import {getSampleItem} from "@internal/perseus-native-samples";
import {generateIGLockedPoint} from "@khanacademy/perseus-core";
import {FontDataContext} from "@math-blocks/react-common";
import {act, fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {StyleSheet} from "react-native";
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
 * Where a point in graph units on a 400px graph of -10 to 10 is touched, as
 * touches report it: from the top left of the graph's touch area, which
 * reaches GRAPH_MARGIN past the graph on each side.
 */
function at(x: number, y: number) {
    return {x: x * 20 + 200 + GRAPH_MARGIN, y: -y * 20 + 200 + GRAPH_MARGIN};
}

/**
 * Drags on the protractor, which takes touches from the screen's corner.
 * Jest has no layout, so the touch area's corner is the screen's.
 */
function protractorDrag() {
    const drag = createGestureController(`${WIDGET}-protractor-pan`);
    const screenTouch = (point: {x: number; y: number}) => ({
        absoluteX: point.x,
        absoluteY: point.y,
    });
    return {
        begin: (point: {x: number; y: number}) =>
            drag.begin(screenTouch(point)),
        activate: (point: {x: number; y: number}) =>
            drag.activate(screenTouch(point)),
        update: (point: {x: number; y: number}) =>
            drag.update(screenTouch(point)),
        end: (point: {x: number; y: number}) => drag.end(screenTouch(point)),
    };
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

    it("moves a circle when its inside is dragged", async () => {
        // Arrange: the circle starts at (0, 0) with radius 2.
        const store = await renderGraph(sample("interactive-graph/circle"));
        const drag = createGestureController(`${WIDGET}-pan`);

        // Act
        await act(() => {
            drag.begin(at(-1, 1));
            drag.activate(at(-1, 1));
            drag.update(at(2, 3));
            drag.end(at(2, 3));
        });

        // Assert
        expect(graphInput(store)).toMatchObject({
            center: [3, 2],
            radius: 2,
        });
    });

    it("turns a vector by dragging its tip", async () => {
        // Arrange
        const store = await renderGraph(sample("interactive-graph/vector"));
        const before = graphInput(store);
        const tip = screen.getByTestId(`${WIDGET}-vector-tip`);
        const drag = createGestureController(`${WIDGET}-pan`);
        const box = StyleSheet.flatten(tip.props.style);
        // The tip's box is placed on the graph; touches come from the touch
        // area around it.
        const [x, y] = [
            Number(box.left) + Number(box.width) / 2 + GRAPH_MARGIN,
            Number(box.top) + Number(box.height) / 2 + GRAPH_MARGIN,
        ];

        // Act: drag the tip to (-3, 4).
        await act(() => {
            drag.begin({x, y});
            drag.activate({x, y});
            drag.update(at(-3, 4));
            drag.end(at(-3, 4));
        });

        // Assert
        expect(before).toEqual({type: "vector"});
        expect(graphInput(store)).toMatchObject({
            coords: [expect.anything(), [-3, 4]],
        });
    });

    it("turns an angle's side to a snap angle for a screen reader", async () => {
        // Arrange
        const store = await renderGraph(sample("interactive-graph/angle"));
        const side = screen.getByTestId(`${WIDGET}-angle-point-0`);

        // Act
        await fireEvent(side, "accessibilityAction", {
            nativeEvent: {actionName: "moveUp"},
        });

        // Assert: the side keeps to the graph's angles, 1 degree more than
        // a multiple of 4.
        const input = graphInput(store);
        if (
            typeof input !== "object" ||
            input == null ||
            !("coords" in input) ||
            !Array.isArray(input.coords)
        ) {
            throw new Error("The graph has no angle");
        }
        const [point, vertex] = input.coords;
        const degrees =
            (Math.atan2(point[1] - vertex[1], point[0] - vertex[0]) * 180) /
            Math.PI;
        expect((Math.round(degrees) - 1) % 4).toBe(0);
    });

    it("moves an exponential's asymptote when it's dragged", async () => {
        // Arrange: the asymptote starts at y = 0.
        const store = await renderGraph(
            sample("interactive-graph/exponential"),
        );
        const drag = createGestureController(`${WIDGET}-pan`);

        // Act
        await act(() => {
            drag.begin(at(-6, 0));
            drag.activate(at(-6, 0));
            drag.update(at(-6, -3));
            drag.end(at(-6, -3));
        });

        // Assert
        expect(graphInput(store)).toMatchObject({asymptote: -3});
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

        // Act: tap at (1, 2), 250px and 100px into the graph.
        const point = {x: 250 + GRAPH_MARGIN, y: 100 + GRAPH_MARGIN};
        await act(() => {
            tap.begin(point);
            tap.activate(point);
            tap.end(point);
        });

        // Assert
        expect(graphInput(store)).toMatchObject({coords: [[1, 2]]});
    });

    it("describes locked figures to screen readers", async () => {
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
                        options: {
                            ...widget.options,
                            lockedFigures: [
                                generateIGLockedPoint({
                                    coord: [1, 1],
                                    ariaLabel: "Point A at 1 comma 1.",
                                }),
                            ],
                        },
                    },
                },
            },
        });

        // Assert
        expect(screen.getByTestId(`${WIDGET}-locked-0`)).toHaveAccessibleName(
            "Point A at 1 comma 1.",
        );
    });

    it("describes the graph and its interactive elements", async () => {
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
                        options: {
                            ...widget.options,
                            fullGraphAriaLabel: "A segment graph.",
                            fullGraphAriaDescription: "Move the segment.",
                        },
                    },
                },
            },
        });

        // Assert
        const description = screen.getByTestId(`${WIDGET}-description`);
        expect(description).toHaveAccessibleName(
            /^A segment graph\. Move the segment\. Interactive elements: /,
        );
    });

    it("moves the protractor by its middle, without changing the answer", async () => {
        // Arrange: the protractor starts centered on (0, -5).
        const store = await renderGraph(sample("interactive-graph/protractor"));
        const before = graphInput(store);
        const image = () =>
            StyleSheet.flatten(
                screen.getByTestId(`${WIDGET}-protractor-image`, {
                    includeHiddenElements: true,
                }).props.style,
            );
        const left = image().left;
        const drag = protractorDrag();

        // Act: drag it 3 units right from just above its center.
        await act(() => {
            drag.begin(at(0, -3));
            drag.activate(at(0, -3));
            drag.update(at(3, -3));
            drag.end(at(3, -3));
        });

        // Assert
        expect(Number(image().left) - Number(left)).toBe(60);
        expect(graphInput(store)).toEqual(before);
    });

    it("turns the protractor by its handle when the handle is past the graph", async () => {
        // Arrange: a 600px widget around a 400px graph leaves 100px on each
        // side, and touches come from the widget's left edge and from
        // GRAPH_MARGIN above the graph.
        await renderGraph(sample("interactive-graph/protractor"));
        await fireEvent(screen.getByTestId(`${WIDGET}-container`), "layout", {
            nativeEvent: {layout: {width: 600, height: 0}},
        });
        const touch = (x: number, y: number) => ({
            x: x + 100,
            y: y + GRAPH_MARGIN,
        });
        const angle = () =>
            StyleSheet.flatten(
                screen.getByTestId(`${WIDGET}-protractor-image`, {
                    includeHiddenElements: true,
                }).props.style,
            ).transform[0].rotate;
        const drag = protractorDrag();
        // Move the protractor 3 units left, from (0, -5) to (-3, -5), which
        // puts its handle, 190px left of its center, 50px past the graph.
        await act(() => {
            drag.begin(touch(200, 260));
            drag.activate(touch(200, 260));
            drag.update(touch(140, 260));
            drag.end(touch(140, 260));
        });
        const before = angle();

        // Act: drag the handle down.
        await act(() => {
            drag.begin(touch(-50, 285));
            drag.activate(touch(-50, 285));
            drag.update(touch(-50, 325));
            drag.end(touch(-50, 325));
        });

        // Assert
        expect(before).toBe("0deg");
        expect(angle()).not.toBe("0deg");
    });

    it("moves the protractor past the graph's edges", async () => {
        // Arrange: the protractor starts centered on (0, -5).
        await renderGraph(sample("interactive-graph/protractor"));
        const image = () =>
            StyleSheet.flatten(
                screen.getByTestId(`${WIDGET}-protractor-image`, {
                    includeHiddenElements: true,
                }).props.style,
            );
        const before = image();
        const drag = protractorDrag();

        // Act: drag it 15 units right and 12 down, to (15, -17), well past
        // the graph's right and bottom edges at 10 and -10.
        await act(() => {
            drag.begin(at(0, -3));
            drag.activate(at(0, -3));
            drag.update(at(15, -15));
            drag.end(at(15, -15));
        });

        // Assert
        expect(Number(image().left) - Number(before.left)).toBe(300);
        expect(Number(image().top) - Number(before.top)).toBe(240);
    });

    it("grabs a point under the protractor before the protractor", async () => {
        // Arrange: the segment's endpoint is at (5, 5). Move the protractor
        // up 9 units, to (0, 4), so its half disc covers the endpoint.
        const store = await renderGraph(sample("interactive-graph/protractor"));
        const drag = protractorDrag();
        await act(() => {
            drag.begin(at(0, -3));
            drag.activate(at(0, -3));
            drag.update(at(0, 6));
            drag.end(at(0, 6));
        });
        const image = () =>
            StyleSheet.flatten(
                screen.getByTestId(`${WIDGET}-protractor-image`, {
                    includeHiddenElements: true,
                }).props.style,
            );
        const before = image();

        // Act: drag from the endpoint, through the protractor's layer.
        await act(() => {
            drag.begin(at(5, 5));
            drag.activate(at(5, 5));
            drag.update(at(6, 7));
            drag.end(at(6, 7));
        });

        // Assert: the endpoint moved, and the protractor didn't.
        expect(graphInput(store)).toMatchObject({
            coords: [
                [
                    [-5, 5],
                    [6, 7],
                ],
            ],
        });
        expect(image()).toEqual(before);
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
});
