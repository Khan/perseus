import {parseArgs} from "./parse-args";

describe("parseArgs", () => {
    it("returns the output directory", () => {
        // Arrange, Act
        const result = parseArgs(["dist/skills/perseus-widgets"]);

        // Assert
        expect(result).toEqual({outputDir: "dist/skills/perseus-widgets"});
    });

    it("throws a usage error when the output directory is missing", () => {
        // Arrange, Act
        const underTest = () => parseArgs([]);

        // Assert
        expect(underTest).toThrow("Usage: generate-widget-references.ts");
    });

    it("throws a usage error when given extra arguments", () => {
        // Arrange, Act
        const underTest = () => parseArgs(["out", "extra"]);

        // Assert
        expect(underTest).toThrow("Usage: generate-widget-references.ts");
    });
});
