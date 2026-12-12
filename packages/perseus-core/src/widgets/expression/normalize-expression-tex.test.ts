import {normalizeExpressionTex} from "./normalize-expression-tex";

describe("normalizeExpressionTex", () => {
    it("turns international operator names into English ones", () => {
        // Arrange, Act
        const tex = normalizeExpressionTex("\\operatorname{sen}x");

        // Assert
        expect(tex).toBe("\\sin x");
    });

    it("leaves other operator names as they are", () => {
        // Arrange, Act
        const tex = normalizeExpressionTex("\\operatorname{foo}x");

        // Assert
        expect(tex).toBe("\\foo x");
    });

    it("leaves TeX without operator names unchanged", () => {
        // Arrange, Act
        const tex = normalizeExpressionTex("\\frac{1}{2}");

        // Assert
        expect(tex).toBe("\\frac{1}{2}");
    });
});
