#!/usr/bin/env -S node -r @swc-node/register
/**
 * Checks that learner-facing components don't render text in a way that makes
 * React crash when Chrome translates the page. See
 * internal/adjacent-text-nodes.ts for what it reports and why.
 *
 * This is a script instead of a lint rule because it needs type information,
 * which oxlint doesn't give to JS plugins:
 * https://github.com/oxc-project/oxc/issues/19962
 *
 * Usage: utils/check-adjacent-text-nodes.ts
 */
import path from "node:path";

import fg from "fast-glob";
import ts from "typescript";

import {findAdjacentTextNodes} from "./internal/adjacent-text-nodes";

const MESSAGE =
    "This renders a text node beside a sibling. Chrome's translate feature " +
    "replaces each text node with a <font> element, which makes React throw " +
    "'removeChild' errors when it updates them. Wrap this text in its own " +
    "element, or combine it with adjacent text into a single string (for " +
    "example, with a template literal).";

const repoRoot = path.join(__dirname, "..");

function createProgram(): ts.Program {
    const configPath = path.join(repoRoot, "tsconfig.json");
    const config = ts.getParsedCommandLineOfConfigFile(configPath, undefined, {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
            throw new Error(
                ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
            );
        },
    });
    if (!config) {
        throw new Error(`Couldn't read ${configPath}`);
    }
    return ts.createProgram(config.fileNames, config.options);
}

function main() {
    const program = createProgram();
    const checker = program.getTypeChecker();

    // Only .tsx files can contain JSX. Content authors, not learners, use the
    // editor.
    const files = fg.sync("**/*.tsx", {
        cwd: repoRoot,
        absolute: true,
        ignore: [
            "**/{node_modules,dist,build,testing,__genfiles__}/**",
            "{coverage,coverage-ts,docs,genfiles,storybook-static,vendor}/**",
            "packages/perseus-editor/**",
            "**/*.{stories,test}.tsx",
        ],
    });

    let count = 0;
    for (const file of files.sort()) {
        const sourceFile = program.getSourceFile(file);
        if (!sourceFile) {
            throw new Error(`${file} isn't part of tsconfig.json`);
        }
        for (const node of findAdjacentTextNodes(sourceFile, checker)) {
            const {line, character} = sourceFile.getLineAndCharacterOfPosition(
                node.getStart(sourceFile),
            );
            const location = `${path.relative(repoRoot, file)}:${line + 1}:${character + 1}`;
            console.error(`${location}: ${MESSAGE}`);
            count++;
        }
    }

    if (count > 0) {
        console.error(`\nFound ${count} adjacent text node(s).`);
        process.exit(1);
    }
    console.log(`Checked ${files.length} files for adjacent text nodes.`);
}

main();
