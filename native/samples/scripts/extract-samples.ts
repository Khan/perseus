#!/usr/bin/env -S node --import @swc-node/register/esm-register
/**
 * Writes the sample items in native/samples/items/ from the web widgets'
 * test data, which is taken from real content, plus generated stress items,
 * and the index in src/sample-items.ts.
 *
 * Run it again (`pnpm --filter @internal/perseus-native-samples extract`)
 * after changing the lists below. The JSON files are committed, so the React
 * Native app doesn't import anything from the web package. Remove the JSON
 * of a sample you take out of the lists by hand.
 */
// The web package exports none of its test data, so it's imported by path.
/* eslint-disable import/no-relative-packages */
// Must come first: see seed-random.ts.
// eslint-disable-next-line import/no-unassigned-import
import "./seed-random";

import fs from "node:fs";
import path from "node:path";

import {
    CoreWidgetRegistry,
    generateIGSegmentGraph,
    generateImageOptions,
    generateInteractiveGraphQuestion,
    generateImageWidget,
    generateTestPerseusItem,
    generateTestPerseusRenderer,
    parseAndMigratePerseusItem,
} from "@khanacademy/perseus-core";

import * as categorizer from "../../../packages/perseus/src/widgets/categorizer/categorizer.testdata";
import * as definition from "../../../packages/perseus/src/widgets/definition/definition.testdata";
import * as dropdown from "../../../packages/perseus/src/widgets/dropdown/dropdown.testdata";
import * as explanation from "../../../packages/perseus/src/widgets/explanation/explanation.testdata";
import * as expression from "../../../packages/perseus/src/widgets/expression/expression.testdata";
import * as gradedGroup from "../../../packages/perseus/src/widgets/graded-group/graded-group.testdata";
import * as gradedGroupSet from "../../../packages/perseus/src/widgets/graded-group-set/graded-group-set.testdata";
import * as imageData from "../../../packages/perseus/src/widgets/image/__testdata__/image.testdata";
import * as image from "../../../packages/perseus/src/widgets/image/image.testdata";
import * as interactiveGraph from "../../../packages/perseus/src/widgets/interactive-graphs/interactive-graph.testdata";
import * as labelImage from "../../../packages/perseus/src/widgets/label-image/__tests__/label-image.testdata";
import * as numberLine from "../../../packages/perseus/src/widgets/number-line/number-line.testdata";
import * as numericInput from "../../../packages/perseus/src/widgets/numeric-input/numeric-input.testdata";
import * as radio from "../../../packages/perseus/src/widgets/radio/__tests__/radio.testdata";
import * as sorter from "../../../packages/perseus/src/widgets/sorter/sorter.testdata";
import * as video from "../../../packages/perseus/src/widgets/video/video.testdata";

import type {PerseusItem, PerseusRenderer} from "@khanacademy/perseus-core";

type Sample = {
    group: string;
    name: string;
    title: string;
    data: PerseusItem | PerseusRenderer;
};

/** The locked figures of an interactive graph question in the test data. */
function lockedFiguresOf(question: PerseusRenderer) {
    const widget = question.widgets["interactive-graph 1"];
    return widget?.type === "interactive-graph"
        ? widget.options.lockedFigures ?? []
        : [];
}

/**
 * The radio test data makes its choice ids with Math.random(), so they'd
 * change whenever the test data does. Scenarios name choices by id, so
 * random ids become `radio-choice-<index>`.
 */
function withStableChoiceIds(item: PerseusItem): PerseusItem {
    const json = JSON.stringify(item);
    const ids = new Map<string, string>();
    for (const widget of Object.values(item.question.widgets)) {
        if (widget.type === "radio") {
            widget.options.choices.forEach((choice, i) => {
                if (/^radio-choice-0\.\d+$/.test(choice.id)) {
                    ids.set(choice.id, `radio-choice-${i}`);
                }
            });
        }
    }
    let result = json;
    for (const [from, to] of ids) {
        result = result.split(JSON.stringify(from)).join(JSON.stringify(to));
    }
    return JSON.parse(result);
}

/**
 * Makes a sample's data a whole item, and runs it through perseus-core's
 * parser, as a renderer would, so the JSON is what renderers get.
 *
 * Some test data says it's version 0 of a widget while its options are the
 * current version's; those widgets get the current version.
 */
