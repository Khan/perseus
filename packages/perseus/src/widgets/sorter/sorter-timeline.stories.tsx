import {generateTestPerseusItem} from "@khanacademy/perseus-core";
import * as React from "react";

import {ServerItemRendererWithDebugUI} from "../../testing/server-item-renderer-with-debug-ui";

import {generateTimelineQuestion} from "./sorter.testdata";

import type {PerseusItem} from "@khanacademy/perseus-core";
import type {Meta, StoryObj} from "@storybook/react-vite";

type StoryArgs = {
    item: PerseusItem;
};

const meta = {
    title: "Widgets/Sorter/Drag and Drop/Timeline",
    component: ServerItemRendererWithDebugUI,
    tags: ["!autodocs"],
    parameters: {
        docs: {
            description: {
                component:
                    "The drag-and-drop Sorter's timeline variant. Learners " +
                    "place each card on a blank along the timeline.",
            },
        },
    },
    render: (args: StoryArgs) => (
        <ServerItemRendererWithDebugUI item={args.item} />
    ),
} satisfies Meta<StoryArgs>;
export default meta;

type Story = StoryObj<typeof meta>;

export const LegendBelow: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(4, {
                legend: {position: "below"},
            }),
        }),
    },
};

export const LegendAbove: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(4, {
                legend: {position: "above"},
            }),
        }),
    },
};

export const Staggered: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(7),
        }),
    },
};

export const Vertical: Story = {
    args: {
        item: generateTestPerseusItem({
            question: generateTimelineQuestion(5, {layout: "vertical"}),
        }),
    },
};
