import {fixNonstandardSyntax, preprocessTex} from "./index";

describe("fixNonstandardSyntax", () => {
    it.each([
        // MathJax reads a digit as an argument, so only the first one needs
        // braces for it.
        ["\\dfrac12", "\\dfrac{1}2"],
        ["\\blue\\blue x", " x"],
        ["\\blue\\dfrac{1}{2}", "\\blue{\\dfrac{1}{2}}"],
    ])("fixes %s to %s", (input, expected) => {
        // Arrange, Act
        const result = fixNonstandardSyntax(input);

        // Assert
        expect(result).toBe(expected);
    });
});

describe("preprocessTex", () => {
    it("fixes syntax before expanding macros", () => {
        // Arrange, Act
        const result = preprocessTex("\\blue\\dfrac12");

        // Assert
        expect(result).toBe("\\textcolor{#3D7586}{\\dfrac{1}2}");
    });

    it("returns the same result for the same TeX", () => {
        // Arrange
        const first = preprocessTex("\\sen x");

        // Act
        const second = preprocessTex("\\sen x");

        // Assert
        expect(second).toBe(first);
    });
});
