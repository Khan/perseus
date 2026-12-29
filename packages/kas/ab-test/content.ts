/**
 * Streams Perseus content from disk, one file at a time, so the harness can
 * run over more than a million files without loading the tree into memory.
 */
import {opendir, readFile} from "fs/promises";
import {join, relative} from "path";

export type JsonObject = Record<string, unknown>;

/** One piece of content to extract KAS strings from. */
export type ContentUnit = {
    /** File (relative to the content directory) and record index. */
    location: string;
    root: JsonObject;
};

export type ReadStats = {
    files: number;
    unreadableFiles: number;
    records: number;
    malformedRecords: number;
};

export function createReadStats(): ReadStats {
    return {files: 0, unreadableFiles: 0, records: 0, malformedRecords: 0};
}

export function isJsonObject(value: unknown): value is JsonObject {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** A `PerseusRenderer`: Markdown `content` and a map of widgets. */
export function isRenderer(value: unknown): value is JsonObject {
    return (
        isJsonObject(value) &&
        typeof value.content === "string" &&
        isJsonObject(value.widgets)
    );
}

/**
 * An exercise record, whose `item_data` is a `PerseusItem`, or a legacy
 * multi-item, which keeps its renderers under `_multi`.
 */
export function isExerciseRecord(
    value: unknown,
): value is {item_data: JsonObject} {
    if (!isJsonObject(value) || !isJsonObject(value.item_data)) {
        return false;
    }
    const item = value.item_data;
    return (
        (isRenderer(item.question) && Array.isArray(item.hints)) ||
        isJsonObject(item._multi)
    );
}

async function* listJsonFiles(dir: string): AsyncGenerator<string> {
    const entries = await opendir(dir);
    for await (const entry of entries) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            yield* listJsonFiles(path);
        } else if (entry.isFile() && entry.name.endsWith(".json")) {
            yield path;
        }
    }
}

async function readJson(path: string, stats: ReadStats): Promise<unknown> {
    stats.files++;
    try {
        const parsed: unknown = JSON.parse(await readFile(path, "utf-8"));
        return parsed;
    } catch {
        stats.unreadableFiles++;
        return undefined;
    }
}

/**
 * Reads a content export: `Exercise.TranslatedPerseusContent/` and
 * `Article.TranslatedPerseusContent/`, each with one directory per locale of
 * `<id>.json` files. An exercise file is an array of records whose
 * `item_data` is a `PerseusItem`; an article file is an array of renderers.
 */
export async function* readContentExport(
    contentDir: string,
    stats: ReadStats,
): AsyncGenerator<ContentUnit> {
    const kinds = [
        {dir: "Exercise.TranslatedPerseusContent", isExercise: true},
        {dir: "Article.TranslatedPerseusContent", isExercise: false},
    ];
    for (const {dir, isExercise} of kinds) {
        for await (const path of listJsonFiles(join(contentDir, dir))) {
            const json = await readJson(path, stats);
            const file = relative(contentDir, path);
            if (!Array.isArray(json)) {
                stats.malformedRecords++;
                continue;
            }
            for (const [index, record] of json.entries()) {
                stats.records++;
                const location = `${file}#${index}`;
                if (isExercise && isExerciseRecord(record)) {
                    yield {location, root: record.item_data};
                } else if (!isExercise && isRenderer(record)) {
                    yield {location, root: record};
                } else {
                    stats.malformedRecords++;
                }
            }
        }
    }
}

/**
 * Reads a directory of single `PerseusRenderer` files, such as the sample
 * questions in the repository's `data/questions/`.
 */
export async function* readRendererFiles(
    dir: string,
    stats: ReadStats,
): AsyncGenerator<ContentUnit> {
    for await (const path of listJsonFiles(dir)) {
        const json = await readJson(path, stats);
        stats.records++;
        if (isRenderer(json)) {
            yield {location: relative(dir, path), root: json};
        } else {
            stats.malformedRecords++;
        }
    }
}
