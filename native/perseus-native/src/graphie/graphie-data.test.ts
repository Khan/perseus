import {
    getGraphieUrls,
    getLabelOffset,
    getLabelRotation,
    getSvgSize,
    graphPointToPixels,
    parseGraphieData,
} from "./graphie-data";

describe("getGraphieUrls", () => {
    it("returns the SVG and data file URLs for a graphie URL", () => {
        // Arrange, Act
        const urls = getGraphieUrls("web+graphie://example.com/abc");

        // Assert
        expect(urls).toEqual({
            svg: "https://example.com/abc.svg",
            data: "https://example.com/abc-data.json",
        });
    });
});

describe("parseGraphieData", () => {
    it("reads the JSON inside the JSONP callback", () => {
        // Arrange
        const text =
            'svgDataabc({"range":[[0,10],[0,5]],"labels":[' +
            '{"content":"x","coordinates":[1,2],"alignment":"below",' +
            '"typesetAsMath":true}]});';

        // Act
        const data = parseGraphieData(text);

        // Assert
        expect(data.range).toEqual([
            [0, 10],
            [0, 5],
        ]);
        expect(data.labels[0].content).toBe("x");
    });
});

describe("graphPointToPixels", () => {
    it("maps graph units onto the drawing, with y pointing down", () => {
        // Arrange
        const range = [
            [-10, 10],
            [0, 5],
        ] as const;

        // Act
        const point = graphPointToPixels([0, 5], range, 400, 100);

        // Assert
        expect(point).toEqual([200, 0]);
    });
});

describe("getLabelOffset", () => {
    it("centres a centred label on its point", () => {
        // Arrange, Act
        const offset = getLabelOffset("center", 20, 10);

        // Assert
        expect(offset).toEqual([-10, -5]);
    });

    it("puts a label below its point, centred across", () => {
        // Arrange, Act
        const offset = getLabelOffset("below", 20, 10);

        // Assert
        expect(offset).toEqual([-10, 0]);
    });

    it("moves a label at an angle out from its point", () => {
        // Arrange, Act
        const [dx, dy] = getLabelOffset(0, 20, 10);

        // Assert
        // At angle 0 the label sits to the right, centred vertically.
        expect(dx).toBeCloseTo(0);
        expect(dy).toBeCloseTo(-5);
    });
});

describe("getLabelRotation", () => {
    it("returns the degrees of a CSS rotate", () => {
        // Arrange, Act
        const rotation = getLabelRotation("rotate(-90deg)");

        // Assert
        expect(rotation).toBe(-90);
    });

    it("returns 0 without a rotation", () => {
        // Arrange, Act
        const rotation = getLabelRotation(undefined);

        // Assert
        expect(rotation).toBe(0);
    });
});

describe("getSvgSize", () => {
    it("reads the width and height attributes", () => {
        // Arrange, Act
        const size = getSvgSize('<svg width="415.2" height="314">');

        // Assert
        expect(size).toEqual({width: 415.2, height: 314});
    });

    it("falls back to the viewBox", () => {
        // Arrange, Act
        const size = getSvgSize('<svg viewBox="0 0 100 50">');

        // Assert
        expect(size).toEqual({width: 100, height: 50});
    });
});
