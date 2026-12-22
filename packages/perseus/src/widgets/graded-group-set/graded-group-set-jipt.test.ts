/**
 * These GradedGroupSet tests are specifically for the JIPT integration.
 * This widget renders differently when JIPT is active to make translation
 * easier for translators.
 */

import {renderQuestion} from "../../__testutils__/render-question";
import * as Dependencies from "../../dependencies";
import {testDependencies} from "../../testing/test-dependencies";

import {article1} from "./graded-group-set.testdata";

import type {Mock} from "@rstest/core";

describe("graded-group-set", () => {
    beforeEach(() => {
        rs.spyOn(Dependencies, "getDependencies").mockReturnValue({
            ...testDependencies,
            JIPT: {
                useJIPT: true,
            },
        });

        // Mocked for loading graphie in svg-image
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        global.fetch = rs.fn(() =>
            Promise.resolve({
                text: () => "",
                ok: true,
            }),
        ) as Mock;
    });

    it("should render all graded groups", () => {
        // Arrange and Act
        const {container} = renderQuestion(article1);

        // Assert
        expect(container).toMatchSnapshot();
    });
});
