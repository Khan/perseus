import {darkMathColors} from "../ui/theme";

import {parseContentTex} from "./typeset";

describe("parseContentTex", () => {
    it("leaves out TeX's sizing and overlap commands", () => {
        // Arrange, Act
        const {row} = parseContentTex("\\small\\mathllap{1}");

        // Assert
        expect(
            row?.children.map((node) => ("value" in node ? node.value : "?")),
        ).toEqual(["1"]);
    });

    it("draws KA's color macros in the colors it's given", () => {
        // Arrange, Act
        const light = JSON.stringify(parseContentTex("\\blue{x}").row);
        const dark = JSON.stringify(
            parseContentTex("\\blue{x}", darkMathColors).row,
        );

        // Assert
        expect({light, dark}).toEqual({
            light: expect.stringMatching(/#3D7586/i),
            dark: expect.stringMatching(/#87cbfc/i),
        });
    });
});
