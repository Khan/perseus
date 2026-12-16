import ts from "typescript";

/**
 * A node's source, starting at the JSDoc comment directly above it, with every
 * comment that isn't JSDoc removed: `//` comments and plain block comments. A
 * comment on a line of its own takes the whole line with it.
 *
 * When several JSDoc comments sit above the node, only the last one documents
 * it, so the others are left out. So is one with a blank line between it and
 * the node: it documents the file or a group of declarations.
 */
export function sourceTextWithoutComments(
    sourceFile: ts.SourceFile,
    node: ts.Node,
): string {
    const ownJSDoc = (
        ts.getLeadingCommentRanges(sourceFile.text, node.getFullStart()) ?? []
    )
        .filter(isJSDoc)
        .pop();
    const start =
        ownJSDoc != null && !hasBlankLineAfter(ownJSDoc)
            ? ownJSDoc.pos
            : node.getStart(sourceFile);
    const text = sourceFile.text.slice(start, node.end);

    const removals = commentRanges(sourceFile, node)
        .filter(
            (range) =>
                range.pos >= start && range.end <= node.end && !isJSDoc(range),
        )
        .sort((a, b) => b.pos - a.pos);

    let result = text;
    for (const range of removals) {
        result = removeComment(result, range.pos - start, range.end - start);
    }
    return result;

    function hasBlankLineAfter(range: ts.CommentRange): boolean {
        const gap = sourceFile.text.slice(range.end, node.getStart(sourceFile));
        return /\n[ \t]*\n/.test(gap);
    }

    function isJSDoc(range: ts.CommentRange): boolean {
        return (
            range.kind === ts.SyntaxKind.MultiLineCommentTrivia &&
            sourceFile.text.startsWith("/**", range.pos)
        );
    }
}

/**
 * Every comment attached to a token inside `node`, as leading comments of the
 * token after it or trailing comments of the token before it.
 */
function commentRanges(
    sourceFile: ts.SourceFile,
    node: ts.Node,
): ts.CommentRange[] {
    const ranges = new Map<number, ts.CommentRange>();

    function collect(found: ts.CommentRange[] | undefined) {
        for (const range of found ?? []) {
            ranges.set(range.pos, range);
        }
    }

    function visit(parent: ts.Node) {
        for (const child of parent.getChildren(sourceFile)) {
            collect(ts.getLeadingCommentRanges(sourceFile.text, child.pos));
            collect(ts.getTrailingCommentRanges(sourceFile.text, child.end));
            visit(child);
        }
    }
    visit(node);

    return [...ranges.values()];
}

/**
 * `text` without the comment at `[start, end)`. A comment alone on its line
 * removes the line; one after code removes the spaces before it.
 */
function removeComment(text: string, start: number, end: number): string {
    const lineStart = text.lastIndexOf("\n", start - 1) + 1;
    const lineEnd = text.indexOf("\n", end);
    const aloneOnLine =
        text.slice(lineStart, start).trim() === "" &&
        (lineEnd === -1 || text.slice(end, lineEnd).trim() === "");

    if (aloneOnLine) {
        return (
            text.slice(0, lineStart) +
            (lineEnd === -1 ? "" : text.slice(lineEnd + 1))
        );
    }
    return text.slice(0, start).trimEnd() + text.slice(end);
}
