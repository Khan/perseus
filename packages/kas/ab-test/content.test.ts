import {mkdir, mkdtemp, rm, writeFile} from "fs/promises";
import {tmpdir} from "os";
import {join} from "path";

import {createReadStats, readContentExport, readRendererFiles} from "./content";

import type {ContentUnit} from "./content";

const question = {content: "[[☃ expression 1]]", widgets: {}};

async function collect(
    units: AsyncIterable<ContentUnit>,
): Promise<ContentUnit[]> {
    const result: ContentUnit[] = [];
    for await (const unit of units) {
        result.push(unit);
    }
    return result;
}

describe("content readers", () => {
    let dir = "";

    beforeEach(async () => {
        dir = await mkdtemp(join(tmpdir(), "kas-ab-test-"));
    });

    afterEach(async () => {
        await rm(dir, {recursive: true, force: true});
    });

    async function write(path: string, content: string): Promise<void> {
        await mkdir(join(dir, path, ".."), {recursive: true});
        await writeFile(join(dir, path), content);
    }

    test("reads exercise and article records from a content export", async () => {
        // Arrange
        await write(
            "Exercise.TranslatedPerseusContent/en/a.json",
            JSON.stringify([
                {item_data: {question, hints: [], answerArea: {}}},
                {item_data: {_multi: {blurb: question}}},
                {item_data: {question: "not a renderer", hints: []}},
            ]),
        );
        await write(
            "Article.TranslatedPerseusContent/fr/b.json",
            JSON.stringify([question, {content: 1}]),
        );
        await write("Article.TranslatedPerseusContent/fr/c.json", "{");
        await write("Article.TranslatedPerseusContent/fr/d.json", "{}");
        await write("Article.TranslatedPerseusContent/fr/notes.txt", "");
        const stats = createReadStats();

        // Act
        const units = await collect(readContentExport(dir, stats));

        // Assert
        expect(units.map((unit) => unit.location)).toEqual([
            join("Exercise.TranslatedPerseusContent", "en", "a.json") + "#0",
            join("Exercise.TranslatedPerseusContent", "en", "a.json") + "#1",
            join("Article.TranslatedPerseusContent", "fr", "b.json") + "#0",
        ]);
        expect(stats).toEqual({
            files: 4,
            unreadableFiles: 1,
            records: 5,
            malformedRecords: 4,
        });
    });

    test("reads single renderer files", async () => {
        // Arrange
        await write("00/a.json", JSON.stringify(question));
        await write("00/b.json", JSON.stringify([question]));
        const stats = createReadStats();

        // Act
        const units = await collect(readRendererFiles(dir, stats));

        // Assert
        expect(units).toEqual([
            {location: join("00", "a.json"), root: question},
        ]);
        expect(stats.malformedRecords).toBe(1);
    });
});
