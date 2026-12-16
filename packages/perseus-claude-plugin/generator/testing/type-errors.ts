import ts from "typescript";

/**
 * Type-checks the given files, keyed by file name, with no other project
 * files, and returns their type errors as `<file name>: <message>`. Each file
 * is a module of its own, so one file can't satisfy another's missing names
 * unless it's imported. A relative import resolves to another given file.
 * An empty array means they all type-check.
 */
export function typeErrors(sources: Record<string, string>): string[] {
    const options: ts.CompilerOptions = {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        types: [],
    };
    const host = ts.createCompilerHost(options);
    const getSourceFile = host.getSourceFile.bind(host);
    host.getSourceFile = (fileName, languageVersion, onError) =>
        fileName in sources
            ? ts.createSourceFile(fileName, sources[fileName], languageVersion)
            : getSourceFile(fileName, languageVersion, onError);
    host.fileExists = (fileName) =>
        fileName in sources || ts.sys.fileExists(fileName);
    // Module resolution skips a directory that doesn't exist, and the given
    // files' directories exist only in memory.
    host.directoryExists = (directory) =>
        Object.keys(sources).some((name) => name.startsWith(directory + "/")) ||
        ts.sys.directoryExists(directory);

    const program = ts.createProgram(Object.keys(sources), options, host);
    return ts.getPreEmitDiagnostics(program).map((diagnostic) => {
        const message = ts.flattenDiagnosticMessageText(
            diagnostic.messageText,
            "\n",
        );
        return `${diagnostic.file?.fileName ?? "(no file)"}: ${message}`;
    });
}
