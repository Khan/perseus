import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {Text} from "react-native";

import {loadTestFont} from "./__testutils__/font";
import {ItemRenderer} from "./item-renderer";
import {Renderer} from "./renderer";
import {ItemStoreProvider, useWidgetInput} from "./store/hooks";
import {createItemStore} from "./store/item-store";
import {registerWidget} from "./widgets/registry";

import type {FontData} from "@math-blocks/opentype";

// Skia needs a GPU or CanvasKit, which Jest has neither of. The drawing is
// all that's left out: typesetting, layout and labels are real.
jest.mock("./math/math-drawing", () => ({MathDrawing: () => null}));

let fontData: FontData;
beforeAll(async () => {
    fontData = await loadTestFont();
});

async function renderContent(
    element: React.ReactElement,
    item = "dropdown/basic",
) {
    const store = createItemStore(getSampleItem(item)!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>{element}</ItemStoreProvider>
        </FontDataContext.Provider>,
    );
    return store;
}

describe("Renderer", () => {
    it("renders text and labels math with its TeX", async () => {
        // Arrange, Act
        await renderContent(
            <Renderer content="The answer is $\frac{1}{2}$." />,
        );

        // Assert
        expect(screen.getByText("answer")).toBeOnTheScreen();
        expect(screen.getByLabelText("\\frac{1}{2}")).toBeOnTheScreen();
    });

    it("shows TeX it can't parse as text", async () => {
        // Arrange
        // Rows with different numbers of cells (math-blocks #1523).
        const tex = "\\begin{align} a&=b \\\\ c \\end{align}";

        // Act
        await renderContent(<Renderer content={`$${tex}$`} />);

        // Assert
        expect(
            screen.getByLabelText(`Math that couldn't be drawn: ${tex}`),
        ).toBeOnTheScreen();
    });

    it("renders a placeholder for a widget that isn't ported", async () => {
        // Arrange, Act
        await renderContent(
            <Renderer
                content="Pick: [[☃ orderer 1]]"
                widgets={{
                    // The placeholder doesn't read the options.
                    // eslint-disable-next-line no-restricted-syntax
                    "orderer 1": {type: "orderer", options: {} as any},
                }}
            />,
        );

        // Assert
        expect(
            screen.getByTestId("widget-placeholder-orderer 1"),
        ).toBeOnTheScreen();
    });

    it("re-renders only the widget whose input changed", async () => {
        // Arrange
        const renders: Record<string, number> = {};
        registerWidget({
            type: "numeric-input",
            inline: true,
            component: function CountingInput({widgetId}) {
                const {input} = useWidgetInput<{currentValue: string}>(
                    widgetId,
                );
                renders[widgetId] = (renders[widgetId] ?? 0) + 1;
                return <Text>{`${widgetId}: ${input.currentValue}`}</Text>;
            },
        });
        const store = await renderContent(
            <ItemRenderer />,
            "stress/fifty-numeric-inputs",
        );
        const before = {...renders};

        // Act
        await act(async () => {
            store
                .getState()
                .setWidgetInput(["numeric-input 7"], {currentValue: "14"});
        });

        // Assert
        expect(screen.getByText("numeric-input 7: 14")).toBeOnTheScreen();
        expect(renders["numeric-input 7"]).toBe(before["numeric-input 7"] + 1);
        expect(renders["numeric-input 8"]).toBe(before["numeric-input 8"]);
    });
});
