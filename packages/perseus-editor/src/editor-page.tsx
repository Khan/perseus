import {ClassNames, components, Dependencies} from "@khanacademy/perseus";
import {
    getDefaultAnswerArea,
    parseAndMigratePerseusItem,
} from "@khanacademy/perseus-core";
import classNames from "classnames";
import * as React from "react";
import _ from "underscore";

import {A11yContext, createA11yContextValue} from "./components/a11y-context";
import IssuesPanel from "./components/issues-panel";
import JsonEditor from "./components/json-editor";
import styles from "./editor-page.module.css";
import ItemEditor from "./item-editor";
import {addWidgetToContent} from "./util/add-widget-to-content";
import {createDeviceApiOptionsDeriver} from "./util/derive-device-api-options";
import {gatherLinterIssues} from "./util/gather-linter-issues";
import {ItemEditorContext} from "./util/item-editor-context";

import type {A11yIssue, Issue} from "./components/issues-panel";
import type {A11yReport} from "./preview/use-preview-controller";
import type {InsertWidgetAtCursor} from "./util/item-editor-context";
import type {
    APIOptions,
    DeviceType,
    ImageUploader,
    PerseusDependenciesV2,
} from "@khanacademy/perseus";
import type {
    Hint,
    PerseusAnswerArea,
    PerseusItem,
    PerseusRenderer,
} from "@khanacademy/perseus-core";

const {HUD} = components;

type Props = {
    /** Additional templates that the host application would like to display
     * within the Perseus Editor.
     */
    additionalTemplates?: Record<string, string>;
    apiOptions?: APIOptions;
    answerArea: PerseusAnswerArea; // related to the question,
    dependencies: PerseusDependenciesV2;
    hints: Hint[]; // related to the question,
    /** A function which takes a file object (guaranteed to be an image) and
     * a callback, then calls the callback with the url where the image
     * will be hosted. Image drag and drop is disabled when imageUploader
     * is null.
     */
    imageUploader?: ImageUploader;
    /** The content ID of the AssessmentItem being edited. */
    itemId: string;
    /** Shows a textarea with the raw JSON instead of the editor GUI. */
    jsonMode: boolean;
    /** A function which is called with the new JSON blob of content. */
    onChange: (changed: PerseusItem) => void;
    previewDevice: DeviceType;
    /** A global control to expand/collapse all widget editors on a page. */
    widgetsAreOpen?: boolean;
    /** Initial value of the question being edited. */
    question: PerseusRenderer;
    /** URL of the route to show on initial load of the preview frames. */
    previewURL: string;
    /** Additional issues that the host application would like to display
     * within the Perseus Editor. This allows the hosts to present issues
     * with the content that aren't linted/detected by Perseus itself.
     */
    issues?: Issue[];
    /** The problem number, used for deterministic random seeding in the
     * preview. */
    problemNum?: number;
};

type DefaultProps = {
    answerArea: Props["answerArea"];
    hints: Props["hints"];
    jsonMode: Props["jsonMode"];
    onChange: Props["onChange"];
};

type State = {
    json: PerseusItem;
    highlightLint: boolean;
    widgetsAreOpen: boolean;
    issues: Issue[];
    axeCoreIssues: A11yIssue[];
    a11yScanningEnabled: boolean;
    /** instanceIds of the issues with an active "Show Me" highlight. */
    highlightInstanceIds: string[];
};

class EditorPage extends React.Component<Props, State> {
    // Derives the preview's device-adjusted apiOptions with a stable reference
    // across renders (see createDeviceApiOptionsDeriver for why that matters).
    deriveDeviceApiOptions = createDeviceApiOptionsDeriver();

    // The insert function of the Editor (question or hint) whose textarea
    // was focused most recently, or null if none has been, or it unmounted.
    // Not state: nothing renders from it.
    lastFocusedInsertWidget: InsertWidgetAtCursor | null = null;

    static defaultProps: DefaultProps = {
        answerArea: getDefaultAnswerArea(),
        hints: [],
        jsonMode: false,
        onChange: () => {},
    };

