/**
 * Groups mismatches by signature, labels them with the behavior-change
 * registry, and writes the report.
 */
import {createHash} from "crypto";
import {mkdir, writeFile} from "fs/promises";
import {join} from "path";

import {behaviorChanges} from "../src/rewrite/behavior-changes";

import type {ReadStats} from "./content";
import type {Mismatch, MismatchCategory, RunState, Timing} from "./run";

export type MismatchGroup = {
    signature: string;
    label: string;
    category: MismatchCategory;
    /** The shortest input that reproduces this mismatch. */
    example: Mismatch;
    uniqueInputs: number;
};

export type Report = {groups: Map<string, MismatchGroup>};

export const unregistered = "unregistered";

const examplesPerEntry = 5;

export function createReport(): Report {
    return {groups: new Map()};
}

/** The id of the registry entry that explains a mismatch. */
export function labelOf(mismatch: Mismatch): string {
    const entry = behaviorChanges.find((change) => change.matches(mismatch));
    return entry?.id ?? unregistered;
}

/**
 * Keeps only the part of two results that differs, with digits replaced, so
 * that the same change in different inputs gives the same signature.
 */
export function normalizedDiff(
    oldResult: string,
    newResult: string,
): {old: string; new: string} {
    let start = 0;
    while (
        start < oldResult.length &&
        start < newResult.length &&
        oldResult[start] === newResult[start]
    ) {
        start++;
    }
    let end = 0;
    while (
        end < oldResult.length - start &&
        end < newResult.length - start &&
        oldResult[oldResult.length - 1 - end] ===
            newResult[newResult.length - 1 - end]
    ) {
        end++;
    }
    function middle(text: string): string {
        return text.slice(start, text.length - end).replace(/\d+/g, "N");
    }
    return {old: middle(oldResult), new: middle(newResult)};
}

export function signatureOf(mismatch: Mismatch, label: string): string {
    const diff = normalizedDiff(mismatch.oldResult, mismatch.newResult);
    return [
        `operation: ${mismatch.operation}`,
        `category: ${mismatch.category}`,
        `label: ${label}`,
        `old: ${diff.old}`,
        `new: ${diff.new}`,
    ].join("\n");
}

function inputLength(mismatch: Mismatch): number {
    return mismatch.inputs.reduce((total, input) => total + input.length, 0);
}

export function addMismatch(report: Report, mismatch: Mismatch): void {
    const label = labelOf(mismatch);
    const signature = signatureOf(mismatch, label);
    const group = report.groups.get(signature);
    if (group == null) {
        report.groups.set(signature, {
            signature,
            label,
            category: mismatch.category,
            example: mismatch,
            uniqueInputs: 1,
        });
        return;
    }
    group.uniqueInputs++;
    if (inputLength(mismatch) < inputLength(group.example)) {
        group.example = mismatch;
    }
}

/** The 95th percentile duration in milliseconds. */
export function p95(timing: Timing): number {
    const target = Math.ceil(timing.calls * 0.95);
    const micros = [...timing.buckets.keys()].sort((a, b) => a - b);
    let seen = 0;
    for (const value of micros) {
        seen += timing.buckets.get(value) ?? 0;
        if (seen >= target) {
            return value / 1000;
        }
    }
    return 0;
}

type TimingSummary = {calls: number; totalMs: number; p95Ms: number};

type OperationTimings = {
    old?: TimingSummary;
    new?: TimingSummary;
    newNoSlowerAtP95: boolean;
};

export type Summary = {
    read: ReadStats;
    cases: number;
    comparisons: Record<string, number>;
    mismatches: Record<string, Record<string, number>>;
    registeredChanges: Record<
        string,
        {uniqueInputs: number; examples: Mismatch[]}
    >;
    unregisteredHard: number;
    unregisteredNondeterministic: number;
    timings: Record<string, OperationTimings>;
};

function summarizeTiming(
    timing: Timing | undefined,
): TimingSummary | undefined {
    if (timing == null) {
        return undefined;
    }
    return {calls: timing.calls, totalMs: timing.totalMs, p95Ms: p95(timing)};
}

export function summarize(
    report: Report,
    read: ReadStats,
    cases: number,
    state: RunState,
): Summary {
    const mismatches: Summary["mismatches"] = {};
    const registeredChanges: Summary["registeredChanges"] = {};
    for (const change of behaviorChanges) {
        registeredChanges[change.id] = {uniqueInputs: 0, examples: []};
    }
    let unregisteredHard = 0;
    let unregisteredNondeterministic = 0;
    for (const group of report.groups.values()) {
        const {operation} = group.example;
        const counts = mismatches[operation] ?? {};
        const key = `${group.label} ${group.category}`;
        counts[key] = (counts[key] ?? 0) + group.uniqueInputs;
        mismatches[operation] = counts;
        const entry = registeredChanges[group.label];
        if (entry != null) {
            entry.uniqueInputs += group.uniqueInputs;
            if (entry.examples.length < examplesPerEntry) {
                entry.examples.push(group.example);
            }
        } else if (group.category === "hard") {
            unregisteredHard += group.uniqueInputs;
        } else {
            unregisteredNondeterministic += group.uniqueInputs;
        }
    }
    const timings: Summary["timings"] = {};
    for (const operation of state.comparisons.keys()) {
        const oldTiming = summarizeTiming(
            state.timings.get(`${operation} old`),
        );
        const newTiming = summarizeTiming(
            state.timings.get(`${operation} new`),
        );
        timings[operation] = {
            old: oldTiming,
            new: newTiming,
            newNoSlowerAtP95:
                (newTiming?.p95Ms ?? 0) <= (oldTiming?.p95Ms ?? 0),
        };
    }
    return {
        read,
        cases,
        comparisons: Object.fromEntries(state.comparisons),
        mismatches,
        registeredChanges,
        unregisteredHard,
        unregisteredNondeterministic,
        timings,
    };
}

function describeGroup(group: MismatchGroup): string {
    const {example} = group;
    return [
        group.signature,
        `unique inputs: ${group.uniqueInputs}`,
        "",
        "shortest example:",
        ...example.inputs.map((input, index) => `input ${index + 1}: ${input}`),
        `options: ${example.options}`,
        `old: ${example.oldResult}`,
        `new: ${example.newResult}`,
        `location: ${example.location}`,
        "",
    ].join("\n");
}

/**
 * Writes one directory per mismatch signature, holding `mismatch.txt` and
 * the shortest reproducing input, plus `summary.json`.
 */
export async function writeReport(
    outDir: string,
    report: Report,
    summary: Summary,
): Promise<void> {
    await mkdir(outDir, {recursive: true});
    for (const group of report.groups.values()) {
        const hash = createHash("sha256")
            .update(group.signature)
            .digest("hex")
            .slice(0, 16);
        const dir = join(outDir, hash);
        await mkdir(dir, {recursive: true});
        await writeFile(join(dir, "mismatch.txt"), describeGroup(group));
        await writeFile(
            join(dir, "input.json"),
            JSON.stringify(group.example, null, 4) + "\n",
        );
    }
    await writeFile(
        join(outDir, "summary.json"),
        JSON.stringify(summary, null, 4) + "\n",
    );
}
