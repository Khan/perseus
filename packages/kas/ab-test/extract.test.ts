import {readFileSync} from "fs";
import {join} from "path";

import {isJsonObject} from "./content";
import {extractCases} from "./extract";

import type {JsonObject} from "./content";

const questionsDir = join(__dirname, "../../../data/questions");

function readQuestion(path: string): JsonObject {
    const json: unknown = JSON.parse(
        readFileSync(join(questionsDir, path), "utf-8"),
    );
    if (!isJsonObject(json)) {
        throw new Error(`${path} is not an object`);
    }
    return json;
}

function renderer(widgets: JsonObject): JsonObject {
    return {content: "", images: {}, widgets};
}

describe("extractCases", () => {
    test("reads a legacy expression widget's single answer", () => {
        // Arrange
        const root = readQuestion("95/a6/b359dabe574f.json");

        // Act
        const cases = extractCases({location: "sample", root});

        // Assert
        expect(cases).toEqual([
            {
                kind: "expression",
                location: "sample [expression 1]",
                forms: [{value: "y=4/5x", form: false, simplify: false}],
                functions: ["f", "g", "h"],
            },
        ]);
    });

    test("reads every interaction element string as a graph case", () => {
        // Arrange
        const root = readQuestion("95/f1/0a8bd2bd198d.json");

        // Act
        const cases = extractCases({location: "sample", root});

        // Assert
        expect(cases.map((c) => c.kind === "graph" && c.value)).toEqual([
            "-4.5",
            "-9",
            "0",
            "5",
            "6",
            "7",
            "-4",
            "-8.6",
            "0.55",
            "5.4",
            "6.55",
            "7.4",
        ]);
    });

    test("reads answer forms with their form and simplify flags", () => {
        // Arrange
        const root = renderer({
            "expression 1": {
                type: "expression",
                options: {
                    answerForms: [
                        {value: "2x", form: true, simplify: false},
                        {value: "x+x", form: false, simplify: true},
                        {considered: "wrong"},
                    ],
                    functions: ["f"],
                },
            },
        });

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases).toEqual([
            {
                kind: "expression",
                location: "file#0 [expression 1]",
                forms: [
                    {value: "2x", form: true, simplify: false},
                    {value: "x+x", form: false, simplify: true},
                ],
                functions: ["f"],
            },
        ]);
    });

    test("finds widgets nested inside other widgets", () => {
        // Arrange
        const root = renderer({
            "graded-group 1": {
                type: "graded-group",
                options: renderer({
                    "expression 1": {
                        type: "expression",
                        options: {answerForms: [{value: "y"}]},
                    },
                }),
            },
        });

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases.map((c) => c.location)).toEqual([
            "file#0 [graded-group 1] [expression 1]",
        ]);
    });

    test("finds widgets in hints", () => {
        // Arrange
        const expression = {
            type: "expression",
            options: {answerForms: [{value: "z"}]},
        };
        const root = {
            question: renderer({}),
            hints: [renderer({"expression 1": expression})],
        };

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases).toHaveLength(1);
    });

    test("gives interaction functions the names of function elements", () => {
        // Arrange
        const root = renderer({
            "interaction 1": {
                type: "interaction",
                options: {
                    elements: [
                        {
                            type: "function",
                            key: "function-1",
                            options: {value: "x^2", funcName: "f"},
                        },
                        {
                            type: "parametric",
                            key: "parametric-1",
                            options: {x: "f(t)", y: "", rangeMin: "0"},
                        },
                    ],
                },
            },
        });

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases).toEqual([
            {
                kind: "graph",
                location: "file#0 [interaction 1] function-1.value",
                value: "x^2",
                functions: ["f"],
                variables: ["x", "y", "t"],
            },
            {
                kind: "graph",
                location: "file#0 [interaction 1] parametric-1.x",
                value: "f(t)",
                functions: ["f"],
                variables: ["x", "y", "t"],
            },
            {
                kind: "graph",
                location: "file#0 [interaction 1] parametric-1.rangeMin",
                value: "0",
                functions: ["f"],
                variables: ["x", "y", "t"],
            },
        ]);
    });

    test("evaluates locked functions along their directional axis", () => {
        // Arrange
        const root = renderer({
            "interactive-graph 1": {
                type: "interactive-graph",
                options: {
                    lockedFigures: [
                        {type: "point"},
                        {
                            type: "function",
                            equation: "sin(y)",
                            directionalAxis: "y",
                        },
                    ],
                },
            },
        });

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases).toEqual([
            {
                kind: "graph",
                location: "file#0 [interactive-graph 1] lockedFigures[1]",
                value: "sin(y)",
                functions: [],
                variables: ["y"],
            },
        ]);
    });

    test("ignores widgets without options or KAS strings", () => {
        // Arrange
        const root = renderer({
            "radio 1": {type: "radio", options: {choices: []}},
            "expression 1": {type: "expression"},
            "expression 2": {type: "expression", options: {answerForms: []}},
            "interaction 1": {type: "interaction", options: {}},
            "image 1": "not a widget",
        });

        // Act
        const cases = extractCases({location: "file#0", root});

        // Assert
        expect(cases).toEqual([]);
    });
});
