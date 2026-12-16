import type ts from "typescript";

/**
 * Where a node starts, as `<file name>:<line>`, for error messages.
 */
export function location(sourceFile: ts.SourceFile, node: ts.Node): string {
    const {line} = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile),
    );
    return `${sourceFile.fileName}:${line + 1}`;
}
