import {getSorterLayout} from "./sorter-layout";

describe("getSorterLayout", () => {
    describe("timeline", () => {
        it.each([
            {count: 2, expected: "single-row"},
            {count: 3, expected: "single-row"},
            {count: 4, expected: "single-row"},
            {count: 5, expected: "staggered"},
            {count: 6, expected: "staggered"},
            {count: 7, expected: "staggered"},
            {count: 8, expected: "vertical"},
        ])("returns $expected for $count cards", ({count, expected}) => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "horizontal",
                count,
                isNarrow: false,
            });

            // Assert
            expect(result).toBe(expected);
        });

        it("returns vertical when the layout is vertical", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "vertical",
                count: 5,
                isNarrow: false,
            });

            // Assert
            expect(result).toBe("vertical");
        });

        it("returns vertical when the sorter is narrow", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "horizontal",
                count: 5,
                isNarrow: true,
            });

            // Assert
            expect(result).toBe("vertical");
        });
    });

    describe("scale", () => {
        it.each([
            {count: 2, expected: "single-row"},
            {count: 5, expected: "single-row"},
            {count: 6, expected: "vertical"},
        ])("returns $expected for $count cards", ({count, expected}) => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "scale",
                layout: "horizontal",
                count,
                isNarrow: false,
            });

            // Assert
            expect(result).toBe(expected);
        });
    });
});
