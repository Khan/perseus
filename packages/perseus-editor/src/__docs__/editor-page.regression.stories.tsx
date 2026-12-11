import * as React from "react";

import EditorPageWithStorybookPreview from "./editor-page-with-storybook-preview";

import type {PerseusDropdownWidgetOptions} from "@khanacademy/perseus-core";
import type {Meta} from "@storybook/react-vite";

const meta: Meta<PerseusDropdownWidgetOptions> = {
    title: "Editors/EditorPage/Visual Regression Tests/Initial State",
    tags: ["!autodocs", "!manifest"],
    parameters: {
        docs: {
            description: {
                component:
                    "Regression tests for the EditorPage that do NOT need any interactions to test, which will be used with Chromatic.",
            },
        },
        chromatic: {disableSnapshot: false, delay: 300},
    },
};

export default meta;

export const Empty = (): React.ReactElement => (
    <EditorPageWithStorybookPreview />
);
