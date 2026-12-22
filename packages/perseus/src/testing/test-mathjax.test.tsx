import {act, render, waitFor} from "@testing-library/react";
import * as React from "react";

import {TestMathjax} from "./test-mathjax";

// Stubs the `document.fonts.ready` promise so tests can control
// when it resolves. Returns a function that resolves the promise.
// This simulates fonts loading.
function mockFontsLoading(): () => void {
    let resolveReady: () => void = () => {};
    const ready = new Promise<void>((resolve) => {
        resolveReady = resolve;
    });
    // The component only reads `ready`, so a partial stub is enough.
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const fonts = {status: "loading", ready} as unknown as FontFaceSet;
    rs.spyOn(document, "fonts", "get").mockReturnValue(fonts);
    return resolveReady;
}

describe("TestMathjax", () => {
    it("calls onRender only after document.fonts.ready resolves", async () => {
        // Arrange
        const finishLoadingFonts = mockFontsLoading();
        const onRender = rs.fn();

        // Act
        render(<TestMathjax onRender={onRender}>x^2</TestMathjax>);
        // Ensure any async tasks started during the render are flushed, so
        // that the assertion is valid.
        await Promise.resolve();

        // Assert
        expect(onRender).not.toHaveBeenCalled();

        // Act
        await act(async () => {
            finishLoadingFonts();
        });

        // Assert
        expect(onRender).toHaveBeenCalledTimes(1);
    });

    it("does not call onRender when unmounted before fonts finish loading", async () => {
        // Arrange
        const finishLoadingFonts = mockFontsLoading();
        const onRender = rs.fn();
        const {unmount} = render(
            <TestMathjax onRender={onRender}>x^2</TestMathjax>,
        );

        // Act
        unmount();
        await act(async () => {
            finishLoadingFonts();
        });

        // Assert
        expect(onRender).not.toHaveBeenCalled();
    });

    it("calls onRender when fonts are already loaded", async () => {
        // Arrange
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        const fonts = {ready: Promise.resolve()} as unknown as FontFaceSet;
        rs.spyOn(document, "fonts", "get").mockReturnValue(fonts);
        const onRender = rs.fn();

        // Act
        render(<TestMathjax onRender={onRender}>x^2</TestMathjax>);

        // Assert
        await waitFor(() => expect(onRender).toHaveBeenCalledTimes(1));
    });
});
