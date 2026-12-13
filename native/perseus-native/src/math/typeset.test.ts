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
});
