import {
    generateSorterOptions,
    generateSorterWidget,
    generateTestPerseusItem,
    generateTestPerseusRenderer,
} from "@khanacademy/perseus-core";
import * as React from "react";

import {ServerItemRendererWithDebugUI} from "../../testing/server-item-renderer-with-debug-ui";
import {
    articleDecorator,
    rtlDecorator,
} from "../__testutils__/story-decorators";

import {
    basicQuestion,
    generateTimelineQuestion,
    longTextWithTeX,
    simpleTexQuestion,
    texQuestion,
    twoCardVerticalQuestion,
} from "./sorter.testdata";

import type {PerseusItem, SorterLegend} from "@khanacademy/perseus-core";
import type {Meta, StoryObj} from "@storybook/react-vite";

type StoryArgs = {
    item: PerseusItem;
};

const meta = {
    title: "Widgets/Sorter/Drag and Drop",
    component: ServerItemRendererWithDebugUI,
    tags: ["!autodocs"],
    parameters: {
        docs: {
            description: {
                component:
                    "The drag-and-drop Sorter. Learners drag each card from the choice bank into a blank, or move it with the card's actions menu.",
            },
        },
    },
    render: (args: StoryArgs) => (
        <ServerItemRendererWithDebugUI item={args.item} />
    ),
} satisfies Meta<StoryArgs>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        item: generateTestPerseusItem({question: texQuestion}),
    },
};

export const TextCards: Story = {
    args: {
        item: generateTestPerseusItem({question: basicQuestion}),
    },
};

export const VerticalLayout: Story = {
    args: {
        item: generateTestPerseusItem({question: twoCardVerticalQuestion}),
    },
};

export const LongTextWithTex: Story = {
    args: {
        item: longTextWithTeX,
    },
};

export const SimpleTexInArticle: Story = {
    decorators: [articleDecorator],
    args: {
        item: generateTestPerseusItem({question: simpleTexQuestion}),
    },
};

export const TimelineLegendBelow: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(4, {
                legend: {position: "below"},
            }),
        }),
    },
};

export const TimelineLegendAbove: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(4, {
                legend: {position: "above"},
            }),
        }),
    },
};

export const TimelineStaggered: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(7),
        }),
    },
};

export const TimelineVertical: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(5, {layout: "vertical"}),
        }),
    },
};

export const TimelineRtl: Story = {
    decorators: [rtlDecorator],
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(5, {layout: "vertical"}),
        }),
    },
};

type LegendStoryArgs = SorterLegend & {layout: "horizontal" | "vertical"};

function generateItemWithLegend(args: LegendStoryArgs): PerseusItem {
    const {layout, ...legend} = args;
    const options = generateSorterOptions({
        correct: ["Car loan", "Student loan", "Credit card"],
        layout,
        legend,
    });

    return generateTestPerseusItem({
        question: generateTestPerseusRenderer({
            content: "Arrange the loans by interest rate. [[☃ sorter 1]]",
            widgets: {"sorter 1": generateSorterWidget({options})},
        }),
    });
}

export const Legend: StoryObj<LegendStoryArgs> = {
    args: {
        layout: "horizontal",
        startCap: "arrow",
        endCap: "arrow",
        startLabel: "Lowest",
        endLabel: "Highest",
        ariaLabel:
            "Interest rates, from lowest at the start to highest at the end",
        position: "below",
    },
    argTypes: {
        layout: {control: "inline-radio", options: ["horizontal", "vertical"]},
        startCap: {control: "inline-radio", options: ["arrow", "bar", "none"]},
        endCap: {control: "inline-radio", options: ["arrow", "bar", "none"]},
        position: {control: "inline-radio", options: ["above", "below"]},
    },
    parameters: {
        controls: {
            include: [
                "layout",
                "startCap",
                "endCap",
                "startLabel",
                "endLabel",
                "ariaLabel",
                "position",
            ],
        },
    },
    render: (args) => (
        <ServerItemRendererWithDebugUI item={generateItemWithLegend(args)} />
    ),
};
