import {group, lightTheme, point} from "@khanacademy/perseus-graph-scene";
import {FontDataContext} from "@math-blocks/react-common";
import {render, screen} from "@testing-library/react-native";
import * as React from "react";

import {loadTestFont} from "../__testutils__/font";

import {SceneDrawing} from "./scene-drawing";
import {SceneDrawing as WebSceneDrawing} from "./scene-drawing.web";

import type {Viewport} from "@khanacademy/perseus-graph-scene";
import type {FontData} from "@math-blocks/opentype";

// A replaced picture is disposed of in an animation frame; fake timers
// keep that frame from running after the test environment is gone.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    fontData = await loadTestFont();
});

const viewport: Viewport = {
    range: [
        [-10, 10],
        [-10, 10],
    ],
    width: 200,
    height: 100,
};
const scene = group("g", [
    point(viewport, "p", [0, 0], {color: lightTheme.interactive}),
]);

describe("SceneDrawing", () => {
    it("takes the viewport's size", async () => {
        // Arrange, Act
        await render(
            <FontDataContext.Provider value={fontData}>
                <SceneDrawing scene={scene} viewport={viewport} />
            </FontDataContext.Provider>,
        );

        // Assert
        expect(screen.toJSON()).toHaveStyle({width: 200, height: 100});
    });
});

describe("SceneDrawing on the web", () => {
    it("draws the scene into an image as big as the drawing", async () => {
        // Arrange, Act
        await render(
            <FontDataContext.Provider value={fontData}>
                <WebSceneDrawing
                    scene={scene}
                    viewport={viewport}
                    overflow={10}
                />
            </FontDataContext.Provider>,
        );

        // Assert
        const image = screen.getByTestId("graph-scene");
        expect(image.props.source.uri).toMatch(/^data:image\/png;base64,/);
        expect(image).toHaveStyle({
            left: -10,
            top: -10,
            width: 220,
            height: 120,
        });
    });
});
