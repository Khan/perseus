/**
 * Records web Perseus's start user input for every Perseus Native sample
 * item, so the native renderer's tests (which run React 19 and can't load
 * this package) can check that their item store starts from the same
 * input. Set UPDATE_NATIVE_FIXTURES=1 to rewrite the fixture after the
 * samples change.
 */
import fs from "node:fs";
import path from "node:path";

import {sharedInitializeUserInput} from "../user-input-manager";
import {registerAllWidgetsForTesting} from "../util/register-all-widgets-for-testing";

import type {PerseusItem} from "@khanacademy/perseus-core";

const samplesDir = path.join(__dirname, "../../../../native/samples");
const itemsDir = path.join(samplesDir, "items");
const fixturePath = path.join(samplesDir, "fixtures/web-start-user-input.json");

/** The problem numbers to record; they seed the widgets that shuffle. */
const PROBLEM_NUMS = [0, 1, 7];

function listItems(): Array<[string, PerseusItem]> {
    return fs
        .readdirSync(itemsDir, {withFileTypes: true})
        .filter((entry) => entry.isDirectory())
        .flatMap((group) =>
            fs
                .readdirSync(path.join(itemsDir, group.name))
                .filter((name) => name.endsWith(".json"))
                .map((name): [string, PerseusItem] => [
                    `${group.name}/${name.replace(/\.json$/, "")}`,
                    JSON.parse(
                        fs.readFileSync(
                            path.join(itemsDir, group.name, name),
                            "utf8",
                        ),
                    ),
                ]),
        )
        .sort(([a], [b]) => a.localeCompare(b));
}

function recordStartInput(): Record<string, Record<number, unknown>> {
    return Object.fromEntries(
        listItems().map(([id, item]) => [
            id,
            Object.fromEntries(
                PROBLEM_NUMS.map((problemNum) => [
                    problemNum,
                    sharedInitializeUserInput(
                        item.question.widgets,
                        problemNum,
                    ),
                ]),
            ),
        ]),
    );
}

describe("Perseus Native start input fixture", () => {
    beforeAll(() => {
        registerAllWidgetsForTesting();
    });

    it("matches web Perseus's start input for every sample item", () => {
        // Arrange
        const recorded = recordStartInput();
        if (process.env.UPDATE_NATIVE_FIXTURES) {
            fs.writeFileSync(
                fixturePath,
                JSON.stringify(recorded, null, 4) + "\n",
            );
        }

        // Act
        const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

        // Assert
        expect(fixture).toEqual(JSON.parse(JSON.stringify(recorded)));
    });
});