function toItem(sample: Sample): PerseusItem {
    const item =
        "question" in sample.data
            ? sample.data
            : generateTestPerseusItem({question: sample.data});
    const result = parseAndMigratePerseusItem(JSON.stringify(item));
    if (result.type === "success") {
        return withStableChoiceIds(result.value);
    }
    const withVersions = structuredClone(item);
    for (const widget of Object.values(withVersions.question.widgets)) {
        widget.version = CoreWidgetRegistry.getCurrentVersion(widget.type);
    }
    const retry = parseAndMigratePerseusItem(JSON.stringify(withVersions));
    if (retry.type === "success") {
        return withStableChoiceIds(retry.value);
    }
    throw new Error(
        `${sample.group}/${sample.name} doesn't parse: ` +
            JSON.stringify(retry.detail),
    );
}

const samples: Sample[] = [
    // Wave A: Encouraged
    {
        group: "expression",
        name: "fraction",
        title: "Fraction answer",
        data: expression.expressionItemWithFraction,
    },
    {
        group: "expression",
        name: "multiple-equivalent-answers",
        title: "Equivalent answers",
        data: expression.expressionItemMultipleEquivalentAnswers,
    },
    {
        group: "expression",
        name: "kitchen-sink",
        title: "Kitchen sink",
        data: expression.expressionItemKitchenSink,
    },
    {
        group: "radio",
        name: "single-select",
        title: "Single select",
        data: radio.question,
    },
    {
        group: "radio",
        name: "multiple-select",
        title: "Multiple select",
        data: radio.multiChoiceQuestion,
    },
    {
        group: "radio",
        name: "shuffled",
        title: "Shuffled choices",
        data: radio.shuffledQuestion,
    },
    {
        group: "numeric-input",
        name: "basic",
        title: "Basic",
        data: numericInput.question1,
    },
    {
        group: "numeric-input",
        name: "improper-fraction",
        title: "Improper fraction",
        data: numericInput.improperProblem,
    },
    {
        group: "numeric-input",
        name: "mixed-number",
        title: "Mixed number",
        data: numericInput.mixedProblem,
    },
    {
        group: "image",
        name: "basic",
        title: "Image with caption",
        data: image.question,
    },
    {
        group: "image",
        name: "photo",
        title: "Photo with title and caption",
        data: image.questionWithZoom,
    },
    {
        group: "image",
        name: "long-description",
        title: "Long description",
        data: generateTestPerseusRenderer({
            content: "[[☃ image 1]]",
            widgets: {
                "image 1": generateImageWidget({
                    options: generateImageOptions({
                        title: imageData.portraitImageTitle,
                        caption: imageData.portraitImageCaption,
                        alt: imageData.portraitImageTitle,
                        longDescription: imageData.portraitImageLongDescription,
                        backgroundImage: imageData.portraitImage,
                    }),
                }),
            },
        }),
    },
    {
        group: "image",
        name: "diagram",
        title: "Diagram in a sentence",
        data: generateTestPerseusRenderer({
            content:
                "During prophase, the chromosomes condense.\n\n" +
                "[[☃ image 1]]\n\nWhat happens next?",
            widgets: {
                "image 1": generateImageWidget({
                    options: generateImageOptions({
                        caption: imageData.scienceImageCaption,
                        alt: imageData.scienceImageAlt,
                        backgroundImage: imageData.scienceImage,
                    }),
                }),
            },
        }),
    },
    {
        group: "explanation",
        name: "basic",
        title: "Explanation",
        data: explanation.question1,
    },
    {
        group: "explanation",
        name: "table-in-content",
        title: "Table in an explanation",
        data: explanation.tableInContent,
    },
    {
        group: "label-image",
        name: "text",
        title: "Text labels",
        data: labelImage.textQuestion,
    },
    {
        group: "label-image",
        name: "math",
        title: "Math labels",
        data: labelImage.mathQuestion,
    },
    {
        group: "interactive-graph",
        name: "point",
        title: "Point",
        data: interactiveGraph.pointQuestion,
    },
    {
        group: "interactive-graph",
        name: "segment",
        title: "Segment",
        data: interactiveGraph.segmentQuestion,
    },
    {
        group: "interactive-graph",
        name: "linear",
        title: "Linear",
        data: interactiveGraph.linearQuestion,
    },
    {
        group: "interactive-graph",
        name: "polygon",
        title: "Polygon",
        data: interactiveGraph.polygonQuestion,
    },
    {
        group: "interactive-graph",
        name: "polygon-angles",
        title: "Polygon with angles and sides",
        data: interactiveGraph.polygonWithCustomLabelsQuestion,
    },
    {
        group: "interactive-graph",
        name: "ray",
        title: "Ray",
        data: interactiveGraph.rayQuestion,
    },
    {
        group: "interactive-graph",
        name: "linear-system",
        title: "Linear system",
        data: interactiveGraph.linearSystemQuestion,
    },
    {
        group: "interactive-graph",
        name: "circle",
        title: "Circle",
        data: interactiveGraph.circleQuestion,
    },
    {
        group: "interactive-graph",
        name: "vector",
        title: "Vector",
        data: interactiveGraph.vectorQuestion,
    },
    {
        group: "interactive-graph",
        name: "angle",
        title: "Angle",
        data: interactiveGraph.angleQuestion,
    },
    {
        group: "interactive-graph",
        name: "quadratic",
        title: "Quadratic",
        data: interactiveGraph.quadraticQuestion,
    },
    {
        group: "interactive-graph",
        name: "sinusoid",
        title: "Sinusoid",
        data: interactiveGraph.sinusoidQuestion,
    },
    {
        group: "interactive-graph",
        name: "absolute-value",
        title: "Absolute value",
        data: interactiveGraph.absoluteValueQuestion,
    },
    {
        group: "interactive-graph",
        name: "tangent",
        title: "Tangent",
        data: interactiveGraph.tangentQuestion,
    },
    {
        group: "interactive-graph",
        name: "exponential",
        title: "Exponential",
        data: interactiveGraph.exponentialQuestion,
    },
    {
        group: "interactive-graph",
        name: "logarithm",
        title: "Logarithm",
        data: interactiveGraph.logarithmQuestion,
    },
    {
        group: "interactive-graph",
        name: "protractor",
        title: "Protractor",
        data: generateInteractiveGraphQuestion({
            correct: generateIGSegmentGraph(),
            showProtractor: true,
        }),
    },
    {
        group: "interactive-graph",
        name: "locked-figures",
        title: "Locked figures",
        // One of each kind of locked figure, from the web's test data.
        data: generateInteractiveGraphQuestion({
            correct: generateIGSegmentGraph(),
            lockedFigures: [
                interactiveGraph.segmentWithLockedPolygons,
                interactiveGraph.segmentWithLockedEllipses,
                interactiveGraph.segmentWithAllLockedLineVariations,
                interactiveGraph.segmentWithLockedVectors,
                interactiveGraph.segmentWithLockedFunction("x^2/4 - 6"),
                interactiveGraph.segmentWithLockedPointsQuestion,
                interactiveGraph.segmentWithLockedLabels,
            ].flatMap(lockedFiguresOf),
        }),
    },

    // Wave B: Recommended
    {
        group: "dropdown",
        name: "basic",
        title: "Basic",
        data: dropdown.basicDropdown,
    },
    {
        group: "dropdown",
        name: "with-math",
        title: "Math in choices",
        data: dropdown.dropdownWithMath,
    },
    {
        group: "definition",
        name: "basic",
        title: "Definition",
        data: definition.question,
    },
    {
        group: "graded-group",
        name: "basic",
        title: "Graded group",
        data: gradedGroup.question1,
    },
    {
        group: "graded-group",
        name: "with-dropdown",
        title: "Graded group with a dropdown",
        data: gradedGroup.gradedGroupWithDropdownQuestion,
    },
    {
        group: "graded-group-set",
        name: "radio-rationale",
        title: "Graded group set",
        data: gradedGroupSet.groupSetRadioRationaleQuestion,
    },
    {group: "video", name: "basic", title: "Video", data: video.question1},
    {
        group: "categorizer",
        name: "basic",
        title: "Categorizer",
        data: categorizer.question1,
    },
    {
        group: "number-line",
        name: "basic",
        title: "Number line",
        data: numberLine.question1,
    },
    {
        group: "number-line",
        name: "inequality",
        title: "Inequality",
        data: numberLine.inequality,
    },
    {
        group: "sorter",
        name: "basic",
        title: "Sorter",
        data: sorter.basicQuestion,
    },
    {
        group: "sorter",
        name: "tex",
        title: "Sorter with math",
        data: sorter.texQuestion,
    },
];

