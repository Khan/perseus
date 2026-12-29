/**
 * A/B harness: runs every string Perseus hands to KAS through the old and the
 * new implementation and reports the differences.
 *
 *     pnpm --filter @khanacademy/kas ab-test <content-dir> <out-dir>
 *     pnpm --filter @khanacademy/kas ab-test:fast <out-dir>
 *
 * The content directory is a content export (see `readContentExport`). Its
 * path is never stored here: always pass it on the command line. The report
 * quotes content, answers included, so it must be written outside the
 * repository. Fast mode reads the sample questions in `data/questions/`.
 */
import {isAbsolute, relative, resolve} from "path";
import {fileURLToPath} from "url";

import {createReadStats, readContentExport, readRendererFiles} from "./content";
import {runContent} from "./harness";

const usage =
    "Usage: ab-test [--fast] <content-dir> <out-dir>\n" +
    "  --fast  read a directory of single PerseusRenderer files, such as " +
    "data/questions\n";

const repositoryRoot = fileURLToPath(new URL("../../..", import.meta.url));

function isInside(dir: string, parent: string): boolean {
    const path = relative(parent, dir);
    return !path.startsWith("..") && !isAbsolute(path);
}

async function main(args: string[]): Promise<number> {
    const fast = args[0] === "--fast";
    const [contentDir, outDir] = fast ? args.slice(1) : args;
    if (contentDir == null || outDir == null) {
        process.stderr.write(usage);
        return 2;
    }
    if (!fast && isInside(resolve(outDir), repositoryRoot)) {
        process.stderr.write(
            "The report quotes content, so write it outside the " +
                "repository.\n",
        );
        return 2;
    }
    const stats = createReadStats();
    const units = fast
        ? readRendererFiles(contentDir, stats)
        : readContentExport(contentDir, stats);
    const summary = await runContent(units, stats, outDir, (message) =>
        process.stderr.write(message + "\n"),
    );
    process.stdout.write(
        [
            `files: ${stats.files}, records: ${stats.records}, ` +
                `malformed records: ${stats.malformedRecords}`,
            `cases: ${summary.cases}`,
            `unregistered hard mismatches: ${summary.unregisteredHard}`,
            "unregistered nondeterministic mismatches: " +
                summary.unregisteredNondeterministic,
            `report: ${resolve(outDir)}`,
            "",
        ].join("\n"),
    );
    return summary.unregisteredHard > 0 ? 1 : 0;
}

void main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
});
