/**
 * Screenshots of every Perseus Native sample item as web Perseus draws it,
 * for the side-by-side gallery that compares the two. Not a test: it runs
 * only when NATIVE_GALLERY_DIR names a folder to write the screenshots to.
 *
 *     NATIVE_GALLERY_DIR=/some/folder pnpm pw:ci \
 *         packages/perseus/src/__tests__/native-gallery.spec.ts \
 *         --project mobile
 */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

import {test} from "@internal/playwright";

import renderQuestion from "../testing/playwright/render-question";

import type {PerseusItem} from "@khanacademy/perseus-core";

const outDir = process.env.NATIVE_GALLERY_DIR;
const itemsDir = fileURLToPath(
    new URL("../../../../native/samples/items", import.meta.url),
);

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
        );
}

// It takes pictures; there's nothing to assert.
/* eslint-disable playwright/expect-expect */
for (const [id, item] of outDir ? listItems() : []) {
    test(`draws ${id}`, async ({mount, page}) => {
        const file = path.join(outDir!, `${id.replace(/\//g, "-")}.png`);
        try {
            const question = await renderQuestion(mount, item.question);
            await question.component.screenshot({
                path: file,
                animations: "disabled",
            });
        } catch {
            // An item whose assets never load (a made-up graphie in the
            // stress items, say) still gets a picture, of the whole page.
            await page.screenshot({path: file, animations: "disabled"});
        }
    });
}
