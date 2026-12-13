import {group} from "@khanacademy/perseus-graph-scene";

import {resolveSceneColors} from "./resolve-colors";

import type {SceneNode} from "@khanacademy/perseus-graph-scene";

const VARIABLES = {"var(--fg)": "#ededee", "var(--bg)": "#252531"};

describe("resolveSceneColors", () => {
    it("replaces CSS variables in paints and text with their values", () => {
        // Arrange
        const scene = group("root", [
            {
                kind: "circle",
                id: "dot",
                center: [0, 0],
                radius: 4,
                paint: {fill: "var(--bg)", stroke: "var(--fg)"},
            },
            {
                kind: "text",
                id: "label",
                text: "A",
                position: [0, 0],
                fontSize: 14,
                color: "var(--fg)",
                anchor: "start",
                baseline: "alphabetic",
            },
        ]);

        // Act
        const resolved = resolveSceneColors(scene, VARIABLES);

        // Assert
        expect(resolved).toMatchObject({
            children: [
                {paint: {fill: "#252531", stroke: "#ededee"}},
                {color: "#ededee"},
            ],
        });
    });

    it("returns the same scene when it has no CSS variables", () => {
        // Arrange
        const scene: SceneNode = group("root", [
            {
                kind: "line",
                id: "line",
                from: [0, 0],
                to: [1, 1],
                paint: {stroke: "#21242c"},
            },
        ]);

        // Act
        const resolved = resolveSceneColors(scene, VARIABLES);

        // Assert
        expect(resolved).toBe(scene);
    });
});
