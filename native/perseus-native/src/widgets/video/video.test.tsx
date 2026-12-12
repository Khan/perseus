import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {render, screen} from "@testing-library/react-native";
import * as React from "react";

import {registerAllWidgets} from "..";
import {loadTestFont} from "../../__testutils__/font";
import {ItemRenderer} from "../../item-renderer";
import {ItemStoreProvider} from "../../store/hooks";
import {createItemStore} from "../../store/item-store";

import type {FontData} from "@math-blocks/opentype";

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

describe("video widget", () => {
    it("embeds KA's player for the video's slug", async () => {
        // Arrange, Act
        const store = createItemStore(getSampleItem("video/basic")!.item);
        await render(
            <FontDataContext.Provider value={fontData}>
                <ItemStoreProvider store={store}>
                    <ItemRenderer />
                </ItemStoreProvider>
            </FontDataContext.Provider>,
        );

        // Assert
        expect(screen.getByLabelText("Khan Academy video wrapper")).toHaveProp(
            "source",
            {
                uri:
                    "https://www.khanacademy.org/embed_video" +
                    "?slug=biogeography-where-life-lives&internal_video_only=1",
            },
        );
    });
});
