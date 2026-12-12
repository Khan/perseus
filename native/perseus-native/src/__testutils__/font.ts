import fs from "node:fs";
import path from "node:path";

import {getFontData, loadFontSubsets} from "@math-blocks/opentype";

import type {FontData} from "@math-blocks/opentype";

const SUBSETS = path.join(
    __dirname,
    "../../node_modules/@math-blocks/fonts/subsets/stix-two-math",
);

/** Loads the math font from disk, for tests that typeset math. */
export async function loadTestFont(): Promise<FontData> {
    const font = await loadFontSubsets(
        ["trig-geometry", "calculus", "linear-algebra", "sets-logic"],
        async (group) => {
            const data = fs.readFileSync(path.join(SUBSETS, `${group}.woff`));
            return data.buffer.slice(
                data.byteOffset,
                data.byteOffset + data.byteLength,
            );
        },
    );
    return getFontData(font, font.familyName);
}
