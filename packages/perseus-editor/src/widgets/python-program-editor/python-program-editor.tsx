import {components} from "@khanacademy/perseus";
import * as React from "react";

import type {DeprecatedWidgetEditorProps} from "../widget-editor-props";
import type {PerseusPythonProgramWidgetOptions} from "@khanacademy/perseus-core";

const {NumberInput, TextInput} = components;

type Props = DeprecatedWidgetEditorProps<PerseusPythonProgramWidgetOptions>;

/**
 * An editor for adding a Python program widget that allows users to write, edit and execute Python code.
 */
class PythonProgramEditor extends React.Component<Props> {
    handleChange(changes: Partial<PerseusPythonProgramWidgetOptions>) {
        this.props.onChange({
            programID: this.props.programID,
            height: this.props.height,
            ...changes,
        });
    }

    render(): React.ReactNode {
        return (
            <div>
                <label>
                    User Program ID:{" "}
                    <TextInput
                        value={this.props.programID}
                        onChange={(programID) => this.handleChange({programID})}
                        placeholder="123"
                    />
                </label>
                <br />
                <label>
                    Height:{" "}
                    <NumberInput
                        value={this.props.height}
                        onChange={(height) => this.handleChange({height})}
                        placeholder="400"
                    />
                </label>
            </div>
        );
    }
}

export default PythonProgramEditor;