/** An item with `count` numeric inputs, for the state benchmark. */
function manyNumericInputs(count: number): PerseusRenderer {
    const widgets: PerseusRenderer["widgets"] = {};
    const lines: string[] = [];
    for (let i = 1; i <= count; i++) {
        const id = `numeric-input ${i}`;
        lines.push(`$${i} + ${i} =$ [[☃ ${id}]]`);
        widgets[id] = {
            type: "numeric-input",
            options: {
                answers: [
                    {
                        value: i * 2,
                        status: "correct",
                        message: "",
                        simplify: "required",
                        strict: false,
                        maxError: null,
                    },
                ],
                size: "small",
                coefficient: false,
                labelText: "",
                textAlign: "left",
            },
        };
    }
    return {content: lines.join("\n\n"), images: {}, widgets};
}

/** A paragraph with many pieces of math, past the web's WebGL limit. */
function denseMath(count: number): PerseusRenderer {
    const pieces = Array.from(
        {length: count},
        (_, i) => `$\\dfrac{${i + 1}}{${i + 2}}x^{${i}}$`,
    );
    return {
        content:
            `Simplify each: ${pieces.join(", ")}.\n\n` +
            "$\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}$",
        images: {},
        widgets: {},
    };
}

/** Every kind of markdown the renderer handles, with math in each. */
function allMarkdown(): PerseusRenderer {
    return {
        content: [
            "## A heading with $x^2$",
            "Text with *emphasis*, **bold**, __underline__, ~~struck~~, " +
                "`code` and a [link](https://www.khanacademy.org). " +
                "Math stays with its punctuation: ($\\frac{1}{2}$), " +
                "$\\blue{x}$, and $\\sqrt{2}$.",
            "1. First, with $a+b$\n2. Second\n3. Third, **bold**",
            "- A bullet\n- Another with $\\pi r^2$",
            "> A quote with $y = mx + b$.",
            "| $x$ | $f(x)$ | Notes |\n| :- | :-: | -: |\n" +
                "| $1$ | $\\dfrac{1}{2}$ | half |\n" +
                "| $2$ | $4$ | a longer note |",
            "$\\displaystyle \\int_0^1 x^2\\,dx = \\frac{1}{3}$",
            "![A graphie](web+graphie://ka-perseus-graphie.s3.amazonaws.com/" +
                "9b8b5a4c8a7d8a1e0c3f1b2d4e5f6a7b8c9d0e1f)",
            "Text after a line break,  \nand the next line.",
        ].join("\n\n"),
        images: {
            "web+graphie://ka-perseus-graphie.s3.amazonaws.com/9b8b5a4c8a7d8a1e0c3f1b2d4e5f6a7b8c9d0e1f":
                {width: 300, height: 200},
        },
        widgets: {},
    };
}

