import {
    generateExpressionAnswerForm,
    generateExpressionOptions,
    generateExpressionWidget,
    // Tests are fine to import, main files aren't
    // eslint-disable-next-line import-js/no-restricted-paths
} from "../../utils/generators/expression-widget-generator";
import {parse} from "../parse";
import {failure, success} from "../result";

import {parseExpressionWidget} from "./expression-widget";

describe("parseExpressionWidget", () => {
    it("migrates v1 options to v2", () => {
        const widget = generateExpressionWidget({
            options: generateExpressionOptions({
                buttonsVisible: "never",
                answerForms: [
                    generateExpressionAnswerForm({
                        considered: "correct",
                        form: true,
                        value: "88x",
                        key: "undefined",
                    }),
                ],
            }),
            version: {
                major: 1,
                minor: 0,
            },
            alignment: undefined,
            key: undefined,
            static: undefined,
        });

        expect(parse(widget, parseExpressionWidget)).toEqual(
            success(
                generateExpressionWidget({
                    static: undefined,
                    alignment: undefined,
                    key: undefined,
                    options: generateExpressionOptions({
                        buttonsVisible: "never",
                        extraKeys: ["x"],
                        answerForms: [
                            generateExpressionAnswerForm({
                                considered: "correct",
                                form: true,
                                value: "88x",
                                key: "undefined",
                            }),
                        ],
                    }),
                    version: {
                        major: 2,
                        minor: 0,
                    },
                }),
            ),
        );
    });

    it("migrates v0 options to v2", () => {
        const widget = {
            type: "expression",
            graded: true,
            options: {
                value: "88x",
                form: true,
                simplify: false,
                times: false,
                buttonsVisible: "never",
                buttonSets: ["basic"],
                functions: ["f", "g", "h"],
            },
            version: {
                major: 0,
                minor: 1,
            },
        };

        expect(parse(widget, parseExpressionWidget)).toEqual(
            success({
                type: "expression",
                graded: true,
                static: undefined,
                key: undefined,
                alignment: undefined,
                options: {
                    times: false,
                    ariaLabel: undefined,
                    visibleLabel: undefined,
                    buttonsVisible: "never",
                    buttonSets: ["basic"],
                    functions: ["f", "g", "h"],
                    extraKeys: ["x"],
                    answerForms: [
                        {
                            considered: "correct",
                            form: true,
                            simplify: false,
                            value: "88x",
                        },
                    ],
                },
                version: {
                    major: 2,
                    minor: 0,
                },
            }),
        );
    });

    it("drops keypad-only keys from extraKeys", () => {
        // Arrange
        const widget = generateExpressionWidget({
            version: {major: 2, minor: 0},
        });
        const rawWidget = {
            ...widget,
            options: {
                ...widget.options,
                extraKeys: ["x", "PLUS", "BACKSPACE", "NUM_1", "PI"],
            },
        };

        // Act
        const result = parse(rawWidget, parseExpressionWidget);

        // Assert
        expect(result).toEqual(
            success({
                ...widget,
                options: {...widget.options, extraKeys: ["x", "PI"]},
            }),
        );
    });

    it("rejects an unknown key in extraKeys", () => {
        // Arrange
        const widget = generateExpressionWidget({
            version: {major: 2, minor: 0},
        });
        const rawWidget = {
            ...widget,
            options: {...widget.options, extraKeys: ["NOT_A_KEY"]},
        };

        // Act
        const result = parse(rawWidget, parseExpressionWidget);

        // Assert
        expect(result).toEqual(failure(expect.stringContaining('"NOT_A_KEY"')));
    });

    it("rejects a widget with unrecognized version", () => {
        const widget = generateExpressionWidget({
            version: {
                major: -1,
                minor: 0,
            },
        });

        expect(parse(widget, parseExpressionWidget)).toEqual(
            failure(
                expect.stringContaining(
                    "At (root) -- expected widget options with a known version number",
                ),
            ),
        );
    });
});
