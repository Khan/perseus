import {runSelfCheck} from "./self-check";

describe("runSelfCheck", () => {
    it("passes every check without a DOM", () => {
        // Arrange, Act
        const results = runSelfCheck();

        // Assert
        expect(results.filter((r) => !r.ok)).toEqual([]);
    });
});
