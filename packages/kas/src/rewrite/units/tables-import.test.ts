import {derivedUnits} from "./tables";

const parse = rs.hoisted(() => rs.fn());

rs.mock("../parse/parse", () => ({parse}));

describe("unit tables", () => {
    test("parse no definitions when imported", () => {
        // Arrange, Act
        const unitCount = Object.keys(derivedUnits).length;

        // Assert
        expect(unitCount).toBeGreaterThan(0);
        expect(parse).not.toHaveBeenCalled();
    });
});
