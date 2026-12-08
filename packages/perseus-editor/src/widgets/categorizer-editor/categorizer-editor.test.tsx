import {ApiOptions, Dependencies} from "@khanacademy/perseus";
import {generateCategorizerOptions} from "@khanacademy/perseus-core";
import {render, screen} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import {testDependencies} from "../../testing/test-dependencies";

import CategorizerEditor from "./categorizer-editor";

import type {UserEvent} from "@testing-library/user-event";

describe("categorizer-editor", () => {
    let userEvent: UserEvent;
    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });

        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    it("should render", async () => {
        render(
            <CategorizerEditor
                onChange={() => undefined}
                apiOptions={ApiOptions.defaults}
                options={generateCategorizerOptions()}
            />,
        );

        expect(
            await screen.findByText("Randomize item order"),
        ).toBeInTheDocument();
    });

    it("should be possible to change randomize item order", async () => {
        const onChangeMock = rs.fn();

        render(
            <CategorizerEditor
                onChange={onChangeMock}
                apiOptions={ApiOptions.defaults}
                options={generateCategorizerOptions({randomizeItems: false})}
            />,
        );

        await userEvent.click(
            screen.getByRole("checkbox", {
                name: "Randomize item order",
            }),
        );

        expect(onChangeMock).toHaveBeenCalledWith(
            expect.objectContaining({randomizeItems: true}),
        );
    });
});
