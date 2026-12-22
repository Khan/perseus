/**
 * @rstest-environment node
 */
import path from "node:path";

import ts from "typescript";

import {findAdjacentTextNodes} from "./adjacent-text-nodes";

const compilerOptions: ts.CompilerOptions = {
    jsx: ts.JsxEmit.Preserve,
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    types: ["react"],
};

const testFile = path.join(__dirname, "test-case.tsx");

// Lets each program reuse the parsed library types from the one before it,
// which are slow to load.
let previousProgram: ts.Program | undefined;

/**
 * Type-checks `code` as a .tsx file and returns the source text of each JSX
 * child that's reported.
 */
function findIn(code: string): string[] {
    const host = ts.createCompilerHost(compilerOptions);
    const {getSourceFile, fileExists} = host;
    host.fileExists = (file) => file === testFile || fileExists(file);
    host.getSourceFile = (file, languageVersion, ...rest) =>
        file === testFile
            ? ts.createSourceFile(file, code, languageVersion, true)
            : getSourceFile(file, languageVersion, ...rest);

    const program = ts.createProgram({
        rootNames: [testFile],
        options: compilerOptions,
        host,
        oldProgram: previousProgram,
    });
    previousProgram = program;

    const sourceFile = program.getSourceFile(testFile);
    if (!sourceFile) {
        throw new Error("The test case isn't in the program");
    }
    // A type error could turn text into `any`, which is never reported.
    const errors = ts.getPreEmitDiagnostics(program, sourceFile);
    if (errors.length > 0) {
        throw new Error(ts.formatDiagnostics(errors, host));
    }

    return findAdjacentTextNodes(sourceFile, program.getTypeChecker()).map(
        (node) => node.getText(sourceFile),
    );
}

const declarations = `
    import * as React from "react";
    declare const a: string;
    declare const b: string;
    declare const count: number;
    declare const isOpen: boolean;
    declare const maybeText: string | undefined;
    declare const nullableText: string | null;
    declare const children: React.ReactNode;
    declare const anything: any;
    declare function format(n: number): string;
`;

describe("findAdjacentTextNodes", () => {
    it.each([
        ["static text alone", `<p>Hello world</p>`],
        ["dynamic text alone", `<p>{a}</p>`],
        ["a template literal alone", "<p>{`Hello ${a}`}</p>"],
        ["static text beside an element", `<p>Hello <b>world</b></p>`],
        [
            "elements separated by a line break",
            `<div>
                <b>one</b>
                <i>two</i>
            </div>`,
        ],
        [
            "static text beside a conditional element",
            `<p>Label {isOpen && <span>open</span>}</p>`,
        ],
        [
            "dynamic text wrapped in its own element",
            `<p><span>{a}</span>{isOpen && <span>open</span>}</p>`,
        ],
        ["text beside null", `<p>Label {null}</p>`],
        ["text beside an empty string", `<p>Label {""}</p>`],
        ["text beside a boolean", `<p>Label {isOpen}</p>`],
        [
            "text beside a ReactNode, which might be an element",
            `<p>Label {children}</p>`,
        ],
        ["text beside `any`", `<p>Label {anything}</p>`],
        [
            "dynamic text beside a comment",
            `<p>
                {/* the name */}
                {a}
            </p>`,
        ],
    ])("allows %s", (_, jsx) => {
        // Arrange, Act
        const found = findIn(`${declarations} export const el = ${jsx};`);

        // Assert
        expect(found).toEqual([]);
    });

    it.each([
        ["dynamic text after static text", `<p>Hello {a}</p>`, ["{a}"]],
        ["static text after dynamic text", `<p>{a} items</p>`, ["items"]],
        ["static text after a number", `<p>{count}%</p>`, ["%"]],
        ["two strings", `<p>{a}{b}</p>`, ["{b}"]],
        ["two string literals", `<p>{"one"}{"two"}</p>`, [`{"two"}`]],
        [
            "a literal space between text and an element",
            `<p>Hello{" "}<b>world</b></p>`,
            [`{" "}`],
        ],
        [
            "text that may be undefined",
            `<p>Hi {maybeText}</p>`,
            ["{maybeText}"],
        ],
        [
            "text that only renders when a condition is true",
            "<p>{a}{isOpen && ` ${b}`}</p>",
            ["{isOpen && ` ${b}`}"],
        ],
        [
            "a conditional with one text branch",
            `<p>Toggle {isOpen ? "close" : <span>open</span>}</p>`,
            [`{isOpen ? "close" : <span>open</span>}`],
        ],
        [
            "a parenthesized conditional with one text branch",
            `<p>Toggle {(isOpen ? <span>open</span> : "close")}</p>`,
            [`{(isOpen ? <span>open</span> : "close")}`],
        ],
        [
            "text with a fallback element",
            `<p>Label: {nullableText ?? <b>none</b>}</p>`,
            ["{nullableText ?? <b>none</b>}"],
        ],
        [
            "an element with fallback text",
            `<p>Label: {children || "none"}</p>`,
            [`{children || "none"}`],
        ],
        [
            "text separated only by a comment",
            `<p>{a}{/* comment */}{b}</p>`,
            ["{b}"],
        ],
        ["text in a fragment", `<>Hello {a}</>`, ["{a}"]],
        ["a call that returns text", `<p>In {format(3)}</p>`, ["{format(3)}"]],
        ["dynamic text before an element", `<p>{a}<b>!</b></p>`, ["{a}"]],
        [
            "each dynamic text around an element",
            `<p>{a}<br />{b}</p>`,
            ["{a}", "{b}"],
        ],
        [
            "dynamic text beside a conditional element",
            `<p>{a}{isOpen && <span>open</span>}</p>`,
            ["{a}"],
        ],
        [
            "text in nested elements, in source order",
            `<div><p>One {a}</p>{b}</div>`,
            ["{a}", "{b}"],
        ],
    ])("reports %s", (_, jsx, expected) => {
        // Arrange, Act
        const found = findIn(`${declarations} export const el = ${jsx};`);

        // Assert
        expect(found).toEqual(expected);
    });

    it("reports a space between two dynamic strings", () => {
        // Arrange, Act
        const found = findIn(
            `${declarations} export const el = <p>{a} {b}</p>;`,
        );

        // Assert
        // The space is its own text node. `getText` trims it.
        expect(found).toEqual(["", "{b}"]);
    });
});
