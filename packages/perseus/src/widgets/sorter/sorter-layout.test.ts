import {
    getSingleRowMinWidth,
    getSorterLayout,
    getStaggeredMinWidth,
} from "./sorter-layout";

function getTimelineLayoutAtWidth(count: number, width: number) {
    return getSorterLayout({
        variant: "timeline",
        layout: "horizontal",
        count,
        fitsSingleRow: width >= getSingleRowMinWidth(count),
        fitsStaggered: width >= getStaggeredMinWidth(count),
    });
}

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
                fitsSingleRow: true,
                fitsStaggered: true,
            });

            // Assert
            expect(result).toBe(expected);
        });

        it("returns vertical when the layout is vertical", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "vertical",
                count: 3,
                fitsSingleRow: true,
                fitsStaggered: true,
            });

            // Assert
            expect(result).toBe("vertical");
        });

        it("returns staggered when a single row doesn't fit", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "horizontal",
                count: 3,
                fitsSingleRow: false,
                fitsStaggered: true,
            });

            // Assert
            expect(result).toBe("staggered");
        });

        it("returns vertical when the staggered layout doesn't fit", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "timeline",
                layout: "horizontal",
                count: 3,
                fitsSingleRow: false,
                fitsStaggered: false,
            });

            // Assert
            expect(result).toBe("vertical");
        });

        it.each([
            {count: 3, singleRow: 368, staggered: 240},
            {count: 4, singleRow: 496, staggered: 304},
        ])(
            "switches $count cards from single row to staggered at " +
                "$singleRow px and to vertical at $staggered px",
            ({count, singleRow, staggered}) => {
                // Arrange, Act
                const results = [
                    getTimelineLayoutAtWidth(count, singleRow),
                    getTimelineLayoutAtWidth(count, singleRow - 1),
                    getTimelineLayoutAtWidth(count, staggered),
                    getTimelineLayoutAtWidth(count, staggered - 1),
                ];

                // Assert
                expect(results).toEqual([
                    "single-row",
                    "staggered",
                    "staggered",
                    "vertical",
                ]);
            },
        );

        it.each([
            {count: 5, staggered: 368},
            {count: 6, staggered: 432},
            {count: 7, staggered: 496},
        ])(
            "switches $count cards from staggered to vertical at " +
                "$staggered px",
            ({count, staggered}) => {
                // Arrange, Act
                const results = [
                    getTimelineLayoutAtWidth(count, staggered),
                    getTimelineLayoutAtWidth(count, staggered - 1),
                ];

                // Assert
                expect(results).toEqual(["staggered", "vertical"]);
            },
        );

        it.each([5, 6, 7])("never returns single row for %i cards", (count) => {
            // Arrange, Act
            const result = getTimelineLayoutAtWidth(count, 10000);

            // Assert
            expect(result).toBe("staggered");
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

        it("returns vertical when the sorter is narrow", () => {
            // Arrange, Act
            const result = getSorterLayout({
                variant: "scale",
                layout: "horizontal",
                count: 3,
                isNarrow: true,
            });

            // Assert
            expect(result).toBe("vertical");
        });
    });
});
