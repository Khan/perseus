#!/usr/bin/env -S node --import @swc-node/register/esm-register
/**
 * Runs every piece of TeX in the sample items and in data/questions through
 * the native renderer's pipeline (perseus-tex, then @math-blocks/tex's
 * parse) and writes what still fails to tex-coverage.md, grouped by the
 * MathJax package each command comes from: the to-do list for math-blocks.
 *
 *     pnpm --filter @internal/perseus-native-samples tex-coverage
 *
 * It checks parsing only. Drawing needs a font, so the coverage of the
 * font's glyphs is left to the demo app.
 */
import fs from "node:fs";
import path from "node:path";

import {preprocessTex} from "@khanacademy/perseus-tex";
import {parse as parseMarkdown} from "@khanacademy/pure-markdown";
import {parse as parseTex} from "@math-blocks/tex";

const repoRoot = path.join(import.meta.dirname, "../../..");
const questionsDir = path.join(repoRoot, "data/questions");
// Read from disk rather than imported, since Node needs import attributes
// to import JSON and Metro doesn't take them.
const itemsDir = path.join(import.meta.dirname, "../items");

/**
 * The MathJax package that provides each command KA content uses beyond
 * TeX's base set, from MathJax's documentation. Commands not listed are
 * counted as "base".
 */
const packageOf: Record<string, string> = {
    // ams
    align: "ams",
    aligned: "ams",
    "align*": "ams",
    gather: "ams",
    cases: "ams",
    matrix: "ams",
    pmatrix: "ams",
    bmatrix: "ams",
    Bmatrix: "ams",
    vmatrix: "ams",
    Vmatrix: "ams",
    dfrac: "ams",
    tfrac: "ams",
    binom: "ams",
    dbinom: "ams",
    tbinom: "ams",
    text: "ams",
    operatorname: "ams",
    overset: "ams",
    underset: "ams",
    xrightarrow: "ams",
    xleftarrow: "ams",
    boxed: "ams",
    implies: "ams",
    iff: "ams",
    therefore: "ams",
    because: "ams",
    lvert: "ams",
    rvert: "ams",
    lVert: "ams",
    rVert: "ams",
    nmid: "ams",
    ncong: "ams",
    nleq: "ams",
    ngeq: "ams",
    lesssim: "ams",
    gtrsim: "ams",
    square: "ams",
    blacksquare: "ams",
    triangleq: "ams",
    angle: "ams",
    measuredangle: "ams",
    varnothing: "ams",
    mathbb: "ams",
    mathfrak: "ams",
    iint: "ams",
    iiint: "ams",
    dots: "ams",
    dotsb: "ams",
    dotsc: "ams",
    substack: "ams",
    tag: "ams",
    // boldsymbol
    boldsymbol: "boldsymbol",
    // cancel
    cancel: "cancel",
    bcancel: "cancel",
    xcancel: "cancel",
    cancelto: "cancel",
    // color
    color: "color",
    textcolor: "color",
    colorbox: "color",
    fcolorbox: "color",
    definecolor: "color",
    // enclose
    enclose: "enclose",
    // gensymb
    degree: "gensymb",
    celsius: "gensymb",
    ohm: "gensymb",
    micro: "gensymb",
    perthousand: "gensymb",
    // mathtools
    coloneqq: "mathtools",
    eqqcolon: "mathtools",
    centercolon: "mathtools",
    overparen: "mathtools",
    underparen: "mathtools",
    // mhchem
    ce: "mhchem",
    pu: "mhchem",
    // unicode
    unicode: "unicode",
    // textmacros (commands inside \text)
    textbf: "textmacros",
    textit: "textmacros",
    // KA's own macros that mathjax-renderer defines but perseus-tex can't
    // expand into anything math-blocks has
    sout: "ka-macros",
};

type Failure = {tex: string; preprocessed: string; error: string};

function* allStrings(value: unknown): Generator<string> {
    if (typeof value === "string") {
        yield value;
    } else if (Array.isArray(value)) {
        for (const item of value) {
            yield* allStrings(item);
        }
    } else if (value && typeof value === "object") {
        for (const item of Object.values(value)) {
            yield* allStrings(item);
        }
    }
}

function* mathIn(nodes: any): Generator<string> {
    if (Array.isArray(nodes)) {
        for (const node of nodes) {
            yield* mathIn(node);
        }
    } else if (nodes && typeof nodes === "object") {
        if (
            (nodes.type === "math" || nodes.type === "blockMath") &&
            typeof nodes.content === "string"
        ) {
            yield nodes.content;
        }
        for (const value of Object.values(nodes)) {
            if (value && typeof value === "object") {
                yield* mathIn(value);
            }
        }
    }
}

/** Every piece of TeX in a piece of content (an item or a question). */
function* texIn(content: unknown): Generator<string> {
    for (const text of allStrings(content)) {
        if (text.includes("$")) {
            yield* mathIn(parseMarkdown(text));
        }
    }
}

