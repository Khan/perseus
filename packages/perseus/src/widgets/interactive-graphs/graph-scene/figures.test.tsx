import {render} from "@testing-library/react";
import * as React from "react";

import {Ellipse} from "./figures";
import {GraphView} from "./graph-view";

describe("Ellipse", () => {
    it("turns counterclockwise on screen by a positive angle, as mafs's did", () => {
        // Arrange, Act
        const {container} = render(
            <GraphView width={200} height={200}>
                <Ellipse center={[0, 0]} radius={[2, 1]} angle={Math.PI / 6} />
            </GraphView>,
        );

        // Assert
        // SVG's rotate() turns clockwise on screen, so a counterclockwise
        // turn is a negative one.
        // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
        const ellipse = container.querySelector("ellipse");
        const degrees = Number(
            ellipse?.getAttribute("transform")?.match(/^rotate\((\S+) /)?.[1],
        );
        expect(degrees).toBeCloseTo(-30);
    });
});
