import type {PerseusCSProgramUserInput} from "../../validation.types";

export function getCSProgramStartUserInput(): PerseusCSProgramUserInput {
    return {status: "incomplete", message: null};
}
