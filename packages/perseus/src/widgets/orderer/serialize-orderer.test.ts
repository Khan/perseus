import {
    generateTestPerseusItem,
    generateTestPerseusRenderer,
} from "@khanacademy/perseus-core";
import {act} from "@testing-library/react";

import {renderItem} from "../../__testutils__/render-item";
import {renderQuestion} from "../../__testutils__/render-question";
import {registerAllWidgetsForTesting} from "../../util/register-all-widgets-for-testing";

import type {PerseusItem, PerseusRenderer} from "@khanacademy/perseus-core";

/**
 * [LEMS-3185] These are tests for the legacy Serialization API.
 *
 * This API is not built in a way that supports migrating data
 * between versions of Perseus JSON. In fact serialization
 * doesn't use WidgetOptions, but manipulated widget props; it's leveraging
 * what is considered an internal implementation detail to support
 * rehydrating previous state.
 *
 * The API is very fragile and likely broken. We have a ticket to remove it.
 * However we don't have the bandwidth to implement an alternative right now,
 * so I'm adding tests to make sure we're roughly still able to support
 * what little we've been supporting so far.
 *
 * This API needs to be removed and these tests need to be removed with it.
 */
describe("Orderer serialization", () => {
    function generateBasicOrderer(): PerseusRenderer {
        const item = generateTestPerseusRenderer({
            content: "[[☃ orderer 1]]",
            widgets: {
                "orderer 1": {
                    type: "orderer",
                    options: {
                        otherOptions: [],
                        layout: "horizontal",
                        options: [
                            {content: "1", images: {}, widgets: {}},
                            {content: "3", images: {}, widgets: {}},
                            {content: "2", images: {}, widgets: {}},
                        ],
                        correctOptions: [
                            {content: "1", images: {}, widgets: {}},
                            {content: "2", images: {}, widgets: {}},
                            {content: "3", images: {}, widgets: {}},
                        ],
                        height: "normal",
                    },
                },
            },
        });
        return item;
    }

    beforeAll(() => {
        registerAllWidgetsForTesting();
    });

    afterEach(() => {
        // The Renderer uses a timer to wait for widgets to complete rendering.
        // If we don't spin the timers here, then the timer fires in the test
        // _after_ and breaks it because we do setState() in the callback,
        // and by that point the component has been unmounted.
        act(() => rs.runOnlyPendingTimers());
    });

    it("should serialize the current state", async () => {
        // Arrange
        const {renderer} = renderQuestion(generateBasicOrderer());

        const [orderer] = renderer.findWidgets("orderer 1");
        act(() => orderer.setListValues(["2", "1", "3"]));

        // Act
        const state = renderer.getSerializedState();

        // Assert
        expect(state).toEqual({
            "orderer 1": {
                alignment: "block",
                static: false,
                // ???
                otherOptions: [],
                // The correct order
                correctOptions: [
                    {
                        content: "1",
                        images: {},
                        widgets: {},
                    },
                    {
                        content: "2",
                        images: {},
                        widgets: {},
                    },
                    {
                        content: "3",
                        images: {},
                        widgets: {},
                    },
                ],
                // The shuffled order
                options: [
                    {
                        content: "1",
                        images: {},
                        widgets: {},
                    },
                    {
                        content: "3",
                        images: {},
                        widgets: {},
                    },
                    {
                        content: "2",
                        images: {},
                        widgets: {},
                    },
                ],
                // the user input
                current: [
                    {
                        content: "2",
                    },
                    {
                        content: "1",
                    },
                    {
                        content: "3",
                    },
                ],
                height: "normal",
                layout: "horizontal",
            },
        });
    });
});