/** A sorter with many cards. */
function manyCards(count: number): PerseusRenderer {
    return {
        content: "Put the numbers in order, smallest first.\n\n[[☃ sorter 1]]",
        images: {},
        widgets: {
            "sorter 1": {
                type: "sorter",
                options: {
                    correct: Array.from(
                        {length: count},
                        (_, i) => `$${i + 1}$`,
                    ),
                    layout: "horizontal",
                    variant: "scale",
                },
            },
        },
    };
}

const stress: Sample[] = [
    {
        group: "stress",
        name: "fifty-numeric-inputs",
        title: "50 numeric inputs",
        data: manyNumericInputs(50),
    },
    {
        group: "stress",
        name: "dense-math",
        title: "30 pieces of math in a paragraph",
        data: denseMath(30),
    },
    {
        group: "stress",
        name: "markdown",
        title: "Every kind of markdown",
        data: allMarkdown(),
    },
    {
        group: "stress",
        name: "many-cards",
        title: "Sorter with 20 cards",
        data: manyCards(20),
    },
];

const all = [...samples, ...stress];
const outDir = path.join(import.meta.dirname, "../items");
for (const sample of all) {
    const dir = path.join(outDir, sample.group);
    fs.mkdirSync(dir, {recursive: true});
    fs.writeFileSync(
        path.join(dir, `${sample.name}.json`),
        JSON.stringify(toItem(sample), null, 4) + "\n",
    );
}

// An index, so the apps can import every item without a file system.
const index = [
    "// Generated by scripts/extract-samples.ts. Don't edit by hand.",
    "/* eslint-disable */",
    ...all.map(
        (s, i) => `import item${i} from "../items/${s.group}/${s.name}.json";`,
    ),
    "",
    'import type {SampleItem} from "./types";',
    "",
    "export const sampleItems: ReadonlyArray<SampleItem> = [",
    ...all.map(
        (s, i) =>
            `    {id: ${JSON.stringify(`${s.group}/${s.name}`)}, ` +
            `group: ${JSON.stringify(s.group)}, ` +
            `title: ${JSON.stringify(s.title)}, item: item${i} as any},`,
    ),
    "];",
    "",
].join("\n");
fs.writeFileSync(
    path.join(import.meta.dirname, "../src/sample-items.ts"),
    index,
);
// eslint-disable-next-line no-console
console.log(`Wrote ${all.length} sample items to ${outDir}`);
