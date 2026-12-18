import {CoreWidgetRegistry} from "@khanacademy/perseus-core";

import {readWidgetRegistration} from "./widget-registrations";

describe("readWidgetRegistration", () => {
    it("returns the version and alignments the widget registered", () => {
        // Arrange
        CoreWidgetRegistry.registerWidget("test-widget", {
            name: "test-widget",
            version: {major: 4, minor: 1},
            supportedAlignments: ["inline", "block"],
            defaultWidgetOptions: {},
        });

        // Act
        const result = readWidgetRegistration("test-widget");

        // Assert
        expect(result).toEqual({
            version: {major: 4, minor: 1},
            supportedAlignments: ["inline", "block"],
            defaultAlignment: "inline",
        });
    });

    it("throws on a widget type that isn't registered", () => {
        // Arrange, Act
        const underTest = () => readWidgetRegistration("no-such-widget");

        // Assert
        expect(underTest).toThrow(
            'The "no-such-widget" widget isn\'t registered with ' +
                "@khanacademy/perseus-core",
        );
    });
});