    constructor(props: Props) {
        super(props);

        this.state = {
            json: _.pick(this.props, "question", "answerArea", "hints"),
            highlightLint: true,
            widgetsAreOpen: this.props.widgetsAreOpen ?? true,
            issues: [],
            axeCoreIssues: [],
            a11yScanningEnabled: false,
            highlightInstanceIds: [],
        };
    }

    componentDidMount() {
        this.setState({
            issues: gatherLinterIssues(
                this.props.question,
                this.props.hints,
                this.props.issues,
            ),
        });
    }

    componentDidUpdate(previousProps: Props, prevState: State, snapshot: any) {
        // Use serialized snapshot from before unmount
        if (snapshot) {
            this.setState({json: snapshot});
            return;
        }

        if (
            !_.isEqual(previousProps.question, this.props.question) ||
            !_.isEqual(previousProps.answerArea, this.props.answerArea) ||
            !_.isEqual(previousProps.hints, this.props.hints)
        ) {
            this.syncJsonStateFromProps();
        }

        const questionOrHintsChanged =
            previousProps.question?.content !== this.props.question?.content ||
            previousProps.question?.widgets !== this.props.question?.widgets ||
            !_.isEqual(previousProps.hints, this.props.hints);

        if (questionOrHintsChanged) {
            this.setState({
                issues: gatherLinterIssues(
                    this.props.question,
                    this.props.hints,
                    this.props.issues,
                ),
            });
        }
    }

    // Turns one issue's "Show Me" highlight on or off. Several issues can be
    // highlighted at once, so this holds a list rather than a single id.
    // Bails out when nothing changes, keeping the array's identity stable for
    // the preview's resend effect.
    setIssueHighlight = (instanceId: string, highlighted: boolean) => {
        this.setState((prevState) => {
            const current = prevState.highlightInstanceIds;
            if (highlighted === current.includes(instanceId)) {
                return null;
            }
            return {
                highlightInstanceIds: highlighted
                    ? [...current, instanceId]
                    : current.filter((id) => id !== instanceId),
            };
        });
    };

    handleA11yReport = (report: A11yReport | null) => {
        this.setState({
            axeCoreIssues: report
                ? [...report.violations, ...report.needsReview]
                : [],
        });
    };

    setA11yScanningEnabled = (enabled: boolean) => {
        this.setState({a11yScanningEnabled: enabled});
    };

    /**
     * Updates JSON state when props change from the parent.
     *
     * `state.json` is initialized once in the constructor. If the
     * Frontend sends fresh data while the editor is already mounted,
     * we need to update state.json to reflect those changes.
     */
    syncJsonStateFromProps() {
        this.setState({
            json: {
                question: this.props.question,
                answerArea: this.props.answerArea,
                // eslint-disable-next-line no-restricted-syntax
                hints: this.props.hints as Hint[],
            },
        });
    }

    handleChange = (toChange: Partial<PerseusItem>) => {
        const newProps = _(this.props).pick("question", "hints", "answerArea");
        _(newProps).extend(toChange);
        this.props.onChange(newProps);
    };

    handleEditorChange = (newProps: Partial<PerseusRenderer>) => {
        this.handleChange({
            question: {...this.props.question, ...newProps},
        });
    };

    handleEditorFocus = (insertWidget: InsertWidgetAtCursor) => {
        this.lastFocusedInsertWidget = insertWidget;
    };

    handleEditorUnmount = (insertWidget: InsertWidgetAtCursor) => {
        if (this.lastFocusedInsertWidget === insertWidget) {
            this.lastFocusedInsertWidget = null;
        }
    };

