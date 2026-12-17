import {ApiOptions} from "@khanacademy/perseus";
import Button from "@khanacademy/wonder-blocks-button";
import * as React from "react";

import {Editor} from "..";
import {question1} from "../__testdata__/numeric-input.testdata";
import {registerAllWidgetsAndEditorsForTesting} from "../util/register-all-widgets-and-editors.testutils";

// This is to address timing - Perseus widget editor registry accessed before initialization!
registerAllWidgetsAndEditorsForTesting();

export default {
    title: "Editors/Editor",
    tags: ["!autodocs"],
};

export const Demo = (): React.ReactElement => {
    return (
        <Editor
            apiOptions={ApiOptions.defaults}
            content={question1.content}
            placeholder=""
            widgets={question1.widgets}
            images={question1.images}
            disabled={false}
            widgetEnabled={true}
            showWordCount={true}
            warnNoPrompt={true}
            warnNoWidgets={true}
            onChange={(props) => {}}
        />
    );
};

/**
 * `renderWidgetControls` replaces the widget and template selects and the
 * editors for embedded widgets. The content editor still highlights widget
 * references. The render function gets `addWidget`, which inserts a widget at
 * the cursor; here a button inserts a numeric input.
 */
export const CustomWidgetControls = (): React.ReactElement => {
    const [content, setContent] = React.useState(question1.content);
    const [widgets, setWidgets] = React.useState(question1.widgets);
    return (
        <Editor
            apiOptions={ApiOptions.defaults}
            content={content}
            placeholder=""
            widgets={widgets}
            images={question1.images}
            disabled={false}
            widgetEnabled={true}
            renderWidgetControls={(addWidget) => (
                <Button
                    kind="tertiary"
                    size="small"
                    onClick={() => addWidget("numeric-input")}
                >
                    Insert numeric input
                </Button>
            )}
            showWordCount={true}
            warnNoPrompt={true}
            warnNoWidgets={true}
            onChange={(props) => {
                if (props.content !== undefined) {
                    setContent(props.content);
                }
                if (props.widgets !== undefined) {
                    setWidgets(props.widgets);
                }
            }}
        />
    );
};
