/**
 * The snapshot test(s) are in a separate file to avoid IDs shifting
 * from new tests being added above them.
 *
 * This is because a number of components use `React.useId()` to generate IDs,
 * and `useId` counter is global, so changing any tests above the snapshot
 * tests unnecessarily causes ID shifts and therefore snapshot updates.
 *
 * Note that adding new tests here that are not at the end of this file will
 * also expectedly cause ID shifts.
 *
 * Non-snapshot tests for the editor page can be found in
 * packages/perseus-editor/src/editor-page.test.tsx.
 */
import {Dependencies} from "@khanacademy/perseus";
import {act, render} from "@testing-library/react";
import * as React from "react";

import {comprehensiveQuestion} from "./__testdata__/all-widgets.testdata";
import EditorPage from "./editor-page";
import {
    testDependencies,
    testDependenciesV2,
} from "./testing/test-dependencies";
import {registerAllWidgetsAndEditorsForTesting} from "./util/register-all-widgets-and-editors.testutils";

describe("EditorPage", () => {
    beforeAll(() => {
        registerAllWidgetsAndEditorsForTesting();
    });

    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
        Dependencies.setDependencies(testDependencies);
    });

    it(
        "should match snapshot for editing disabled for all widgets",
        async () => {
            // Arrange, Act
            const {container} = render(
                <EditorPage
                    dependencies={testDependenciesV2}
                    question={comprehensiveQuestion} // question with all widgets
                    apiOptions={{editingDisabled: true}} // editing disabled
                    onChange={() => {}}
                    previewDevice="desktop"
                    previewURL=""
                    itemId="itemId"
                    jsonMode={false}
                    widgetsAreOpen={true}
                />,
            );
            // Wait for plotter's card resizing to settle. RTL logs an error if
            // the resize happens outside an act() call.
            await act(() => Promise.resolve());

            // Assert
            // Note: the interactive-graph movable point renders fill/stroke="none"
            // here because its color now comes from tokenValue(), which reads a CSS
            // custom property. jsdom doesn't define those variables, so it resolves
            // to "" and Raphael renders it as "none". The real color resolves in a
            // browser (covered by Chromatic). See movable-point.tsx / .test.ts.
            expect(container).toMatchSnapshot();
        },
        20_000 /* increase timeout - this is a huge snapshot! */,
    );
});