    /**
     * Inserts a widget of `widgetType` at the cursor of the Editor (question
     * or hint) that the user was last in, replacing any selected text. This
     * lets a host app's own controls, like an "Add Image" button, insert
     * widgets where the user is editing.
     *
     * `options` are shallow-merged over the widget's default options.
     *
     * If no Editor has been focused yet, appends the widget to the end of the
     * question content instead.
     *
     * Returns true if the widget was inserted at a cursor, false if it was
     * appended to the question, or nothing was inserted because editing is
     * disabled.
     */
    insertWidgetAtCursor(
        widgetType: string,
        options?: Record<string, unknown>,
    ): boolean {
        if (this.props.apiOptions?.editingDisabled) {
            return false;
        }

        if (this.lastFocusedInsertWidget) {
            this.lastFocusedInsertWidget(widgetType, options);
            return true;
        }

        const oldContent = this.props.question.content ?? "";
        const {content, widgets} = addWidgetToContent({
            oldContent,
            oldWidgets: this.props.question.widgets ?? {},
            cursorRange: [oldContent.length, oldContent.length],
            widgetType,
            initialOptions: options,
        });
        this.handleEditorChange({content, widgets});
        return false;
    }

    changeJSON: (newJson: PerseusItem) => void = (newJson: PerseusItem) => {
        this.setState({
            json: newJson,
        });
        this.props.onChange(newJson);
    };

    render(): React.ReactNode {
        const editingDisabled = this.props.apiOptions?.editingDisabled ?? false;

        const touch =
            this.props.previewDevice === "phone" ||
            this.props.previewDevice === "tablet";
        const deviceBasedApiOptions = this.deriveDeviceApiOptions({
            apiOptions: this.props.apiOptions,
            touch,
        });

        const className = classNames(
            "framework-perseus",
            styles.editorPage,
            deviceBasedApiOptions.isMobile && ClassNames.MOBILE,
        );

        return (
            <Dependencies.DependenciesContext.Provider
                value={this.props.dependencies}
            >
                <ItemEditorContext.Provider
                    value={{
                        question: this.props.question,
                        onEditorChange: this.handleEditorChange,
                        editingDisabled: this.props.apiOptions?.editingDisabled,
                        onEditorFocus: this.handleEditorFocus,
                        onEditorUnmount: this.handleEditorUnmount,
                    }}
                >
                    <div className={className}>
                        <div style={{marginBlockEnd: 10}}>
                            {!this.props.jsonMode && (
                                <HUD
                                    message="Style warnings"
                                    enabled={this.state.highlightLint}
                                    onClick={() => {
                                        this.setState({
                                            highlightLint:
                                                !this.state.highlightLint,
                                        });
                                    }}
                                />
                            )}
                        </div>
                        {this.props.jsonMode ? (
                            <div>
                                <JsonEditor
                                    multiLine={true}
                                    value={this.state.json}
                                    parser={parseAndMigratePerseusItem}
                                    onChange={this.changeJSON}
                                    editingDisabled={editingDisabled}
                                />
                            </div>
                        ) : (
                            <A11yContext.Provider
                                value={createA11yContextValue({
                                    setIssueHighlight: this.setIssueHighlight,
                                    a11yScanningEnabled:
                                        this.state.a11yScanningEnabled,
                                    setA11yScanningEnabled:
                                        this.setA11yScanningEnabled,
                                    highlightInstanceIds:
                                        this.state.highlightInstanceIds,
                                    onA11yReport: this.handleA11yReport,
                                    axeCoreIssues: this.state.axeCoreIssues,
                                })}
                            >
                                <div className="perseus-editor-table">
                                    <div className="perseus-editor-row">
                                        <div className="perseus-editor-left-cell">
                                            <IssuesPanel
                                                issues={this.state.issues}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <ItemEditor
                                    itemId={this.props.itemId}
                                    question={this.props.question}
                                    hints={this.props.hints}
                                    answerArea={this.props.answerArea}
                                    imageUploader={this.props.imageUploader}
                                    onChange={this.handleChange}
                                    deviceType={this.props.previewDevice}
                                    widgetIsOpen={this.state.widgetsAreOpen}
                                    apiOptions={deviceBasedApiOptions}
                                    previewURL={this.props.previewURL}
                                    additionalTemplates={
                                        this.props.additionalTemplates
                                    }
                                    highlightLint={this.state.highlightLint}
                                    problemNum={this.props.problemNum}
                                />
                            </A11yContext.Provider>
                        )}
                    </div>
                </ItemEditorContext.Provider>
            </Dependencies.DependenciesContext.Provider>
        );
    }
}

export default EditorPage;
