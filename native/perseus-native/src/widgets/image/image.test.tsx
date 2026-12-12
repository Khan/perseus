import {getSampleItem} from "@internal/perseus-native-samples";
import {generateImageOptions} from "@khanacademy/perseus-core";
import {FontDataContext} from "@math-blocks/react-common";
import {fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import {imageWidget} from "./image";

import type {PerseusImageWidgetOptions} from "@khanacademy/perseus-core";
import type {FontData} from "@math-blocks/opentype";

// Pressable's press feedback uses timers; fake ones end with the test.
jest.useFakeTimers();

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

const ImageWidget = imageWidget.component;

function imageOptions(
    overrides: Parameters<typeof generateImageOptions>[0],
): PerseusImageWidgetOptions {
    return generateImageOptions({
        backgroundImage: {
            url: "https://cdn.kastatic.org/example.png",
            width: 300,
            height: 200,
        },
        alt: "A red square",
        ...overrides,
    });
}

async function renderImage(options: PerseusImageWidgetOptions) {
    const store = createItemStore(getSampleItem("image/basic")!.item);
    await render(
        <FontDataContext.Provider value={fontData}>
            <ItemStoreProvider store={store}>
                <ImageWidget
                    widgetId="image 1"
                    path={["image 1"]}
                    options={options}
                    isStatic={false}
                    widgetIndex={0}
                />
            </ItemStoreProvider>
        </FontDataContext.Provider>,
    );
}

// React Native Testing Library 14's fireEvent is async; the lint rule
// predates it.
/* eslint-disable testing-library/no-await-sync-events */

describe("image widget", () => {
    it("labels the image with its alt text", async () => {
        // Arrange, Act
        await renderImage(imageOptions({}));

        // Assert
        expect(screen.getByLabelText("A red square")).toBeOnTheScreen();
    });

    it("renders its title and caption", async () => {
        // Arrange, Act
        await renderImage(
            imageOptions({title: "Squares", caption: "A square"}),
        );

        // Assert
        expect(screen.getByText("Squares")).toBeOnTheScreen();
        expect(screen.getByText("square")).toBeOnTheScreen();
    });

    it("hides a decorative image from screen readers", async () => {
        // Arrange, Act
        await renderImage(imageOptions({decorative: true}));

        // Assert
        expect(screen.queryByLabelText("A red square")).toBeNull();
    });

    it("shows no explore button without a long description", async () => {
        // Arrange, Act
        await renderImage(imageOptions({}));

        // Assert
        expect(
            screen.queryByLabelText("Explore image and description"),
        ).toBeNull();
    });

    it("opens the long description from the explore button", async () => {
        // Arrange
        await renderImage(imageOptions({longDescription: "Four equal sides"}));

        // Act
        await fireEvent.press(
            screen.getByLabelText("Explore image and description"),
        );

        // Assert
        expect(screen.getByText("Description")).toBeOnTheScreen();
        expect(screen.getByText("Four")).toBeOnTheScreen();
    });
});
