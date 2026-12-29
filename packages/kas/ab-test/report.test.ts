import {mkdtemp, readdir, readFile, rm} from "fs/promises";
import {tmpdir} from "os";
import {join} from "path";

import {behaviorChanges} from "../src/rewrite/behavior-changes";

import {createReadStats} from "./content";
import {
    addMismatch,
    createReport,
    labelOf,
    normalizedDiff,
    p95,
    signatureOf,
    summarize,
    writeReport,
} from "./report";
import {createRunState} from "./run";

import type {Mismatch} from "./run";
import type {BehaviorChange} from "../src/rewrite/behavior-changes";

function mismatch(overrides: Partial<Mismatch> = {}): Mismatch {
    return {
        operation: "print",
        inputs: ["x^2"],
        options: "{}",
        oldResult: '"x^(2)"',
        newResult: '"x^2"',
        category: "hard",
        location: "file#0 [expression 1]",
        ...overrides,
    };
}

const printChange: BehaviorChange = {
    id: "test-print-change",
    summary: "",
    reason: "",
    learnerImpact: "",
    examples: [],
    matches: (m) => m.operation === "print",
    tests: [],
};

describe("normalizedDiff", () => {
    test("keeps only the differing middle, with digits replaced", () => {
        // Arrange, Act
        const diff = normalizedDiff("a+12*x+b", "a+x*12+b");

        // Assert
        expect(diff).toEqual({old: "N*x", new: "x*N"});
    });

    test("returns empty strings for equal results", () => {
        // Arrange, Act
        const diff = normalizedDiff("same", "same");

        // Assert
        expect(diff).toEqual({old: "", new: ""});
    });

    test("handles one result being a prefix of the other", () => {
        // Arrange, Act
        const diff = normalizedDiff("ab", "abab");

        // Assert
        expect(diff).toEqual({old: "", new: "ab"});
    });
});

describe("signatureOf", () => {
    test("gives the same change in different inputs the same signature", () => {
        // Arrange
        const first = mismatch({oldResult: '"2*x^(2)"', newResult: '"2*x^2"'});
        const second = mismatch({oldResult: '"y^(3)"', newResult: '"y^3"'});

        // Act
        const signatures = [first, second].map((m) =>
            signatureOf(m, "unregistered"),
        );

        // Assert
        expect(signatures[0]).toBe(signatures[1]);
    });
});

describe("labelOf", () => {
    afterEach(() => {
        behaviorChanges.splice(behaviorChanges.indexOf(printChange), 1);
    });

    test("labels a mismatch with the entry that explains it", () => {
        // Arrange
        behaviorChanges.push(printChange);

        // Act
        const labels = [
            labelOf(mismatch()),
            labelOf(mismatch({operation: "tex"})),
        ];

        // Assert
        expect(labels).toEqual(["test-print-change", "unregistered"]);
    });
});

describe("addMismatch", () => {
    test("counts unique inputs and keeps the shortest example", () => {
        // Arrange
        const report = createReport();
        const long = mismatch({inputs: ["3*x^2"]});
        const short = mismatch({inputs: ["x^2"]});

        // Act
        addMismatch(report, long);
        addMismatch(report, short);
        addMismatch(report, long);

        // Assert
        expect([...report.groups.values()]).toEqual([
            expect.objectContaining({uniqueInputs: 3, example: short}),
        ]);
    });
});

describe("p95", () => {
    test("returns the duration 95% of calls finish within", () => {
        // Arrange
        const buckets = new Map([
            [100, 95],
            [5000, 5],
        ]);

        // Act
        const result = p95({calls: 100, totalMs: 34.5, buckets});

        // Assert
        expect(result).toBe(0.1);
    });
});

describe("summarize", () => {
    afterEach(() => {
        const index = behaviorChanges.indexOf(printChange);
        if (index >= 0) {
            behaviorChanges.splice(index, 1);
        }
    });

    test("counts unregistered mismatches by category", () => {
        // Arrange
        const report = createReport();
        addMismatch(report, mismatch());
        addMismatch(
            report,
            mismatch({operation: "compare", category: "nondeterministic"}),
        );

        // Act
        const summary = summarize(
            report,
            createReadStats(),
            1,
            createRunState(() => {}),
        );

        // Assert
        expect(summary).toEqual(
            expect.objectContaining({
                unregisteredHard: 1,
                unregisteredNondeterministic: 1,
                mismatches: {
                    print: {"unregistered hard": 1},
                    compare: {"unregistered nondeterministic": 1},
                },
            }),
        );
    });

    test("lists every registry entry with the inputs it changed", () => {
        // Arrange
        behaviorChanges.push(printChange);
        const report = createReport();
        addMismatch(report, mismatch());

        // Act
        const summary = summarize(
            report,
            createReadStats(),
            1,
            createRunState(() => {}),
        );

        // Assert
        expect(summary.unregisteredHard).toBe(0);
        expect(summary.registeredChanges["test-print-change"]).toEqual({
            uniqueInputs: 1,
            examples: [mismatch()],
        });
    });

    test("reports whether the new KAS is no slower at p95", () => {
        // Arrange
        const state = createRunState(() => {});
        state.comparisons.set("parse", 1);
        state.timings.set("parse old", {
            calls: 1,
            totalMs: 1,
            buckets: new Map([[1000, 1]]),
        });
        state.timings.set("parse new", {
            calls: 1,
            totalMs: 2,
            buckets: new Map([[2000, 1]]),
        });

        // Act
        const summary = summarize(createReport(), createReadStats(), 0, state);

        // Assert
        expect(summary.timings.parse).toEqual({
            old: {calls: 1, totalMs: 1, p95Ms: 1},
            new: {calls: 1, totalMs: 2, p95Ms: 2},
            newNoSlowerAtP95: false,
        });
    });
});

describe("writeReport", () => {
    let dir = "";

    beforeEach(async () => {
        dir = await mkdtemp(join(tmpdir(), "kas-ab-report-"));
    });

    afterEach(async () => {
        await rm(dir, {recursive: true, force: true});
    });

    test("writes a directory per signature and a summary", async () => {
        // Arrange
        const report = createReport();
        addMismatch(report, mismatch());
        const summary = summarize(
            report,
            createReadStats(),
            1,
            createRunState(() => {}),
        );

        // Act
        await writeReport(dir, report, summary);

        // Assert
        const entries = await readdir(dir);
        const mismatchDir = entries.find((entry) => entry !== "summary.json");
        expect(entries).toHaveLength(2);
        const text = await readFile(
            join(dir, String(mismatchDir), "mismatch.txt"),
            "utf-8",
        );
        expect(text).toContain("input 1: x^2");
        const input = await readFile(
            join(dir, String(mismatchDir), "input.json"),
            "utf-8",
        );
        expect(JSON.parse(input)).toEqual(mismatch());
    });
});
