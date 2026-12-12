/* eslint-disable testing-library/no-container, testing-library/no-node-access --
 * A drawing has no roles or text to query by, so these tests read the SVG
 * elements themselves. */
import {render} from "@testing-library/react";
import * as React from "react";

import {gridLines} from "../builders/grid";
import {ellipse, point, text} from "../builders/shapes";
import {group} from "../scene";
import {lightTheme} from "../theme";

import {SceneSvg} from "./scene-svg";

import type {Viewport} from "../viewport";

const viewport: Viewport = {
    range: [
        [-5, 5],
        [-5, 5],
    ],
    width: 400,
    height: 400,
};

describe("SceneSvg", () => {
    it("fits the graph's range into an svg the viewport's size", () => {
        // Arrange, Act
        const {container} = render(
            <SceneSvg scene={group("root", [])} viewport={viewport} />,
        );

        // Assert
        const svg = container.querySelector("svg");
        expect(svg).toHaveAttribute("viewBox", "-200 -200 400 400");
        expect(svg).toHaveAttribute("width", "400");
    });

    it("draws each node with its id", () => {
        // Arrange
        const scene = group("root", [
            gridLines(viewport, {gridStep: [5, 5], theme: lightTheme}),
            point(viewport, "p", [1, 1], {color: "blue"}),
            ellipse(
                viewport,
                "e",
                [0, 0],
                [1, 2],
                {stroke: "red"},
                Math.PI / 2,
            ),
            text(viewport, "t", [0, 0], "A", {color: "black"}),
        ]);

        // Act
        const {container} = render(
            <SceneSvg scene={scene} viewport={viewport} />,
        );

        // Assert
        expect(container.querySelector('[data-id="p"]')).toHaveAttribute(
            "cx",
            "40",
        );
        expect(container.querySelector('[data-id="e"]')).toHaveAttribute(
            "transform",
            "rotate(-90 0 0)",
        );
        expect(container.querySelector('[data-id="t"]')).toHaveTextContent("A");
        expect(container.querySelectorAll("line")).toHaveLength(6);
    });

    it("clips a group to its rectangle", () => {
        // Arrange
        const scene = group(
            "clipped",
            [point(viewport, "p", [0, 0], {color: "blue"})],
            {clip: {x: -200, y: -200, width: 400, height: 400}},
        );

        // Act
        const {container} = render(
            <SceneSvg scene={scene} viewport={viewport} />,
        );

        // Assert
        const clipPath = container.querySelector("clipPath");
        expect(clipPath).not.toBeNull();
        expect(
            container.querySelector(`[clip-path="url(#${clipPath?.id})"]`),
        ).not.toBeNull();
    });
});
