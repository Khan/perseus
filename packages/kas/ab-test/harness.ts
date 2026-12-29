import {extractCases} from "./extract";
import {addMismatch, createReport, summarize, writeReport} from "./report";
import {createRunState, runCase} from "./run";

import type {ContentUnit, ReadStats} from "./content";
import type {Summary} from "./report";

const progressEvery = 10000;
const slowCaseMs = 2000;

/** Runs every case in the content and writes the report to `outDir`. */
export async function runContent(
    units: AsyncIterable<ContentUnit>,
    stats: ReadStats,
    outDir: string,
    log: (message: string) => void,
): Promise<Summary> {
    const report = createReport();
    const state = createRunState((mismatch) => addMismatch(report, mismatch));
    let cases = 0;
    let lastProgress = 0;
    for await (const unit of units) {
        for (const kasCase of extractCases(unit)) {
            cases++;
            const start = performance.now();
            runCase(state, kasCase);
            const ms = performance.now() - start;
            if (ms > slowCaseMs) {
                log(`slow case (${Math.round(ms)} ms): ${kasCase.location}`);
            }
        }
        if (stats.files - lastProgress >= progressEvery) {
            lastProgress = stats.files;
            log(`${stats.files} files, ${cases} cases`);
        }
    }
    const summary = summarize(report, stats, cases, state);
    await writeReport(outDir, report, summary);
    return summary;
}