function listFiles(dir: string, suffix: string): string[] {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const fullPath = path.join(dir, entry.name);
        if (entry.name === "node_modules") {
            return [];
        }
        if (entry.isDirectory()) {
            return listFiles(fullPath, suffix);
        }
        return entry.name.endsWith(suffix) ? [fullPath] : [];
    });
}

/**
 * The web packages' test data, which has more varied TeX than
 * data/questions (mostly graphs). A file that can't be imported outside
 * the web build is skipped.
 */
async function readTestData(): Promise<
    Array<{name: string; content: unknown}>
> {
    const files = listFiles(path.join(repoRoot, "packages"), ".testdata.ts");
    const sources: Array<{name: string; content: unknown}> = [];
    for (const file of files) {
        try {
            sources.push({
                name: path.relative(repoRoot, file),
                content: {...(await import(file))},
            });
        } catch {
            // eslint-disable-next-line no-console
            console.warn(`Skipped ${path.relative(repoRoot, file)}`);
        }
    }
    return sources;
}

function listJsonFiles(dir: string): string[] {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            return listJsonFiles(fullPath);
        }
        return entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

/** The command or environment that an error names, if it names one. */
function commandIn(error: string, tex: string): string {
    const command = /unknown command: \\(\S+)/.exec(error);
    if (command) {
        return command[1];
    }
    const delimiter = /unknown delimiter: \\(\S+)/.exec(error);
    if (delimiter) {
        return `delimiter \\${delimiter[1]}`;
    }
    if (/unknown matrix type|mismatched begin\/end/.test(error)) {
        const env = /\\begin\{([^}]+)\}/.exec(tex);
        return env ? `environment ${env[1]}` : "environment";
    }
    return `(${error})`;
}

async function main() {
    const read = (file: string) => ({
        name: path.relative(repoRoot, file),
        content: JSON.parse(fs.readFileSync(file, "utf8")),
    });
    const samples = listJsonFiles(itemsDir).map(read);
    const testData = await readTestData();
    const sources = [
        ...samples,
        ...listJsonFiles(questionsDir).map(read),
        ...testData,
    ];

    const seen = new Set<string>();
    const failures = new Map<string, Failure[]>();
    let total = 0;
    for (const source of sources) {
        for (const tex of texIn(source.content)) {
            if (seen.has(tex)) {
                continue;
            }
            seen.add(tex);
            total++;
            const preprocessed = preprocessTex(tex);
            try {
                parseTex(preprocessed);
            } catch (e) {
                const error = e instanceof Error ? e.message : String(e);
                const command = commandIn(error, preprocessed);
                const list = failures.get(command) ?? [];
                list.push({tex, preprocessed, error});
                failures.set(command, list);
            }
        }
    }

    const failed = [...failures.values()].reduce((n, l) => n + l.length, 0);
    const byPackage = new Map<string, Array<[string, Failure[]]>>();
    for (const [command, list] of failures) {
        const pkg = command.startsWith("(")
            ? "parse errors"
            : packageOf[command.replace(/^environment /, "")] ?? "base";
        const entries = byPackage.get(pkg) ?? [];
        entries.push([command, list]);
        byPackage.set(pkg, entries);
    }

    const lines = [
        "# TeX coverage: KA content through perseus-tex and math-blocks",
        "",
        "Generated by `scripts/tex-coverage.ts`. Don't edit by hand.",
        "",
        `${total} distinct pieces of TeX, from ${samples.length} sample ` +
            `items, ${sources.length - samples.length - testData.length} ` +
            `questions in data/questions and ${testData.length} test data ` +
            "files in packages/. After perseus-tex's preprocessing, " +
            `\`@math-blocks/tex\` parses ${total - failed} ` +
            `(${((100 * (total - failed)) / total).toFixed(1)}%) and fails ` +
            `on ${failed}.`,
        "",
        "Failures are grouped by the MathJax package the command comes " +
            "from, most common first, with up to three examples each. This " +
            "checks parsing only, not drawing.",
        "",
    ];
    const packages = [...byPackage.entries()].sort(
        (a, b) =>
            b[1].reduce((n, [, l]) => n + l.length, 0) -
            a[1].reduce((n, [, l]) => n + l.length, 0),
    );
    for (const [pkg, entries] of packages) {
        const count = entries.reduce((n, [, l]) => n + l.length, 0);
        lines.push(`## ${pkg} (${count})`, "");
        lines.push("| Command | Count | Examples |", "| --- | --- | --- |");
        entries.sort((a, b) => b[1].length - a[1].length);
        for (const [command, list] of entries) {
            const examples = list
                .slice(0, 3)
                .map(
                    (f) =>
                        "`" +
                        f.tex.replace(/\s+/g, " ").replace(/[|`]/g, "\\$&") +
                        "`",
                )
                .join("<br>");
            lines.push(`| ${command} | ${list.length} | ${examples} |`);
        }
        lines.push("");
    }

    const out = path.join(import.meta.dirname, "../tex-coverage.md");
    fs.writeFileSync(out, lines.join("\n"));
    // eslint-disable-next-line no-console
    console.log(
        `${total - failed} of ${total} parse; report in ${path.relative(
            repoRoot,
            out,
        )}`,
    );
}

void main();
