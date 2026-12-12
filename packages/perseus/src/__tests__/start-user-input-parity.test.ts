/**
 * The start state of user input now lives in perseus-core, so that renderers
 * other than this one (such as the React Native renderer) start from exactly
 * the same state. These tests check that the web renderer's
 * `sharedInitializeUserInput` and perseus-core's `initializeUserInput` agree
 * on every question in data/questions, for several problem numbers (the seed
 * for widgets that shuffle).
 */
import fs from "node:fs";
import path from "node:path";

import {initializeUserInput} from "@khanacademy/perseus-core";

import {sharedInitializeUserInput} from "../user-input-manager";
import {registerAllWidgetsForTesting} from "../util/register-all-widgets-for-testing";

import type {PerseusRenderer} from "@khanacademy/perseus-core";

const questionsDir = path.join(__dirname, "../../../../data/questions");

function listQuestionFiles(dir: string): string[] {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            return listQuestionFiles(fullPath);
        }
        return entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

describe("start user input parity", () => {
    beforeAll(() => {
        registerAllWidgetsForTesting();
    });

    it("finds sample questions to compare", () => {
        // Arrange, Act
        const files = listQuestionFiles(questionsDir);

        // Assert
        expect(files.length).toBeGreaterThan(1000);
    });

    it.each([0, 1, 7])(
        "matches web Perseus for every sample question (problemNum %s)",
        (problemNum) => {
            // Arrange
            const files = listQuestionFiles(questionsDir);
            const mismatches: string[] = [];

            // Act
            for (const file of files) {
                const question: PerseusRenderer = JSON.parse(
                    fs.readFileSync(file, "utf8"),
                );
                const web = sharedInitializeUserInput(
                    question.widgets,
                    problemNum,
                );
                const core = initializeUserInput(question.widgets, problemNum);
                if (JSON.stringify(web) !== JSON.stringify(core)) {
                    mismatches.push(path.relative(questionsDir, file));
                }
            }

            // Assert
            expect(mismatches).toEqual([]);
        },
    );
});
