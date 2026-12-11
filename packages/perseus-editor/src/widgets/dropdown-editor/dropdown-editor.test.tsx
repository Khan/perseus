import {Dependencies} from "@khanacademy/perseus";
import {generateDropdownOptions} from "@khanacademy/perseus-core";
import {render, screen} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import {testDependencies} from "../../testing/test-dependencies";

import DropdownEditor from "./dropdown-editor";

import type {UserEvent} from "@testing-library/user-event";

describe("dropdown-editor", () => {
    let userEvent: UserEvent;
    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });

        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
    });

    it("should be possible to modify placeholder text", async () => {
        const onChangeMock = rs.fn();

        render(
            <DropdownEditor
                onChange={onChangeMock}
                options={generateDropdownOptions({placeholder: ""})}
            />,
        );

        const input = screen.getByPlaceholderText("Placeholder value");
        await userEvent.type(input, "a");

        expect(onChangeMock).toHaveBeenCalledWith(
            expect.objectContaining({placeholder: "a"}),
        );
    });

    it("should be possible to delete choice", async () => {
        const onChangeMock = rs.fn();

        render(
            <DropdownEditor
                onChange={onChangeMock}
                options={generateDropdownOptions({
                    choices: [{content: "", correct: false}],
                })}
            />,
        );

        await userEvent.click(
            screen.getByRole("button", {name: "Delete choice"}),
        );

        expect(onChangeMock).toHaveBeenCalledWith(
            expect.objectContaining({choices: []}),
        );
    });

    it("should be possible to add choice", async () => {
        const onChangeMock = rs.fn();

        render(
            <DropdownEditor
                onChange={onChangeMock}
                options={generateDropdownOptions({
                    choices: [{content: "", correct: false}],
                })}
            />,
        );

        await userEvent.click(
            screen.getByRole("button", {name: "Add a choice"}),
        );

        expect(onChangeMock).toHaveBeenCalledWith(
            expect.objectContaining({
                choices: [
                    {content: "", correct: false},
                    {content: "", correct: false},
                ],
            }),
        );
    });

    it("should disable add and delete choice buttons when editingDisabled is true", () => {
        render(
            <DropdownEditor
                apiOptions={{editingDisabled: true}}
                onChange={() => {}}
                options={generateDropdownOptions()}
            />,
        );

        // Wonder Blocks buttons use aria-disabled instead of the disabled attribute
        expect(
            screen.getByRole("button", {name: "Add a choice"}),
        ).toHaveAttribute("aria-disabled", "true");
        expect(
            screen.getByRole("button", {name: "Delete choice"}),
        ).toHaveAttribute("aria-disabled", "true");
    });
});
