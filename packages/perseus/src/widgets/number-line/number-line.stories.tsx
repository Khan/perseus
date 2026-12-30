import {
    generateNumberLineOptions,
    generateNumberLineWidget,
    generateTestPerseusItem,
    generateTestPerseusRenderer,
} from "@khanacademy/perseus-core";
import * as React from "react";

import {PerseusI18nContextProvider} from "../../components/i18n-context";
import WrappedServerItemRenderer from "../../server-item-renderer";
import {mockStrings} from "../../strings";
import {storybookDependenciesV2} from "../../testing/test-dependencies";

import {inequality, question1, tickCtrl} from "./number-line.testdata";

import type {Meta, StoryObj} from "@storybook/react-vite";

const meta: Meta = {
    title: "Widgets/Number Line",
    component: WrappedServerItemRenderer,
    tags: ["!dev"],
    args: {
        dependencies: storybookDependenciesV2,
    },
    parameters: {
        docs: {
            description: {
                component:
                    "A widget that displays a number line for marking positions, points, and intervals,\
                    allowing users to demonstrate number sense and mathematical operations.",
            },
        },
    },
};
export default meta;

type Story = StoryObj<typeof WrappedServerItemRenderer>;

export const BasicQuestion: Story = {
    args: {
        item: generateTestPerseusItem({question: question1}),
    },
};

export const ShowTickController: Story = {
    args: {
        item: generateTestPerseusItem({question: tickCtrl}),
    },
};

export const WithAnswerlessData: Story = {
    args: {
        item: generateTestPerseusItem({question: question1}),
    },
};

export const Inequality: Story = {
    args: {
        item: generateTestPerseusItem({question: inequality}),
    },
};

export const BulgarianLocale: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTestPerseusRenderer({
                content: "[[☃ number-line 1]]",
                widgets: {
                    "number-line 1": generateNumberLineWidget({
                        options: generateNumberLineOptions({
                            range: [0, 1],
                            tickStep: 0.25,
                            labelStyle: "decimal",
                            labelTicks: true,
                        }),
                    }),
                },
            }),
        }),
    },
    decorators: [
        (Story) => (
            <PerseusI18nContextProvider strings={mockStrings} locale="bg">
                <Story />
            </PerseusI18nContextProvider>
        ),
    ],
};
