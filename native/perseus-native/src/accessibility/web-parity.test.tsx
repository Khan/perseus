import {sampleItems} from "@internal/perseus-native-samples";
import webControls from "@internal/perseus-native-samples/fixtures/web-accessibility.json";
import {FontDataContext} from "@math-blocks/react-common";
import {fireEvent, render, screen} from "@testing-library/react-native";
import * as React from "react";
import {GestureHandlerRootView} from "react-native-gesture-handler";

import {loadTestFont} from "../__testutils__/font";
import {ItemRenderer} from "../item-renderer";
import {ItemStoreProvider} from "../store/hooks";
import {createItemStore} from "../store/item-store";
import {registerAllWidgets} from "../widgets";

import {controlsOf, diffControls} from "./accessibility-tree";
import {knownDifferences} from "./known-differences";

import type {FontData} from "@math-blocks/opentype";

const web: Record<string, ReadonlyArray<string>> = webControls;

// RNTL 14's fireEvent returns a promise, which the lint rule doesn't know.
/* eslint-disable testing-library/no-await-sync-events */

let fontData: FontData;
beforeAll(async () => {
    registerAllWidgets();
    fontData = await loadTestFont();
});

describe.each(sampleItems.map((sample) => [sample.id, sample] as const))(
    "%s",
    (id, sample) => {
        it("has web Perseus's controls, but for its known differences", async () => {
            // Arrange
            await render(
                <GestureHandlerRootView>
                    <FontDataContext.Provider value={fontData}>
                        <ItemStoreProvider store={createItemStore(sample.item)}>
                            <ItemRenderer />
                        </ItemStoreProvider>
                    </FontDataContext.Provider>
                </GestureHandlerRootView>,
            );
            // Graphs draw once they know their width.
            for (const container of screen.queryAllByTestId(/-container$/, {
                includeHiddenElements: true,
            })) {
                await fireEvent(container, "layout", {
                    nativeEvent: {layout: {width: 456, height: 0}},
                });
            }

            // Act
            const difference = diffControls(
                web[id] ?? [],
                controlsOf(screen.container),
            );

            // Assert
            const {why: _, ...known} = knownDifferences[id] ?? {};
            expect(difference ?? {}).toEqual(known);
        });
    },
);
