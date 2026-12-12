import {englishGraphStrings} from "@khanacademy/perseus-graph-logic";

import {mockStrings} from "../../strings";

// Any parameter an English string asks for, named after itself.
const params = new Proxy({}, {get: (_, name) => `<${String(name)}>`});

describe("englishGraphStrings", () => {
    const perseusStrings = new Map<string, unknown>(
        Object.entries(mockStrings),
    );

    it.each(Object.entries(englishGraphStrings))(
        "matches Perseus's English for %s",
        (key, ours: unknown) => {
            // Arrange
            const perseus = perseusStrings.get(key);

            // Act
            const render = (s: unknown) =>
                typeof s === "function" ? s(params) : s;

            // Assert
            expect(render(ours)).toEqual(render(perseus));
        },
    );
});
