import {act, renderHook} from "@testing-library/react";

import * as Dependencies from "../dependencies";
import {testDependencies} from "../testing/test-dependencies";

import {useJiptText} from "./use-jipt-text";

import type {JiptRenderer} from "../types";

const CROWDIN_PLACEHOLDER = "crwdns123:0crwdne123:0";
const NEW_CROWDIN_PLACEHOLDER = "crwdns456:0crwdne456:0";
const REGISTRY_INDEX = 7;

function mockJiptDependencies({useJIPT}: {useJIPT: boolean}) {
    const addComponent = rs.fn().mockReturnValue(REGISTRY_INDEX);
    const removeComponentAtIndex = rs.fn();
    rs.spyOn(Dependencies, "getDependencies").mockReturnValue({
        ...testDependencies,
        JIPT: {useJIPT},
        rendererTranslationComponents: {addComponent, removeComponentAtIndex},
    });
    return {addComponent, removeComponentAtIndex};
}

describe("useJiptText", () => {
    it("returns the original text and doesn't add it to the translation registry when JIPT is off", () => {
        // Arrange
        const {addComponent} = mockJiptDependencies({useJIPT: false});

        // Act
        const {result} = renderHook(() => useJiptText(CROWDIN_PLACEHOLDER));

        // Assert
        expect(result.current).toEqual({
            displayText: CROWDIN_PLACEHOLDER,
            isAwaitingTranslation: false,
            jiptRegistryIndex: null,
        });
        expect(addComponent).not.toHaveBeenCalled();
    });

    it("returns the original text and doesn't add it to the translation registry when it isn't a Crowdin placeholder", () => {
        // Arrange
        const {addComponent} = mockJiptDependencies({useJIPT: true});

        // Act
        const {result} = renderHook(() => useJiptText("Area"));

        // Assert
        expect(result.current).toEqual({
            displayText: "Area",
            isAwaitingTranslation: false,
            jiptRegistryIndex: null,
        });
        expect(addComponent).not.toHaveBeenCalled();
    });

    it("returns the text's translation registry index while it awaits a translation", () => {
        // Arrange
        mockJiptDependencies({useJIPT: true});

        // Act
        const {result} = renderHook(() => useJiptText(CROWDIN_PLACEHOLDER));

        // Assert
        expect(result.current).toEqual({
            displayText: CROWDIN_PLACEHOLDER,
            isAwaitingTranslation: true,
            jiptRegistryIndex: REGISTRY_INDEX,
        });
    });

    it("returns the translation once it arrives", () => {
        // Arrange
        const {addComponent} = mockJiptDependencies({useJIPT: true});
        const {result} = renderHook(() => useJiptText(CROWDIN_PLACEHOLDER));
        const registeredText: JiptRenderer = addComponent.mock.calls[0][0];

        // Act
        act(() => registeredText.replaceJiptContent("Площ"));

        // Assert
        expect(result.current).toEqual({
            displayText: "Площ",
            isAwaitingTranslation: false,
            jiptRegistryIndex: null,
        });
    });

    it("ignores an earlier translation and re-registers when the text changes", () => {
        // Arrange
        const {addComponent, removeComponentAtIndex} = mockJiptDependencies({
            useJIPT: true,
        });
        const {result, rerender} = renderHook(
            ({text}) => useJiptText(text),
            {initialProps: {text: CROWDIN_PLACEHOLDER}},
        );
        const registeredText: JiptRenderer = addComponent.mock.calls[0][0];
        act(() => registeredText.replaceJiptContent("Площ"));

        // Act
        rerender({text: NEW_CROWDIN_PLACEHOLDER});

        // Assert
        expect(result.current).toEqual({
            displayText: NEW_CROWDIN_PLACEHOLDER,
            isAwaitingTranslation: true,
            jiptRegistryIndex: REGISTRY_INDEX,
        });
        expect(removeComponentAtIndex).toHaveBeenCalledWith(REGISTRY_INDEX);
        expect(addComponent).toHaveBeenCalledTimes(2);
    });

    it("removes the text from the translation registry when unmounted", () => {
        // Arrange
        const {removeComponentAtIndex} = mockJiptDependencies({useJIPT: true});
        const {unmount} = renderHook(() => useJiptText(CROWDIN_PLACEHOLDER));

        // Act
        unmount();

        // Assert
        expect(removeComponentAtIndex).toHaveBeenCalledWith(REGISTRY_INDEX);
    });
});
