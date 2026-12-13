/**
 * Records the controls a screen reader finds in each Perseus Native sample
 * item as web Perseus renders it: role and accessible name, in reading
 * order. Perseus Native's tests compare their own tree with it. Set
 * UPDATE_NATIVE_FIXTURES=1 to rewrite the fixture after the samples change.
 */
import fs from "node:fs";
import path from "node:path";

import {screen} from "@testing-library/react";

import {renderQuestion} from "../__testutils__/render-question";

import type {PerseusItem} from "@khanacademy/perseus-core";

const samplesDir = path.join(__dirname, "../../../../native/samples");
const itemsDir = path.join(samplesDir, "items");
const fixturePath = path.join(samplesDir, "fixtures/web-accessibility.json");

/** The roles of the things a learner can act on. */
const CONTROL_ROLES = [
    "button",
    "checkbox",
    "combobox",
    "link",
    "menuitem",
    "radio",
    "slider",
    "switch",
    "textbox",
];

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

/** The item's controls as "role: name", in document order. */
function recordControls(item: PerseusItem): Array<string> {
    const {unmount} = renderQuestion(item.question);
    const found: Array<[Element, string]> = [];
    for (const role of CONTROL_ROLES) {
        // The name matcher sees each element's computed name; use it to
        // collect them.
        screen.queryAllByRole(role, {
            name: (name, element) => {
                // A button that's pressed or not is a toggle, as a native
                // radio or checkbox is.
                const kind =
                    role === "button" && element.hasAttribute("aria-pressed")
                        ? "toggle"
                        : role;
                found.push([element, `${kind}: ${name}`]);
                return true;
            },
        });
    }
    unmount();
    return found
        .sort(([a], [b]) =>
            (a.compareDocumentPosition(b) &
                Node.DOCUMENT_POSITION_FOLLOWING) !==
            0
                ? -1
                : 1,
        )
        .map(([, entry]) => entry);
}

describe("Perseus Native accessibility fixture", () => {
    it("matches web Perseus's controls for every sample item", () => {
        // Arrange
        const recorded = Object.fromEntries(
            listItems().map(([id, item]) => [id, recordControls(item)]),
        );
        if (process.env.UPDATE_NATIVE_FIXTURES) {
            fs.writeFileSync(
                fixturePath,
                JSON.stringify(recorded, null, 4) + "\n",
            );
        }

        // Act
        const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

        // Assert
        expect(fixture).toEqual(recorded);
    });
});
