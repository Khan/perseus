import {PerseusFeatureFlags} from "@khanacademy/perseus-core";
import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {sizing} from "@khanacademy/wonder-blocks-tokens";
import * as React from "react";

import {earthMoonImage} from "../../../perseus/src/widgets/image/__testdata__/image.testdata";
import {comprehensiveQuestion} from "../__testdata__/all-widgets.testdata";

import EditorPageWithStorybookPreview from "./editor-page-with-storybook-preview";

import type EditorPage from "../editor-page";
import "../styles/perseus-editor.css"; // This helps ensure the styles are loaded correctly and timely

export default {
    title: "Editors/EditorPage",
    tags: ["!autodocs"],
};

/**
 * Current state of the editor page. (All feature flags are off.)
 */
export const Demo = (): React.ReactElement => {
    return <EditorPageWithStorybookPreview />;
};

/**
 * Editor with all feature flags on.
 */
export const WithAllFlags = (): React.ReactElement => {
    const allFlags: Record<string, boolean> = {};

    for (const flag of PerseusFeatureFlags) {
        allFlags[flag] = true;
    }

    return (
        <EditorPageWithStorybookPreview
            apiOptions={{
                flags: allFlags,
            }}
        />
    );
};

export const WithEditingDisabled = (): React.ReactElement => {
    const disabledApiOptions = {
        editingDisabled: true,
        isMobile: false,
    };

    return (
        <EditorPageWithStorybookPreview
            question={comprehensiveQuestion}
            apiOptions={disabledApiOptions}
        />
    );
};

export const WithAllWidgets = (): React.ReactElement => {
    return <EditorPageWithStorybookPreview question={comprehensiveQuestion} />;
};

/**
 * A host app can insert a widget at the cursor of whichever editor (question
 * or hint) the user was last in by calling `insertWidgetAtCursor` on
 * EditorPage. Here the button stands in for a host app's "Add Image" control.
 * Click into the question or a hint, then click the button. If no editor
 * has been focused yet, the image is appended to the end of the question.
 */
export const InsertWidgetFromHostApp = (): React.ReactElement => {
    const editorPageRef = React.useRef<EditorPage>(null);

    return (
        <View style={{gap: sizing.size_120}}>
            <View style={{alignSelf: "flex-start"}}>
                <Button
                    kind="secondary"
                    onClick={() =>
                        editorPageRef.current?.insertWidgetAtCursor("image", {
                            backgroundImage: earthMoonImage,
                            alt: "The Earth and the Moon",
                        })
                    }
                >
                    Add image at cursor
                </Button>
            </View>
            <EditorPageWithStorybookPreview
                editorPageRef={editorPageRef}
                question={{
                    content: "Which of these is the Moon?",
                    widgets: {},
                    images: {},
                }}
                hints={[
                    {
                        content: "The Moon is the smaller one.",
                        widgets: {},
                        images: {},
                    },
                ]}
            />
        </View>
    );
};
