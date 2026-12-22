import {act, render, screen} from "@testing-library/react";
import * as React from "react";

import * as Dependencies from "../../dependencies";
import {testDependencies} from "../../testing/test-dependencies";

import GraphLabelText from "./graph-label-text";

import type {JiptRenderer} from "../../types";

const CROWDIN_PLACEHOLDER = "crwdns123:0crwdne123:0";
const REGISTRY_INDEX = 7;

function mockJiptDependencies({useJIPT}: {useJIPT: boolean}) {
    const addComponent = rs.fn().mockReturnValue(REGISTRY_INDEX);
    rs.spyOn(Dependencies, "getDependencies").mockReturnValue({
        ...testDependencies,
        JIPT: {useJIPT},
        rendererTranslationComponents: {
            addComponent,
            removeComponentAtIndex: rs.fn(),
        },
    });
    return {addComponent};
}

describe("GraphLabelText", () => {
    it("renders the label through TeX", () => {
        // Arrange
        mockJiptDependencies({useJIPT: false});

        // Act
        render(<GraphLabelText labelText="Area" />);

        // Assert
        expect(screen.getByText("\\text{Area}")).toHaveClass("mock-TeX");
    });

    it("renders a Crowdin placeholder as plain text marked with its translation registry index", () => {
        // Arrange
        mockJiptDependencies({useJIPT: true});

        // Act
        render(<GraphLabelText labelText={CROWDIN_PLACEHOLDER} />);

        // Assert
        expect(screen.getByText(CROWDIN_PLACEHOLDER)).toHaveAttribute(
            "data-perseus-component-index",
            String(REGISTRY_INDEX),
        );
    });

    it("renders the translation through TeX once it arrives", () => {
        // Arrange
        const {addComponent} = mockJiptDependencies({useJIPT: true});
        render(<GraphLabelText labelText={CROWDIN_PLACEHOLDER} />);
        const registeredText: JiptRenderer = addComponent.mock.calls[0][0];

        // Act
        act(() => registeredText.replaceJiptContent("Площ"));

        // Assert
        expect(screen.getByText("\\text{Площ}")).toHaveClass("mock-TeX");
    });
});
