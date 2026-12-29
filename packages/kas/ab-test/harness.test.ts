import {mkdtemp, rm} from "fs/promises";
import {tmpdir} from "os";
import {join} from "path";

import {createReadStats, readRendererFiles} from "./content";
import {runContent} from "./harness";

describe("fast mode", () => {
    let dir = "";

    beforeEach(async () => {
        dir = await mkdtemp(join(tmpdir(), "kas-ab-fast-"));
    });

    afterEach(async () => {
        await rm(dir, {recursive: true, force: true});
    });

    test("finds no unregistered mismatches in data/questions", async () => {
        // Arrange
        const stats = createReadStats();
        const units = readRendererFiles(
            join(__dirname, "../../../data/questions"),
            stats,
        );

        // Act
        const summary = await runContent(units, stats, dir, () => {});

        // Assert
        expect(summary.cases).toBeGreaterThan(0);
        expect(summary.mismatches).toEqual({});
    });
});
