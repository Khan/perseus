import {Dependencies} from "@khanacademy/perseus";
import {generateDefinitionOptions} from "@khanacademy/perseus-core";
import {render, screen} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import {testDependencies} from "../../testing/test-dependencies";

import DefinitionEditor from "./definition-editor";

import type {UserEvent} from "@testing-library/user-event";

describe("definition-editor", () => {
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
            <DefinitionEditor
                options={generateDefinitionOptions()}
                onChange={() => undefined}
            />,
        );

        expect(
            await screen.findByText("Definition style guide"),
        ).toBeInTheDocument();
    });

    it("should be possible to change the definition", async () => {
        const onChangeMock = rs.fn();

        render(
            <DefinitionEditor
                options={{togglePrompt: "", definition: "the definition"}}
                onChange={onChangeMock}
            />,
        );

        const input = screen.getByRole("textbox", {
            name: "Word to be defined:",
        });
        await userEvent.type(input, "a");

        expect(onChangeMock).toHaveBeenCalledWith({
            togglePrompt: "a",
            definition: "the definition",
        });
    });
});
