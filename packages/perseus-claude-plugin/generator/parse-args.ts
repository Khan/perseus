const USAGE = "Usage: generate-widget-references.ts <output-dir>";

/**
 * Reads the generator's command-line arguments, without the leading `node`
 * and script path.
 */
export function parseArgs(args: ReadonlyArray<string>): {outputDir: string} {
    if (args.length !== 1) {
        throw new Error(USAGE);
    }
    return {outputDir: args[0]};
}
