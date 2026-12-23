import {
    generateRadioOptions,
    generateRadioWidget,
    generateTestPerseusItem,
} from "@khanacademy/perseus-core";

export const PerseusItemWithRadioWidget = generateTestPerseusItem({
    question: {
        content: "Here's a radio widget: [[\u2603 radio 1]] \n\n",
        images: {},
        widgets: {
            "radio 1": generateRadioWidget({
                options: generateRadioOptions({
                    randomize: true,
                    choices: [
                        {
                            id: "0-0-0-0-0",
                            content: "Content 1",
                            correct: true,
                        },
                        {
                            id: "1-1-1-1-1",
                            content: "Content 2",
                            correct: false,
                        },
                        {
                            id: "2-2-2-2-2",
                            content: "Content 3",
                            correct: false,
                        },
                        {
                            id: "3-3-3-3-3",
                            content: "Content 4",
                            correct: false,
                        },
                    ],
                }),
            }),
            // This widget is not used in the content for testing purposes.
            "radio 2": generateRadioWidget({
                options: generateRadioOptions({
                    randomize: true,
                    choices: [
                        {
                            id: "0-0-0-0-0",
                            content: "Content 1",
                            correct: true,
                        },
                        {
                            id: "1-1-1-1-1",
                            content: "Content 2",
                            correct: false,
                        },
                        {
                            id: "2-2-2-2-2",
                            content: "Content 3",
                            correct: false,
                        },
                        {
                            id: "3-3-3-3-3",
                            content: "Content 4",
                            correct: false,
                        },
                    ],
                }),
            }),
        },
    },
    hints: [
        {content: "Hint #1", images: {}, widgets: {}},
        {content: "Hint #2", images: {}, widgets: {}},
        {content: "Hint #3", images: {}, widgets: {}},
    ],
});

export const PerseusItemWithInputNumber = generateTestPerseusItem({
    question: {
        content: "$6 \\text{ tens}+6 \\text { ones} =$ \n[[☃ input-number 1]]",
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        images: {} as Record<any, any>,
        widgets: {
            "input-number 1": {
                type: "input-number",
                alignment: "inline-block",
                static: false,
                graded: true,
                options: {
                    size: "normal",
                    coefficient: false,
                    textAlign: "left",
                    answers: [
                        {
                            status: "correct",
                            value: 66,
                            maxError: 0,
                            simplify: "required",
                            answerForms: [],
                            message: "",
                            strict: true,
                        },
                    ],
                },
                version: {
                    major: 1,
                    minor: 0,
                },
            },
        },
    },
    hints: [
        {
            replace: false,
            content:
                "$\\blueD6 \\text{ tens}+\\goldD6 \\text { ones} =\\blueD{10}+\\blueD{10}+\\blueD{10}+\\blueD{10}+\\blueD{10}+\\blueD{10}+\\goldD6$ ",
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            images: {} as Record<any, any>,
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            widgets: {} as Record<any, any>,
        },
        {
            replace: false,
            content:
                "$\\blueD6 \\text{ tens}+\\goldD6 \\text { ones} =\\blueD{60}+\\goldD6$ ",
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            images: {} as Record<any, any>,
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            widgets: {} as Record<any, any>,
        },
        {
            replace: false,
            content:
                "$\\blueD6 \\text{ tens}+\\goldD6 \\text { ones} =\\blueD{6}\\goldD6$ ",
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            images: {} as Record<any, any>,
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            widgets: {} as Record<any, any>,
        },
    ],
});
