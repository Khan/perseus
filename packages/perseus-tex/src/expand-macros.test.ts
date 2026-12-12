import {expandMacros} from "./expand-macros";
import {getMacros} from "./macros";

const macros = getMacros();

describe("expandMacros", () => {
    it.each([
        ["\\sen x", "\\operatorname{sen} x"],
        ["x \\in \\R", "x \\in \\mathbb{R}"],
        ["\\blue{x}", "\\textcolor{#3D7586}{x}"],
        ["\\blueE x", "\\textcolor{#3D7586}{x}"],
        ["\\red{\\blue{x}}", "\\textcolor{#D92916}{\\textcolor{#3D7586}{x}}"],
        ["\\$\\5", "\\$5"],
        ["\\bm x", "\\boldsymbol x"],
        ["\\bm{x}", "\\boldsymbol{x}"],
    ])("expands %s to %s", (input, expected) => {
        // Arrange, Act
        const result = expandMacros(input, macros);

        // Assert
        expect(result).toBe(expected);
    });

    it("leaves commands that aren't macros as they are", () => {
        // Arrange, Act
        const result = expandMacros("\\frac{1}{2} + \\sqrt{x}", macros);

        // Assert
        expect(result).toBe("\\frac{1}{2} + \\sqrt{x}");
    });

    it("leaves a macro whose argument is missing as it is", () => {
        // Arrange, Act
        const result = expandMacros("x + \\blue", macros);

        // Assert
        expect(result).toBe("x + \\blue");
    });

    it("draws color macros in the colors it's given", () => {
        // Arrange
        const darkMacros = getMacros({
            blue: "#9fd",
            green: "#0f0",
            gray: "#ccc",
            grayH: "#ddd",
            grayI: "#eee",
            purple: "#c9f",
            purpleD: "#d9f",
            pink: "#f9c",
            gold: "#fc6",
            red: "#f66",
        });

        // Act
        const result = expandMacros("\\blue{x}", darkMacros);

        // Assert
        expect(result).toBe("\\textcolor{#9fd}{x}");
    });

    it("stops expanding a macro that expands to itself", () => {
        // Arrange, Act
        const result = expandMacros("\\loop", {
            loop: {template: "\\loop", args: 0},
        });

        // Assert
        expect(result).toBe("\\loop");
    });
});
