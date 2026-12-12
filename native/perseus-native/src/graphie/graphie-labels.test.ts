import {getLabelsBounds, placeLabel} from "./graphie-labels";

import type {GraphieData, GraphieLabel} from "./graphie-data";

const range: GraphieData["range"] = [
    [0, 10],
    [0, 10],
];

function label(overrides: Partial<GraphieLabel>): GraphieLabel {
    return {
        content: "A",
        coordinates: [5, 5],
        alignment: "center",
        typesetAsMath: false,
        ...overrides,
    };
}

describe("placeLabel", () => {
    it("centres a centred label's padded box on its point", () => {
        // Arrange, Act
        const box = placeLabel(
            label({alignment: "center"}),
            range,
            {width: 200, height: 200, scale: 1},
            20,
            10,
        );

        // Assert
        expect(box).toEqual({
            left: 100 - 17,
            top: 100 - 12,
            width: 34,
            height: 24,
            padding: 7,
            rotation: 0,
        });
    });

    it("scales the padding with the drawing", () => {
        // Arrange, Act
        const box = placeLabel(
            label({alignment: "below"}),
            range,
            {width: 100, height: 100, scale: 0.5},
            20,
            10,
        );

        // Assert
        expect(box).toMatchObject({
            left: 50 - 13.5,
            top: 50,
            width: 27,
            height: 17,
            padding: 3.5,
        });
    });

    it("turns a label by its CSS rotation", () => {
        // Arrange, Act
        const box = placeLabel(
            label({style: {transform: "rotate(-90deg)"}}),
            range,
            {width: 200, height: 200, scale: 1},
            20,
            10,
        );

        // Assert
        expect(box.rotation).toBe(-90);
    });
});

describe("getLabelsBounds", () => {
    it("is the drawing when every label is inside it", () => {
        // Arrange, Act
        const bounds = getLabelsBounds(100, 50, [
            {left: 10, top: 10, width: 20, height: 10, padding: 0, rotation: 0},
        ]);

        // Assert
        expect(bounds).toEqual({x: 0, y: 0, width: 100, height: 50});
    });

    it("grows to hold a turned label sticking out to the left", () => {
        // Arrange, Act
        // 40 wide and 10 tall, turned upright about its centre (0, 25), it
        // spans x -5 to 5 and y 5 to 45.
        const bounds = getLabelsBounds(100, 50, [
            {
                left: -20,
                top: 20,
                width: 40,
                height: 10,
                padding: 0,
                rotation: -90,
            },
        ]);

        // Assert
        expect(bounds).toEqual({x: -5, y: 0, width: 105, height: 50});
    });
});
