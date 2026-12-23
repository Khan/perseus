import {ApiOptions, Dependencies} from "@khanacademy/perseus";
import {generatePlotterOptions} from "@khanacademy/perseus-core";
import {act, render, screen} from "@testing-library/react";
import * as React from "react";

import {testDependencies} from "../../testing/test-dependencies";

import PlotterEditor from "./plotter-editor";

describe("PlotterEditor", () => {
    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    it("renders the Picture field when picUrl is null", async () => {
        render(
            <PlotterEditor
                {...generatePlotterOptions()}
                onChange={() => undefined}
                apiOptions={ApiOptions.defaults}
                static={false}
                type="pic"
                picUrl={null}
            />,
        );
        // Wait for plotter's card resizing to settle. RTL logs an error if
        // the resize happens outside an act() call.
        await act(() => Promise.resolve());

        expect(screen.getByText(/Picture:/)).toBeInTheDocument();
    });

    it("clears a stale image when picUrl changes to null", async () => {
        // Arrange — mock Image so we can trigger onload synchronously
        const mockImage: Partial<HTMLImageElement> & {
            onload: (() => void) | null;
        } = {
            onload: null,
            width: 100,
            height: 200,
        };
        // A `function`, not an arrow: the editor calls `new Image()`, and
        // some test runners construct a mock's implementation with `new`.
        rs.spyOn(global, "Image").mockImplementation(function () {
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            return mockImage as HTMLImageElement;
        });

        const {rerender} = render(
            <PlotterEditor
                {...generatePlotterOptions()}
                onChange={() => undefined}
                apiOptions={ApiOptions.defaults}
                static={false}
                type="pic"
                picUrl="https://example.com/image.png"
            />,
        );
        // Wait for plotter's card resizing to settle. RTL logs an error if
        // the resize happens outside an act() call.
        await act(() => Promise.resolve());

        // Act — fire onload to simulate the image loading
        act(() => {
            mockImage.onload?.();
        });

        // The non-square image warning should now be visible
        expect(
            screen.getByText(/You are using a picture which is not square/),
        ).toBeInTheDocument();

        // Act — clear the URL
        rerender(
            <PlotterEditor
                {...generatePlotterOptions()}
                onChange={() => undefined}
                apiOptions={ApiOptions.defaults}
                static={false}
                type="pic"
                picUrl={null}
            />,
        );
        // Wait for plotter's card resizing to settle. RTL logs an error if
        // the resize happens outside an act() call.
        await act(() => Promise.resolve());

        // Assert — stale warning should be gone
        expect(
            screen.queryByText(/You are using a picture which is not square/),
        ).not.toBeInTheDocument();
    });
});
