import {act} from "@testing-library/react";

import {renderQuestion} from "../../__testutils__/render-question";

import {getPromptJSON} from "./phet-simulation-ai-utils";

import type {PerseusRenderer} from "@khanacademy/perseus-core";
import type {Mock} from "@rstest/core";

const question1: PerseusRenderer = {
    content:
        "Do this fun PhET simulation! A projectile data lab!\n[[\u2603 phet-simulation 1]]\n",
    images: {},
    widgets: {
        "phet-simulation 1": {
            graded: false,
            version: {major: 0, minor: 0},
            static: false,
            type: "phet-simulation",
            options: {
                url: "https://phet.colorado.edu/sims/html/projectile-data-lab/latest/projectile-data-lab_all.html",
                description: "Projectile Data Lab",
            },
            alignment: "block",
        },
    },
};

describe("PhET Simulation AI utils", () => {
    beforeEach(() => {
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        global.fetch = rs.fn(() =>
            Promise.resolve({
                json: () =>
                    Promise.resolve({
                        en: {stringConstant: "localized string"},
                    }),
                ok: true,
            }),
        ) as Mock;
    });

    it("it returns JSON with the expected format and fields", () => {
        const resultJSON = getPromptJSON();

        expect(resultJSON).toEqual({
            type: "phet-simulation",
            isSupported: false,
            message: "",
        });
    });

    it("should get prompt json which matches the state of the UI", async () => {
        // Arrange
        const {renderer} = renderQuestion(question1, {
            apiOptions: {isMobile: false},
        });
        // Wait for the widget to fetch its data and update its state. RTL logs
        // an error if the state update happens outside an act() call.
        await act(() => Promise.resolve());

        // Act
        const json = renderer.getPromptJSON();

        // Assert
        expect(json).toEqual({
            content:
                "Do this fun PhET simulation! A projectile data lab!\n[[\u2603 phet-simulation 1]]\n",
            widgets: {
                "phet-simulation 1": {
                    type: "phet-simulation",
                    isSupported: false,
                    message: "",
                },
            },
        });
    });
});
